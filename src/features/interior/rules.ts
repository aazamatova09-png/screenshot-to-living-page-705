import { z } from 'zod';

// App category groups → exact category names used in the product sheet.
export const categoryGroups = {
  'Диван': ['Диван', 'Кресло', 'Пуф'],
  'Кровать': ['Кровать', 'Прикроватная тумба'],
  'Столы': ['Журнальный стол', 'Обеденный стол', 'Рабочий стол', 'Стол', 'Консоль'],
  'Стулья': ['Стул', 'Барный стул', 'Офисное кресло'],
  'Хранение': ['Шкаф', 'Стеллаж', 'ТВ-тумба', 'Тумба', 'Комод/тумба', 'Навесной шкаф', 'Полка', 'Витрина', 'Шкаф для ванной'],
  'Свет': ['Светильник', 'Настольная лампа'],
  'Пол и стены': ['Напольное покрытие', 'Плитка', 'Ковер', 'Обои'],
  'Декор': ['Декор', 'Ваза', 'Текстиль', 'Подушка', 'Зеркало', 'Плед'],
} as const;
export type CategoryGroup = keyof typeof categoryGroups;
const groupNames = Object.keys(categoryGroups) as [CategoryGroup, ...CategoryGroup[]];

export const roomInputSchema = z.object({
  photo: z.string().max(12_000_000).regex(/^data:image\/(jpeg|png);base64,[A-Za-z0-9+/=]+$/),
  room: z.enum(['Гостиная', 'Спальня', 'Кухня']),
  budget: z.number().finite().positive(),
  style: z.enum(['Скандинавский', 'Минимализм', 'Лофт']),
  categories: z.array(z.enum(groupNames)).min(1),
  dimensions: z.string().max(100),
  city: z.string().min(1).max(100),
  adjustment: z.enum(['', 'Дешевле', 'Другой цвет', 'Другой стиль']),
  previousIds: z.array(z.string().max(20)).max(60).optional(),
});
export type RoomInput = z.infer<typeof roomInputSchema>;

export type Product = { id: string; name: string; category: string; price: number; store: string; url: string; color: string; style: string; size: string; availability: string; checked: string };
export type Bundle = { title: string; explanation: string; products: Product[]; total: number; remaining: number };
export type Analysis = { style: string; colors: string; lighting: string; note: string; bundles: Bundle[] };

export const aiResultSchema = z.object({
  isRoom: z.boolean(), style: z.string(), colors: z.string(), lighting: z.string(), note: z.string(),
  bundles: z.array(z.object({ title: z.string(), explanation: z.string(), productIds: z.array(z.string()) })),
});

/** Parse sheet rows (header first). Rows without a valid price or http(s) link are skipped. */
export function parseCatalogue(rows: string[][]): Product[] {
  return rows.slice(1).flatMap(r => {
    const price = Number(String(r[3] ?? '').replace(/[^\d.]/g, ''));
    const url = String(r[5] ?? '').trim();
    if (!r[0] || !r[1] || !Number.isFinite(price) || price <= 0 || !/^https?:\/\//.test(url)) return [];
    return [{ id: String(r[0]).trim(), name: r[1].trim(), category: (r[2] ?? '').trim(), price, store: r[4] ?? '', url, color: r[6] ?? '', style: r[7] ?? '', size: r[8] ?? '', availability: r[9] ?? '', checked: r[10] ?? '' }];
  });
}

export function filterCatalogue(products: Product[], groups: CategoryGroup[], budget: number) {
  const allowed = new Set<string>(groups.flatMap(g => categoryGroups[g]));
  return products.filter(p => allowed.has(p.category) && p.price <= budget);
}

/** Resolve AI-chosen IDs against the catalogue; drop unknown/duplicate IDs and the most expensive items until the bundle fits the budget. */
export function buildBundle(ids: string[], catalogue: Product[], budget: number) {
  const byId = new Map(catalogue.map(p => [p.id, p]));
  const products = [...new Set(ids)].flatMap(id => byId.get(id) ?? []);
  while (products.reduce((s, p) => s + p.price, 0) > budget) {
    const max = products.reduce((a, b) => (b.price > a.price ? b : a));
    products.splice(products.indexOf(max), 1);
  }
  const total = products.reduce((s, p) => s + p.price, 0);
  return { products, total, remaining: budget - total };
}

export const formatMoney = (value: number) => new Intl.NumberFormat('ru-RU').format(value) + ' ₸';

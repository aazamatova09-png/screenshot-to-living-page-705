import { z } from 'zod';

export const roomInputSchema = z.object({
  photo: z.string().max(12_000_000).regex(/^data:image\/(jpeg|png);base64,[A-Za-z0-9+/=]+$/),
  room: z.enum(['Гостиная', 'Спальня', 'Кухня']),
  budget: z.number().finite().positive(),
  style: z.enum(['Скандинавский', 'Минимализм', 'Лофт']),
  categories: z.array(z.enum(['Диван', 'Пол', 'Свет', 'Краска'])).min(1),
  dimensions: z.string().max(100),
  city: z.string().min(1).max(100),
  adjustment: z.enum(['', 'Дешевле', 'Другой цвет', 'Другой стиль']),
});
export const analysisSchema = z.object({
  isRoom: z.boolean(),
  style: z.string(), colors: z.string(), lighting: z.string(), note: z.string(),
  balanced: z.string(), economical: z.string(), expressive: z.string(),
});
export type Analysis = z.infer<typeof analysisSchema>;
export type RoomInput = z.infer<typeof roomInputSchema>;

// No catalogue is connected: unavailable totals must never become fabricated zeros.
export function catalogueTotals(prices: number[] | null, budget: number) {
  if (!prices?.length) return { total: null, remaining: null };
  const total = prices.reduce((sum, price) => sum + price, 0);
  return { total, remaining: budget - total };
}
export const formatMoney = (value: number) => new Intl.NumberFormat('ru-RU').format(value) + ' ₸';

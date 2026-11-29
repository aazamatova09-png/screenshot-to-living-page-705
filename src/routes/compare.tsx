import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowLeft, TriangleAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useInterior } from '@/features/interior/context';
import { pageHead, PageIntro, Progress, EmptySession } from '@/features/interior/shell';
export const Route = createFileRoute('/compare')({ head: () => pageHead('Сравнение комплектов', 'Сравните три направления оформления по категориям, характеру и подтверждённой стоимости.'), component: Compare });
function Compare() {
  const { analysis, input } = useInterior();
  if (!analysis) return <main><EmptySession /></main>;
  const titles = ['Сбалансированный', 'Экономный', 'Выразительный'];
  const rows = [{ label: 'Общая сумма', values: ['Не подтверждена', 'Не подтверждена', 'Не подтверждена'] }, { label: 'Остаток бюджета', values: ['Не рассчитан', 'Не рассчитан', 'Не рассчитан'] }, { label: 'Категории', values: [input.categories.join(', '), input.categories.join(', '), input.categories.join(', ')] }, { label: 'Характер', values: [analysis.balanced, analysis.economical, analysis.expressive] }];
  return <main className="container"><Progress step={3} /><PageIntro eyebrow="Выбор без спешки" title="Сравнение комплектов" subtitle="Три направления. Найдите своё." /><div className="catalogue-warning"><TriangleAlert size={18} /><p className="warning">Пока сравниваем концепции: для расчёта сумм нужны подтверждённые товары из магазинов.</p></div><div className="comparison-scroll" tabIndex={0} aria-label="Таблица сравнения, прокрутка по горизонтали"><table className="comparison-table"><thead><tr><th>Ваши варианты</th>{titles.map((title, i) => <th key={title}>Вариант {i + 1}<strong>{title}</strong></th>)}</tr></thead><tbody>{rows.map(row => <tr key={row.label}><th scope="row">{row.label}</th>{row.values.map((value, i) => <td key={i}>{value}</td>)}</tr>)}</tbody></table></div><div className="mt-7 flex justify-center"><Button asChild variant="hero" size="lg"><Link to="/selection"><ArrowLeft /> Вернуться к подборке</Link></Button></div><p className="comparison-note">Цены и наличие проверяются на сайте магазина.</p></main>;
}

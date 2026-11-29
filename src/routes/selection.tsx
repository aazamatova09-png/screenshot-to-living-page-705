import { createFileRoute, Link } from '@tanstack/react-router';
import { useServerFn } from '@tanstack/react-start';
import { useState } from 'react';
import { ArrowLeft, ArrowRight, Sparkles, TriangleAlert, SlidersHorizontal, Palette, Shapes, Loader2, Layers3, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { useInterior } from '@/features/interior/context';
import { analyzeRoom } from '@/features/interior/analyze.functions';
import { formatMoney } from '@/features/interior/rules';
import { pageHead, PageIntro, Progress, EmptySession } from '@/features/interior/shell';
export const Route = createFileRoute('/selection')({ head: () => pageHead('Подборка для вашей комнаты', 'Анализ интерьера по фотографии и три направления оформления с учётом ваших пожеланий.'), component: Selection });
function Selection() {
  const { input, analysis, setAnalysis, setInput } = useInterior();
  const [busy, setBusy] = useState(''); const [error, setError] = useState(''); const [products, setProducts] = useState<string | null>(null);
  const analyze = useServerFn(analyzeRoom);
  if (!analysis) return <main><EmptySession /></main>;
  const bundles = [{ title: 'Сбалансированный', text: analysis.balanced }, { title: 'Экономный', text: analysis.economical }, { title: 'Выразительный', text: analysis.expressive }];
  async function adjust(adjustment: 'Дешевле' | 'Другой цвет' | 'Другой стиль') {
    setBusy(adjustment); setError('');
    try { const result = await analyze({ data: { ...input, adjustment } }); if (!result.ok) { setError(result.error); return; } setAnalysis(result.analysis); setInput(current => ({ ...current, adjustment })); }
    catch { setError('Сейчас изменить подборку не удалось. Попробуйте позже.'); } finally { setBusy(''); }
  }
  return <main className="container"><Progress step={2} /><PageIntro eyebrow="Вдохновение для вашего дома" title="Подборка для вашей комнаты" subtitle={`${input.room} · ${input.city} · ${input.style}`} /><section className="result-summary"><img className="result-photo" src={input.photo} alt="Ваша комната" /><div className="analysis-panel"><h2><Sparkles size={22} strokeWidth={1.5} />Что определил ИИ</h2><dl className="analysis-grid"><div><dt>Стиль на фото</dt><dd>{analysis.style}</dd></div><div><dt>Цвета</dt><dd>{analysis.colors}</dd></div><div><dt>Освещение</dt><dd>{analysis.lighting}</dd></div><div><dt>Ваш бюджет</dt><dd>{formatMoney(input.budget)}</dd></div></dl><div className="adjustments">{([{ label: 'Дешевле', icon: SlidersHorizontal }, { label: 'Другой цвет', icon: Palette }, { label: 'Другой стиль', icon: Shapes }] as const).map(({ label, icon: Icon }) => <Button key={label} type="button" variant="choice" size="sm" disabled={!!busy} onClick={() => void adjust(label)}>{busy === label ? <Loader2 className="animate-spin" /> : <Icon />}{label}</Button>)}</div>{error && <p role="alert" className="warning mt-3">{error}</p>}</div></section><div className="catalogue-warning"><TriangleAlert size={18} /><p className="warning">Подтверждённый каталог магазинов пока не подключён. Ниже — направления оформления, а не готовые комплекты. Товары, суммы и остаток бюджета недоступны.</p></div><section className="bundle-grid" aria-label="Варианты интерьера">{bundles.map(({ title, text }, i) => <article className="bundle-card" key={title}><span className="bundle-number"><Layers3 size={13} /> Вариант {i + 1} · Концепция</span><h3>{title}</h3><p className="bundle-description">{text}</p><div className="bundle-money"><strong>— ₸</strong><p>Остаток бюджета: не рассчитан</p></div><Button variant="outline" onClick={() => setProducts(title)}>Смотреть товары <ExternalLink /></Button></article>)}</section><div className="result-bottom"><Link to="/room"><ArrowLeft size={15} /> Изменить фото и пожелания</Link><Button asChild variant="hero" size="lg"><Link to="/compare">Сравнить комплекты <ArrowRight /></Link></Button></div><Dialog open={products !== null} onOpenChange={open => { if (!open) setProducts(null); }}><DialogContent><DialogHeader><DialogTitle>{products}</DialogTitle><DialogDescription>Товары для вашей комнаты</DialogDescription></DialogHeader><p className="warning">Подтверждённых товаров пока нет: каталог магазинов не подключён. Мы не показываем вымышленные цены и ссылки.</p></DialogContent></Dialog></main>;
}

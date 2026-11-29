import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight, ImagePlus, Sparkles, Layers3, ShieldCheck, Leaf } from 'lucide-react';
import { Button } from '@/components/ui/button';
import room from '@/assets/quiet-living-room.png.asset.json';
import { pageHead } from '@/features/interior/shell';

export const Route = createFileRoute('/')({
  head: () => pageHead('Ваш интерьер. Ваш стиль. Ваш бюджет.', 'Загрузите фото комнаты и подберите мебель и материалы под ваш стиль и бюджет в Казахстане.'),
  component: Home,
});
const steps = [
  { number: '01', title: 'Фото и бюджет', text: 'Одна фотография, ваши пожелания и комфортный бюджет.', icon: ImagePlus },
  { number: '02', title: 'Анализ ИИ', text: 'Внимание к деталям: цветам, свету и характеру вашей комнаты.', icon: Sparkles },
  { number: '03', title: 'Готовые комплекты', text: 'Мебель и материалы из местных магазинов — когда цены подтверждены.', icon: Layers3 },
];
export function ProcessCards() {
  return <div className="process-grid">{steps.map(({ number, title, text, icon: Icon }) => <article key={number} className="process-card"><div className="process-top"><span className="process-number">{number}</span><span className="icon-tile"><Icon size={19} strokeWidth={1.5} /></span></div><h3>{title}</h3><p>{text}</p></article>)}</div>;
}
function Home() {
  return <main><section className="container home-hero"><div className="hero-copy"><p className="eyebrow">Пространство, в котором хорошо</p><h1>Ваш интерьер.<span>Ваш стиль.</span><span>Ваш бюджет.</span></h1><p className="hero-subtitle">Загрузите фото комнаты и получите 2–3 комплекта из местных магазинов.</p><div className="hero-action"><Button asChild variant="hero" size="lg"><Link to="/room">Подобрать интерьер <ArrowRight size={18} /></Link></Button></div><p className="hero-note"><ShieldCheck size={14} strokeWidth={1.5} /> Без лишних покупок и случайных решений</p></div><div className="hero-visual"><img className="hero-photo" src={room.url} alt="Светлая гостиная с белым диваном, мягким дневным светом и зелёными акцентами" /><div className="photo-label"><div><strong>Тихая гармония в каждой детали</strong><p>Вдохновение для вашего пространства</p></div><Leaf size={23} strokeWidth={1.3} /></div></div></section><section className="container process-section"><div className="section-heading"><h2>От фотографии — к вашему дому</h2><p>Три простых шага. Одно цельное пространство.</p></div><ProcessCards /></section></main>;
}

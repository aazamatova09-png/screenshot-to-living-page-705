import { Link, useLocation } from '@tanstack/react-router';
import { ArrowUpRight, MapPin, Sofa, Check } from 'lucide-react';
import logo from '@/assets/logo_header.png.asset.json';
import { useInterior } from './context';

export function Header() {
  const { input } = useInterior();
  return <header className="site-header"><div className="container header-inner">
    <Link to="/" className="logo-link" aria-label="Silent Interior — главная"><img src={logo.url} alt="Silent Interior" /></Link>
    <nav aria-label="Основная навигация"><Link to="/about" activeProps={{ className: 'nav-active' }}>О проекте</Link><Link to="/how-it-works" activeProps={{ className: 'nav-active' }}>Как это работает</Link></nav>
    <span className="header-city"><MapPin size={15} />{input.city}</span>
  </div></header>;
}
export function Footer() {
  return <footer className="site-footer container"><span><Sofa size={16} /> Silent Interior</span><span>Меньше шума. Больше вашего стиля.</span><Link to="/about">С заботой о вашем доме <ArrowUpRight size={14} /></Link></footer>;
}
export function Progress({ step }: { step: number }) {
  const labels = ['Фото и бюджет', 'Подборка', 'Сравнение'];
  return <div className="progress-bar" aria-label={`Шаг ${step} из 3`}>{labels.map((label, i) => <div key={label} className={`progress-step ${step === i + 1 ? 'current' : ''} ${step > i + 1 ? 'complete' : ''}`}><span>{step > i + 1 ? <Check size={14} /> : `0${i + 1}`}</span><p>{label}</p>{i < 2 && <div className="progress-line" />}</div>)}</div>;
}
export function PageIntro({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return <div className="page-intro"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1>{subtitle && <p className="intro-subtitle">{subtitle}</p>}</div>;
}
export function EmptySession() {
  const { pathname } = useLocation();
  return <section className="container empty-session"><Sofa size={44} /><h1>{pathname === '/compare' ? 'Сначала создадим подборку' : 'Начнём с вашей комнаты'}</h1><p>Добавьте фотографию и ваши пожелания.</p><Link to="/room" className="primary-link">Загрузить фото <ArrowUpRight size={18} /></Link></section>;
}
export const pageHead = (title: string, description: string) => ({ meta: [{ title: `${title} — Silent Interior` }, { name: 'description', content: description }, { property: 'og:title', content: `${title} — Silent Interior` }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] });

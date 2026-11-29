import { createFileRoute, Link } from '@tanstack/react-router';
import { ImagePlus, Sparkles, Layers3, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { pageHead, PageIntro } from '@/features/interior/shell';
export const Route = createFileRoute('/how-it-works')({ head: () => pageHead('Как это работает', 'От фотографии комнаты и бюджета до анализа ИИ и сравнения направлений оформления.'), component: How });
function How() {
  const steps = [{ title: 'Фото и бюджет', text: 'Загрузите JPG или PNG. Выберите тип комнаты, стиль, нужные категории и укажите бюджет в тенге. Размеры можно добавить по желанию.', icon: ImagePlus }, { title: 'Анализ ИИ', text: 'ИИ изучит фотографию: видимый стиль, цвета и освещение. Он предложит три направления: сбалансированное, экономное и выразительное.', icon: Sparkles }, { title: 'Подборка и сравнение', text: 'Сравните направления и измените пожелания. Товары, цены и ссылки появятся только при наличии подтверждённого каталога магазинов.', icon: Layers3 }];
  return <main className="container"><section className="information-page"><PageIntro eyebrow="От фотографии — к вашему дому" title="Как это работает" /><div className="process-grid">{steps.map(({ title, text, icon: Icon }, i) => <article className="process-card" key={title}><div className="process-top"><span className="process-number">0{i + 1}</span><span className="icon-tile"><Icon size={19} /></span></div><h3>{title}</h3><p>{text}</p></article>)}</div><Button asChild variant="hero" size="lg"><Link to="/room">Начать подбор <ArrowRight /></Link></Button></section></main>;
}

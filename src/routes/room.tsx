import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { useServerFn } from '@tanstack/react-start';
import { useRef, useState } from 'react';
import { ArrowRight, ImagePlus, ShieldCheck, Check, Loader2, Sofa, BedDouble, CookingPot, Lamp, Layers, Table, Armchair, Archive, Flower2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useInterior } from '@/features/interior/context';
import { analyzeRoom } from '@/features/interior/analyze.functions';
import { pageHead, PageIntro, Progress } from '@/features/interior/shell';
import type { RoomInput } from '@/features/interior/rules';
export const Route = createFileRoute('/room')({ head: () => pageHead('Расскажите о комнате', 'Загрузите фотографию комнаты, выберите стиль, категории и бюджет в тенге.'), component: Room });
const roomOptions = [{ label: 'Гостиная', icon: Sofa }, { label: 'Спальня', icon: BedDouble }, { label: 'Кухня', icon: CookingPot }] as const;
const categories = [{ label: 'Диван', icon: Sofa }, { label: 'Кровать', icon: BedDouble }, { label: 'Столы', icon: Table }, { label: 'Стулья', icon: Armchair }, { label: 'Хранение', icon: Archive }, { label: 'Свет', icon: Lamp }, { label: 'Пол и стены', icon: Layers }, { label: 'Декор', icon: Flower2 }] as const;
function Room() {
  const { input, setInput, setAnalysis } = useInterior();
  const fileRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [dragging, setDragging] = useState(false);
  const navigate = useNavigate();
  const analyze = useServerFn(analyzeRoom);
  function update<K extends keyof RoomInput>(key: K, value: RoomInput[K]) { setInput(current => ({ ...current, [key]: value })); setError(''); }
  async function loadFile(file: File | undefined) {
    if (!file) return;
    if (!['image/jpeg', 'image/png'].includes(file.type)) { setError('Пожалуйста, выберите фотографию JPG или PNG.'); return; }
    try {
      const bitmap = await createImageBitmap(file);
      const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
      const canvas = document.createElement('canvas'); canvas.width = Math.round(bitmap.width * scale); canvas.height = Math.round(bitmap.height * scale);
      const context = canvas.getContext('2d');
      if (!context) throw new Error('Image not supported');
      context.drawImage(bitmap, 0, 0, canvas.width, canvas.height); bitmap.close();
      update('photo', canvas.toDataURL('image/jpeg', 0.85));
      setAnalysis(null);
    } catch { setError('Не удалось открыть изображение. Выберите другой файл.'); }
  }
  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!input.photo) { setError('Загрузите фото вашей комнаты.'); return; }
    if (!input.budget || input.budget <= 0) { setError('Укажите бюджет больше нуля.'); return; }
    if (!input.categories.length) { setError('Выберите хотя бы одну категорию.'); return; }
    if (!input.city.trim()) { setError('Укажите город для подбора.'); return; }
    setBusy(true); setError('');
    try {
      const result = await analyze({ data: { ...input, adjustment: '', previousIds: [] } });
      if (!result.ok) { setError(result.error); return; }
      setAnalysis(result.analysis); await navigate({ to: '/selection' });
    } catch { setError('Не удалось выполнить анализ. Попробуйте позже.'); }
    finally { setBusy(false); }
  }
  return <main className="container"><Progress step={1} /><PageIntro eyebrow="Ваш дом начинается с вас" title="Расскажите о комнате" subtitle="Немного деталей — чтобы подобрать то, что подойдёт именно вам." /><form className="room-form" onSubmit={submit}><div><div className={`upload-zone ${dragging ? 'dragging' : ''}`} onDragOver={e => { e.preventDefault(); setDragging(true); }} onDragLeave={() => setDragging(false)} onDrop={e => { e.preventDefault(); setDragging(false); void loadFile(e.dataTransfer.files[0]); }}>
      <input className="sr-only" ref={fileRef} aria-label="Фото комнаты" type="file" accept="image/jpeg,image/png" onChange={e => void loadFile(e.target.files?.[0])} />
      {input.photo ? <><img src={input.photo} alt="Ваше фото комнаты" /><Button variant="secondary" className="photo-replace" type="button" onClick={() => fileRef.current?.click()}><ImagePlus /> Заменить фото</Button></> : <><div className="upload-icon"><ImagePlus size={28} strokeWidth={1.4} /></div><strong>Добавьте фото вашей комнаты</strong><p>Перетащите сюда или выберите файл</p><Button type="button" variant="outline" className="upload-button" onClick={() => fileRef.current?.click()}>Выбрать фото <ArrowRight /></Button><p>JPG или PNG</p></>}
    </div><p className="privacy-note"><ShieldCheck size={14} /> Не загружайте личные документы.</p></div><div><div className="field-group"><span className="field-label">Тип комнаты</span><div className="option-row">{roomOptions.map(({ label, icon: Icon }) => <Button key={label} type="button" variant="choice" data-selected={input.room === label} aria-pressed={input.room === label} onClick={() => update('room', label)}><Icon />{label}</Button>)}</div></div><div className="field-row"><div className="field-group"><label className="field-label" htmlFor="budget">Ваш бюджет</label><div className="money-input"><input className="form-input" id="budget" type="number" min="1" step="1" value={input.budget || ''} placeholder="300 000" onChange={e => update('budget', Number(e.target.value))} /><span>₸</span></div></div><div className="field-group"><label htmlFor="city" className="field-label">Город</label><input id="city" className="form-input" value={input.city} maxLength={100} onChange={e => update('city', e.target.value)} /></div></div><div className="field-group"><span className="field-label">Какой стиль вам ближе?</span><div className="option-row">{(['Скандинавский', 'Минимализм', 'Лофт'] as const).map(style => <Button variant="choice" type="button" key={style} data-selected={input.style === style} aria-pressed={input.style === style} onClick={() => update('style', style)}>{input.style === style && <Check />}{style}</Button>)}</div></div><div className="field-group"><span className="field-label">Что подбираем? <small>Можно выбрать несколько</small></span><div className="option-row">{categories.map(({ label, icon: Icon }) => <Button key={label} type="button" variant="choice" data-selected={input.categories.includes(label)} aria-pressed={input.categories.includes(label)} onClick={() => update('categories', input.categories.includes(label) ? input.categories.filter(item => item !== label) : [...input.categories, label])}><Icon />{label}</Button>)}</div></div><div className="field-group"><label htmlFor="dimensions" className="field-label">Размеры комнаты <small>Необязательно</small></label><input className="form-input" id="dimensions" placeholder="Например, 4,5 × 3,2 м" maxLength={100} value={input.dimensions} onChange={e => update('dimensions', e.target.value)} /></div>{error && <p className="warning form-error" role="alert">{error}</p>}<Button type="submit" variant="hero" size="lg" className="w-full" disabled={busy}>{busy ? <><Loader2 className="animate-spin" /> Анализируем комнату и подбираем товары…</> : <>Подобрать интерьер <ArrowRight /></>}</Button></div></form></main>;
}

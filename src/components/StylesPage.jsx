import { useState } from 'react';
import { CATS, buildStylePrompt } from '../data/styles';
import { STYLE_MAP, STYLE_IMG } from '../data/images';
import CopyButton from './CopyButton';

const CHIPS = [['all', 'الكل'], ['graphic', 'الجرافيك'], ['ui', 'الـ UI والويب'], ['3d', '3D والألعاب'], ['illus', 'الرسم والتوضيح'], ['interior', 'الديكور والمنتجات']];

export default function StylesPage() {
  const [filter, setFilter] = useState('all');
  const [q, setQ] = useState('');
  return (
    <div className='wrap'>
      <header>
        <h2 className='page-title'>🎨 استايلات التصميم</h2>
        <p className='hint'>كل استايل معاه صورة توضيحية وبرومبت جاهز للنسخ.</p>
      </header>
      <div className='toolbar'>
        <input className='search' type='search' placeholder='ابحث عن استايل...' value={q} onChange={(e) => setQ(e.target.value)} />
        {CHIPS.map(([id, label]) => (
          <button key={id} className='chip' aria-pressed={filter === id} onClick={() => setFilter(id)}>{label}</button>
        ))}
      </div>
      {Object.entries(CATS).filter(([key]) => filter === 'all' || filter === key).map(([key, cat]) => {
        const items = cat.items.filter(([en, ar]) => (en + ' ' + ar).toLowerCase().includes(q.toLowerCase()));
        if (!items.length) return null;
        return (
          <section key={key}>
            <h3 className='section-title'>{cat.ar}</h3>
            <div className='grid'>
              {items.map(([en, ar]) => (
                <div className='card' key={en}>
                  {STYLE_MAP[en] && <img className='style-img' src={STYLE_IMG[STYLE_MAP[en]]} alt={en} loading='lazy' />}
                  <h3>{en.split(' / ')[0]}</h3>
                  <p className='en'>{en}</p>
                  <p>{ar}</p>
                  <CopyButton text={buildStylePrompt(cat.ar, en, ar)} />
                </div>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

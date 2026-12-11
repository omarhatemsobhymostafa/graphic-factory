import { useState } from 'react';
import { CATS, buildStylePrompt } from '../data/styles';
import { pick, PV_D, PV_DEF } from '../lib/previews';
import { cssToObj } from '../lib/utils';
import CopyButton from './CopyButton';

const CHIPS = [['all', 'الكل'], ['graphic', 'الجرافيك'], ['ui', 'الـ UI والويب'], ['3d', '3D والألعاب'], ['illus', 'الرسم والتوضيح'], ['interior', 'الديكور والمنتجات']];

export default function StylesPage() {
  const [filter, setFilter] = useState('all');
  const [q, setQ] = useState('');
  return (
    <div className='wrap'>
      <header>
        <h2 className='page-title'>🎨 استايلات التصميم</h2>
        <p className='hint'>كل استايل معاه معاينة وبرومبت جاهز للنسخ.</p>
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
              {items.map(([en, ar]) => {
                const r = pick(PV_D, en);
                const css = r ? r[1] : PV_DEF;
                return (
                  <div className='card' key={en}>
                    <div className='pv pvd' style={cssToObj(css)}>
                      <span className='pvaa'>Aa</span>
                      <span className='pvdots'><i /><i /><i /></span>
                    </div>
                    <h3>{en.split(' / ')[0]}</h3>
                    <p className='en'>{en}</p>
                    <p>{ar}</p>
                    <CopyButton text={buildStylePrompt(cat.ar, en, ar)} />
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}

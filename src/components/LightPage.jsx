import { useState } from 'react';
import { DATA, buildLightPrompt } from '../data/lighting';
import { LIGHT_MAP, LIGHT_IMG } from '../data/images';
import CopyButton from './CopyButton';

const CHIPS = [['all', 'الكل'], ['lighting', 'الإضاءة'], ['shadows', 'الظلال']];

export default function LightPage() {
  const [filter, setFilter] = useState('all');
  const [q, setQ] = useState('');
  return (
    <div className='wrap'>
      <header>
        <h2 className='page-title'>💡 الإضاءة والظلال</h2>
        <p className='hint'>كل نوع إضاءة أو ظل معاه صورة توضيحية وبرومبت.</p>
      </header>
      <div className='toolbar'>
        <input className='search' type='search' placeholder='ابحث عن إضاءة أو ظل...' value={q} onChange={(e) => setQ(e.target.value)} />
        {CHIPS.map(([id, label]) => (
          <button key={id} className='chip' aria-pressed={filter === id} onClick={() => setFilter(id)}>{label}</button>
        ))}
      </div>
      {Object.entries(DATA).filter(([key]) => filter === 'all' || filter === key).map(([key, cat]) => (
        <section key={key}>
          <h2 className='section-title'>{cat.ar}</h2>
          {cat.groups.map((g) => {
            const items = g.items.filter(([name, desc]) => (name + ' ' + desc).toLowerCase().includes(q.toLowerCase()));
            if (!items.length) return null;
            return (
              <div key={g.title}>
                <h3 className='sub-title'>{g.title}</h3>
                <div className='grid'>
                  {items.map(([name, desc]) => {
                    const title = name.split(' (')[0];
                    const sub = name.includes('(') ? name.split(' (').slice(1).join(' (').replace(')', '') : '';
                    return (
                      <div className='card' key={name}>
                        {LIGHT_MAP[name] && <img className='style-img' src={LIGHT_IMG[LIGHT_MAP[name]]} alt={name} loading='lazy' />}
                        <h3>{title}</h3>
                        {sub && <p className='en'>{sub}</p>}
                        <p>{desc}</p>
                        <CopyButton text={buildLightPrompt(key, name, desc)} />
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </section>
      ))}
    </div>
  );
}

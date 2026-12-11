import { useState } from 'react';
import { DATA, buildLightPrompt } from '../data/lighting';
import { pick, PV_L, PV_S } from '../lib/previews';
import { cssToObj } from '../lib/utils';
import CopyButton from './CopyButton';

const FLOOR = 'background:radial-gradient(ellipse,rgba(0,0,0,.8),transparent 70%)';
const CHIPS = [['all', 'الكل'], ['lighting', 'الإضاءة'], ['shadows', 'الظلال']];

export default function LightPage() {
  const [filter, setFilter] = useState('all');
  const [q, setQ] = useState('');
  return (
    <div className='wrap'>
      <header>
        <h2 className='page-title'>💡 الإضاءة والظلال</h2>
        <p className='hint'>كل نوع إضاءة أو ظل معاه معاينة وبرومبت.</p>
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
                    const isS = /shadow|occlusion/i.test(name);
                    const r = pick(isS ? PV_S : PV_L, name);
                    const orb = r ? r[1] : 'background:#888';
                    const floor = r && r[2] ? r[2] : FLOOR;
                    const title = name.split(' (')[0];
                    const sub = name.includes('(') ? name.split(' (').slice(1).join(' (').replace(')', '') : '';
                    return (
                      <div className='card' key={name}>
                        <div className='pv pvl'>
                          <div className='orb' style={cssToObj(orb)} />
                          <div className='floor' style={cssToObj(floor)} />
                        </div>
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

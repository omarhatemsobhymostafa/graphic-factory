import { useState } from 'react';
import { ANGLES, diagramSVG, buildFullPrompt } from '../data/camera';
import CopyButton from './CopyButton';

const CHIPS = [['all', 'الكل'], ['vertical', 'العمودية'], ['side', 'الجانبية والخلفية'], ['special', 'المائلة والخاصة']];

export default function CameraPage() {
  const [filter, setFilter] = useState('all');
  const [sel, setSel] = useState(ANGLES[0].id);
  const list = ANGLES.filter((x) => filter === 'all' || x.group === filter);
  const a = ANGLES.find((x) => x.id === sel) || ANGLES[0];
  const idx = list.findIndex((x) => x.id === a.id);
  const move = (d) => {
    const base = idx < 0 ? 0 : idx;
    setSel(list[(base + d + list.length) % list.length].id);
  };
  const prompt = buildFullPrompt(a);

  return (
    <div className='wrap'>
      <header>
        <h2 className='page-title'>🎥 زوايا الكاميرا</h2>
        <p className='hint'>اختار زاوية عشان تشوف رسمها التوضيحي وبرومبتها.</p>
      </header>
      <div className='filters'>
        {CHIPS.map(([id, label]) => (
          <button key={id} className='chip' aria-pressed={filter === id} onClick={() => {
            setFilter(id);
            const first = ANGLES.find((x) => id === 'all' || x.group === id);
            if (first && !ANGLES.find((x) => x.id === sel && (id === 'all' || x.group === id))) setSel(first.id);
          }}>{label}</button>
        ))}
      </div>
      <div className='layout'>
        <section>
          <div className='grid'>
            {list.map((x) => (
              <button key={x.id} className='card' aria-selected={x.id === a.id} onClick={() => setSel(x.id)}>
                <div style={{ width: '100%' }} dangerouslySetInnerHTML={{ __html: diagramSVG(x) }} />
                <div className='name'>{x.ar}</div>
                <div className='en'>{x.en}</div>
              </button>
            ))}
          </div>
        </section>
        <aside className='detail'>
          <div className='diagram' dangerouslySetInnerHTML={{ __html: diagramSVG(a) }} />
          <h2>{a.ar}</h2>
          <p className='en'>{a.en}</p>
          <span className='tag'>{a.groupAr}</span>
          <p>{a.desc}</p>
          <div className='use'><strong>إمتى تستخدمها؟</strong><br />{a.use}</div>
          <div className='prompt'>
            <p className='prompt-label'>البرومبت (ارفع الصورة وانسخ الزاوية دي):</p>
            <pre>{prompt}</pre>
            <CopyButton text={prompt} />
          </div>
          <div className='controls'>
            <button className='btn' onClick={() => move(-1)}>السابق</button>
            <button className='btn' onClick={() => move(1)}>التالي</button>
          </div>
        </aside>
      </div>
    </div>
  );
}

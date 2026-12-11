import { useState } from 'react';
import { TYPES, FONTS, buildPrompt } from '../data/typography';
import { cssToObj } from '../lib/utils';
import CopyButton from './CopyButton';

const GROUPS = [['social', 'سوشيال ومواقع'], ['display', 'عناوين ولوجوهات'], ['luxury', 'برانديج فخم'], ['fun', 'حر وحيوي'], ['other', 'أخرى (معاينة تقريبية)']];
const isOK = (w) => w.trim().length > 0 && !/[A-Za-z0-9]/.test(w);

export default function TypoPage() {
  const [word, setWord] = useState('مرحبا');
  const [a, setA] = useState('#facc15');
  const [b, setB] = useState('#3b1d00');
  const [c, setC] = useState('#0b0907');
  const [sel, setSel] = useState(0);
  const [fontId, setFontId] = useState(FONTS[0].id);

  const f = FONTS.find((x) => x.id === fontId) || FONTS[0];
  const ok = isOK(word);
  const prompt = ok ? buildPrompt(TYPES[sel], word.trim(), a, b, c, f) : 'اكتب كلمة عربية عشان يظهر البرومبت.';
  const warn = !word.trim() ? 'اكتب الكلمة الأول' : (ok ? '' : 'اكتب بالحروف العربية بس، من غير أرقام أو حروف إنجليزي');

  return (
    <div className='wrap'>
      <header>
        <h2 className='page-title'>✒️ التايبوجرافي العربي</h2>
        <p className='hint'>اكتب الكلمة، واختار الخط والألوان والستايل. البرومبت بيتحدث لحظياً.</p>
      </header>
      <div className='type-controls'>
        <label>الكلمة<input type='text' dir='rtl' maxLength={40} value={word} onChange={(e) => setWord(e.target.value)} /></label>
        <label>الخط
          <select value={f.id} onChange={(e) => setFontId(e.target.value)}>
            {GROUPS.map(([gid, gname]) => (
              <optgroup key={gid} label={gname}>
                {FONTS.filter((x) => x.group === gid).map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
              </optgroup>
            ))}
          </select>
        </label>
        <label>لون التعبئة<input type='color' value={a} onChange={(e) => setA(e.target.value)} /></label>
        <label>لون الحد والظل<input type='color' value={b} onChange={(e) => setB(e.target.value)} /></label>
        <label>لون الخلفية<input type='color' value={c} onChange={(e) => setC(e.target.value)} /></label>
      </div>
      <p className='warn'>{warn}</p>
      <p className='tf-note'>{f.ok ? '' : f.note}</p>
      <p className='hint'>راجع الحروف دي قبل ما تنسخ البرومبت، لأن أي حرف غلط هيتكتب غلط في الصورة.</p>
      <div className='letters'>
        {Array.from(word).map((ch, i) => (
          <span key={i}>{ch === ' ' ? '␣' : ch}<b>{i + 1}</b></span>
        ))}
      </div>
      <div className='grid'>
        {TYPES.map((t, i) => {
          const prevStyle = { background: c, ...cssToObj(t.css(a, b)), fontFamily: f.css };
          return (
            <div key={t.ar} className={'card tcard' + (i === sel ? ' active' : '')} onClick={() => setSel(i)}>
              <div className='tprev' style={prevStyle}>{ok ? word.trim() : 'مرحبا'}</div>
              <h3>{t.ar}</h3>
              <p className='tlabel'>{t.en}</p>
            </div>
          );
        })}
      </div>
      <div className='prompt-box'>
        <h3>البرومبت</h3>
        <pre>{prompt}</pre>
        <CopyButton text={prompt} disabled={!ok} />
      </div>
    </div>
  );
}

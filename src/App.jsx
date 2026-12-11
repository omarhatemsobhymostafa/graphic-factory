import { useEffect, useState } from 'react';
import Intro from './components/Intro';
import CameraPage from './components/CameraPage';
import StylesPage from './components/StylesPage';
import LightPage from './components/LightPage';
import TypoPage from './components/TypoPage';

const TABS = [
  { id: 'camera', label: '🎥 زوايا الكاميرا', Page: CameraPage },
  { id: 'styles', label: '🎨 استايلات التصميم', Page: StylesPage },
  { id: 'light', label: '💡 الإضاءة والظلال', Page: LightPage },
  { id: 'type', label: '✒️ التايبوجرافي العربي', Page: TypoPage },
];

export default function App() {
  const [tab, setTab] = useState('camera');
  const [introGone, setIntroGone] = useState(false);
  const [introHidden, setIntroHidden] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setIntroGone(true), 2200);
    const t2 = setTimeout(() => setIntroHidden(true), 3000);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  const Current = TABS.find((t) => t.id === tab).Page;

  return (
    <>
      {!introHidden && <Intro gone={introGone} />}
      <header className='topbar'><h1 className='brand'>مصنع جرافيك</h1></header>
      <nav className='tabs'>
        {TABS.map((t) => (
          <button key={t.id} className='tab' aria-pressed={t.id === tab} onClick={() => setTab(t.id)}>{t.label}</button>
        ))}
      </nav>
      <main key={tab} className='page'>
        <Current />
      </main>
    </>
  );
}

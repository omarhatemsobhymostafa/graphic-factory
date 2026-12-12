import Seal from './Seal';

export default function Navbar({ tabs, active, onChange }) {
  return (
    <header className='nav'>
      <div className='nav-inner'>
        <a className='nav-brand' href='#' onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
          <Seal />
          <span className='nav-name'>مصنع جرافيك</span>
        </a>
        <nav className='nav-links' aria-label='التنقل الرئيسي'>
          {tabs.map((t) => (
            <button key={t.id} className='nav-link tab' aria-pressed={t.id === active} onClick={() => onChange(t.id)}>
              {t.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}

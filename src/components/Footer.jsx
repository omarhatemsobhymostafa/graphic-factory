import Seal from './Seal';

export default function Footer() {
  return (
    <footer className='site-footer'>
      <div className='foot-brand'>مصنع جرافيك</div>
      <div className='foot-seal'><Seal small /></div>
      <p>أدوات برومبت عربية للمصممين والمصورين.</p>
      <p className='foot-copy'>© 2026 مصنع جرافيك. كل الحقوق محفوظة.</p>
    </footer>
  );
}

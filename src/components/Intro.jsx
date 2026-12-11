export default function Intro({ gone }) {
  return (
    <div id='intro' className={gone ? 'gone' : ''}>
      <div className='intro-brand'>مصنع جرافيك</div>
    </div>
  );
}

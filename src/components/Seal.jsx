export default function Seal({ small }) {
  return (
    <svg className={small ? 'seal seal-sm' : 'seal'} viewBox='0 0 44 44' aria-hidden='true'>
      <circle cx='22' cy='22' r='20' fill='none' stroke='#e0b11f' strokeWidth='1.5' />
      <circle cx='22' cy='22' r='15' fill='#0a0a0a' />
      <text x='22' y='29' textAnchor='middle' fontFamily='Aref Ruqaa, Amiri, serif' fontSize='20' fill='#f5d76e'>م</text>
    </svg>
  );
}

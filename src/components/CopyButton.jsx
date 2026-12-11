import { useState } from 'react';
import { copyText } from '../lib/utils';

export default function CopyButton({ text, disabled }) {
  const [done, setDone] = useState(false);
  return (
    <button
      className='copy-btn btn primary'
      disabled={disabled}
      onClick={() => copyText(text).then(() => {
        setDone(true);
        setTimeout(() => setDone(false), 1500);
      })}
    >
      {done ? 'تم النسخ ✓' : 'نسخ البرومبت'}
    </button>
  );
}

function fallbackCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); } catch (e) {}
  document.body.removeChild(ta);
}

export function copyText(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
  }
  return Promise.resolve(fallbackCopy(text));
}

// Turns a CSS declaration string like "color:#fff;font-weight:900" into a React style object.
export function cssToObj(css) {
  const out = {};
  String(css || '').split(';').forEach((rule) => {
    const i = rule.indexOf(':');
    if (i < 0) return;
    const k = rule.slice(0, i).trim();
    const v = rule.slice(i + 1).trim();
    if (!k) return;
    if (k.startsWith('--')) out[k] = v;
    else out[k.replace(/-([a-z])/g, (_, c) => c.toUpperCase())] = v;
  });
  return out;
}

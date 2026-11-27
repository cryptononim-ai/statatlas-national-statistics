// StatAtlas formatting helpers — one job: present numbers consistently.

export function num(v, decimals = 1) {
  return Number(v).toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function pct(v, decimals = 1) {
  return `${num(v, decimals)}%`;
}

export function usdBillions(v) {
  return `$${num(v, 1)}B`;
}

export function millions(v) {
  return `${num(v, 1)}M`;
}

export function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

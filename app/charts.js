// StatAtlas charts — inline SVG builders, no libraries, no network.
// Every chart is a pure function of (values, labels, options) so the
// dossier's outline and the screenshots always show the same picture.

import { num } from './format.js';

const NAVY = '#0e2a47';
const TEAL = '#0e7c7b';
const AMBER = '#e8a33d';
const SLATE = '#5b6b7d';
const GRID = '#e3e0d8';
const NEG = '#b3402e';

function svgOpen(w, h, label) {
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">`;
}

// Vertical bar chart with value labels and a zero line when values go negative.
export function barChart({ values, labels, width = 640, height = 260, color = TEAL, highlight = null, highlightColor = AMBER, decimals = 1, unit = '' }) {
  const padL = 44, padR = 10, padT = 26, padB = 30;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const min = Math.min(0, ...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const y = (v) => padT + plotH - ((v - min) / span) * plotH;
  const bw = plotW / values.length;
  const zeroY = y(0);
  let out = svgOpen(width, height, 'Bar chart');
  out += `<line x1="${padL}" y1="${zeroY}" x2="${width - padR}" y2="${zeroY}" stroke="${NAVY}" stroke-width="1"/>`;
  // gridlines at 3 levels
  for (let g = 0; g <= 2; g++) {
    const gv = min + (span * g) / 2;
    const gy = y(gv);
    out += `<line x1="${padL}" y1="${gy}" x2="${width - padR}" y2="${gy}" stroke="${GRID}" stroke-width="1"/>`;
    out += `<text x="${padL - 6}" y="${gy + 4}" text-anchor="end" font-size="11" fill="${SLATE}">${num(gv, decimals)}${unit}</text>`;
  }
  values.forEach((v, i) => {
    const x = padL + i * bw + bw * 0.18;
    const w = bw * 0.64;
    const top = y(Math.max(v, 0));
    const bot = y(Math.min(v, 0));
    const fill = v < 0 ? NEG : i === highlight ? highlightColor : color;
    out += `<rect x="${x.toFixed(1)}" y="${top.toFixed(1)}" width="${w.toFixed(1)}" height="${Math.max(1, bot - top).toFixed(1)}" fill="${fill}" rx="2"><title>${labels[i]}: ${num(v, decimals)}${unit}</title></rect>`;
    out += `<text x="${(x + w / 2).toFixed(1)}" y="${(top - 5).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="${NAVY}">${num(v, decimals)}</text>`;
    out += `<text x="${(x + w / 2).toFixed(1)}" y="${height - 10}" text-anchor="middle" font-size="11" fill="${SLATE}">${labels[i]}</text>`;
  });
  return out + '</svg>';
}

// Line chart with dots and value labels, for a series over years.
export function lineChart({ values, labels, width = 640, height = 260, color = TEAL, decimals = 1, unit = '' }) {
  const padL = 44, padR = 14, padT = 26, padB = 30;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const lo = min - span * 0.12;
  const hi = max + span * 0.12;
  const x = (i) => padL + (i / (values.length - 1)) * plotW;
  const y = (v) => padT + plotH - ((v - lo) / (hi - lo)) * plotH;
  let out = svgOpen(width, height, 'Line chart');
  for (let g = 0; g <= 3; g++) {
    const gv = lo + ((hi - lo) * g) / 3;
    const gy = y(gv);
    out += `<line x1="${padL}" y1="${gy}" x2="${width - padR}" y2="${gy}" stroke="${GRID}" stroke-width="1"/>`;
    out += `<text x="${padL - 6}" y="${gy + 4}" text-anchor="end" font-size="11" fill="${SLATE}">${num(gv, decimals)}${unit}</text>`;
  }
  const pts = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  out += `<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round"/>`;
  values.forEach((v, i) => {
    out += `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="3.5" fill="#fff" stroke="${color}" stroke-width="2"><title>${labels[i]}: ${num(v, decimals)}${unit}</title></circle>`;
    if (i % 2 === 0 || i === values.length - 1) {
      out += `<text x="${x(i).toFixed(1)}" y="${(y(v) - 9).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="${NAVY}">${num(v, decimals)}</text>`;
    }
    out += `<text x="${x(i).toFixed(1)}" y="${height - 10}" text-anchor="middle" font-size="11" fill="${SLATE}">${labels[i]}</text>`;
  });
  return out + '</svg>';
}

// Donut chart with a legend; shares must sum to ~100.
export function donut({ parts, size = 220, colors = [TEAL, NAVY, AMBER, '#7a9e7e', '#c96f4a', '#8a6fae', '#4a90a4', '#b0a06a', '#9aa5b1'] }) {
  const r = 82;
  const cx = size / 2;
  const cy = size / 2;
  const total = parts.reduce((a, p) => a + p.share, 0);
  let angle = -Math.PI / 2;
  let out = svgOpen(size, size, 'Donut chart');
  parts.forEach((p, i) => {
    const frac = p.share / total;
    const a2 = angle + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x1 = cx + r * Math.cos(angle);
    const y1 = cy + r * Math.sin(angle);
    const x2 = cx + r * Math.cos(a2);
    const y2 = cy + r * Math.sin(a2);
    const r2 = r - 34;
    const x3 = cx + r2 * Math.cos(a2);
    const y3 = cy + r2 * Math.sin(a2);
    const x4 = cx + r2 * Math.cos(angle);
    const y4 = cy + r2 * Math.sin(angle);
    out += `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} L ${x3.toFixed(1)} ${y3.toFixed(1)} A ${r2} ${r2} 0 ${large} 0 ${x4.toFixed(1)} ${y4.toFixed(1)} Z" fill="${colors[i % colors.length]}"><title>${p.name}: ${num(p.share, 1)}%</title></path>`;
    angle = a2;
  });
  out += `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="20" font-weight="700" fill="${NAVY}">${num(total, 0)}%</text>`;
  out += `<text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="11" fill="${SLATE}">of total</text></svg>`;
  return out;
}

// Horizontal bar chart for ranked lists (provinces, peers).
export function hbarChart({ rows, width = 640, barH = 26, gap = 8, color = TEAL, decimals = 1, unit = '', highlight = null, highlightColor = AMBER }) {
  const padL = 150, padR = 64, padT = 8;
  const height = padT + rows.length * (barH + gap) + 8;
  const max = Math.max(...rows.map((r) => r.value));
  const plotW = width - padL - padR;
  let out = svgOpen(width, height, 'Horizontal bar chart');
  rows.forEach((row, i) => {
    const y = padT + i * (barH + gap);
    const w = Math.max(2, (row.value / max) * plotW);
    const fill = row.name === highlight ? highlightColor : color;
    out += `<text x="${padL - 8}" y="${y + barH / 2 + 4}" text-anchor="end" font-size="12" fill="${NAVY}">${row.name}</text>`;
    out += `<rect x="${padL}" y="${y}" width="${w.toFixed(1)}" height="${barH}" fill="${fill}" rx="3"><title>${row.name}: ${num(row.value, decimals)}${unit}</title></rect>`;
    out += `<text x="${padL + w + 8}" y="${y + barH / 2 + 4}" font-size="12" font-weight="600" fill="${NAVY}">${num(row.value, decimals)}${unit}</text>`;
  });
  return out + '</svg>';
}

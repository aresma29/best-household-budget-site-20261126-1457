/* ScribbleLedger charts — hand-built SVG, no library, no network.
   Donut slices and bars are filled with a diagonal hachure pattern so the
   charts look drawn with a pencil, not plotted by a machine. */

function hatchDefs(id) {
  return `<defs>
    <pattern id="hatch-${id}" width="7" height="7" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
      <rect width="7" height="7" fill="none"></rect>
      <line x1="0" y1="0" x2="0" y2="7" stroke="currentColor" stroke-width="1.6"></line>
    </pattern>
    <pattern id="hatch-soft-${id}" width="9" height="9" patternTransform="rotate(-45)" patternUnits="userSpaceOnUse">
      <rect width="9" height="9" fill="none"></rect>
      <line x1="0" y1="0" x2="0" y2="9" stroke="currentColor" stroke-width="1"></line>
    </pattern>
  </defs>`;
}

/* Donut of spending by envelope. segments: [{label, value, color}] */
export function donut(segments, size = 260) {
  const total = segments.reduce((s, x) => s + x.value, 0);
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 14;
  const inner = r - 34;
  let angle = -Math.PI / 2;
  let paths = '';
  const gap = total > 0 ? 0.012 : 0;
  for (const seg of segments) {
    if (seg.value <= 0) continue;
    const frac = seg.value / total;
    const a0 = angle + gap;
    const a1 = angle + frac * Math.PI * 2 - gap;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const xi1 = cx + inner * Math.cos(a1);
    const yi1 = cy + inner * Math.sin(a1);
    const xi0 = cx + inner * Math.cos(a0);
    const yi0 = cy + inner * Math.sin(a0);
    paths += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="${seg.color}" fill-opacity="0.32" stroke="${seg.color}" stroke-width="2"></path>`;
    paths += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="url(#hatch-donut)" style="color:${seg.color}"></path>`;
    angle += frac * Math.PI * 2;
  }
  const legend = segments
    .filter((s) => s.value > 0)
    .map((s) => `<span><span class="swatch" style="background:${s.color}"></span>${s.label} — ${Math.round((s.value / total) * 100)}%</span>`)
    .join('');
  return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Donat pembagian belanja bulan ini" style="max-width:100%;height:auto;display:block;margin:0 auto">
    ${hatchDefs('donut')}
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#2b2620" stroke-width="2" stroke-dasharray="3 4"></circle>
    ${paths}
    <text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="15" fill="#5b5347">total belanja</text>
    <text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="17" font-weight="700" fill="#2b2620">Rp ${(total / 1000000).toFixed(2)} jt</text>
  </svg>
  <div class="legend">${legend}</div>`;
}

/* Horizontal comparison bars: income vs spending for three months. */
export function monthBars(rows) {
  const max = Math.max(...rows.flatMap((r) => [r.income, r.spent]), 1);
  const bars = rows
    .map((r) => {
      const iw = Math.round((r.income / max) * 100);
      const sw = Math.round((r.spent / max) * 100);
      return `<div style="margin:10px 0">
        <div style="display:flex;justify-content:space-between;font-weight:700"><span>${r.label}</span><span>${r.saved >= 0 ? 'sisa Rp ' + r.saved.toLocaleString('id-ID') : 'tekor Rp ' + Math.abs(r.saved).toLocaleString('id-ID')}</span></div>
        <div style="font-size:.85rem;color:#5b5347">masuk</div>
        <div class="bar-track" role="img" aria-label="Pemasukan ${r.label}"><div class="bar-fill saved" style="width:${iw}%"></div></div>
        <div style="font-size:.85rem;color:#5b5347">keluar</div>
        <div class="bar-track" role="img" aria-label="Pengeluaran ${r.label}"><div class="bar-fill" style="width:${sw}%"></div></div>
      </div>`;
    })
    .join('');
  return `<div>${bars}</div>
  <p class="note">Batang hijau = uang masuk, batang biru arsir = uang keluar. Tiga bulan terakhir, dihitung dari catatan yang sama dengan halaman Catatan Belanja.</p>`;
}

/* A small wobbly underline SVG used under section headings. The curve is
   deliberately uneven so it reads as a pen stroke, not a rule. */
export function scribbleLine(width = 220) {
  return `<svg width="${width}" height="12" viewBox="0 0 ${width} 12" aria-hidden="true"><path d="M2 8 Q ${width / 4} 3 ${width / 2} 7 T ${width - 2} 5" fill="none" stroke="#b3402e" stroke-width="2.5" stroke-linecap="round"></path></svg>`;
}

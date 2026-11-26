/* ScribbleLedger views — one function per route, all rendered from data.js.
   Every control works: month switching recomputes, adding a note moves the
   balances, bill toggles and goal contributions update their own totals. */

import { FAMILY, MONTHS, MONTH_KEYS, GOALS, PRICE_CHECK, billsFor, spentByCategory, monthTotals, fmt } from './data.js';
import { donut, monthBars, scribbleLine } from './charts.js';

export const state = {
  month: '2026-11',
  filter: 'semua',
  added: [], // transactions added by the reader this session
  billPaid: {}, // bill id -> paid override for the current month
  goalExtra: {}, // goal id -> extra rupiah contributed this session
};

export function monthData() {
  const base = MONTHS[state.month];
  const tx = [...base.transactions, ...state.added.filter((t) => t.month === state.month)];
  return { ...base, transactions: tx };
}

function bills() {
  return billsFor(state.month).map((b) => ({
    ...b,
    paid: state.billPaid[b.id] !== undefined ? state.billPaid[b.id] : b.paid,
  }));
}

function goals() {
  return GOALS.map((g) => ({ ...g, saved: g.saved + (state.goalExtra[g.id] || 0) }));
}

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function moneyTicker(amount, cls = '') {
  return `<span class="big-money ${cls}" data-ticker="${amount}">${fmt(amount)}</span>`;
}

export function viewOverview() {
  const m = monthData();
  const t = monthTotals(m);
  const spent = spentByCategory(m);
  const segs = m.envelopes.map((e) => ({ label: e.name, value: spent[e.id] || 0, color: e.color }));
  const rows = MONTH_KEYS.map((k) => {
    const mm = MONTHS[k];
    const tt = monthTotals({ ...mm, transactions: [...mm.transactions, ...state.added.filter((x) => x.month === k)] });
    return { label: mm.label, income: tt.income + tt.extraIn, spent: tt.spent, saved: tt.left };
  });
  const recent = [...m.transactions].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 5);
  const unpaid = bills().filter((b) => !b.paid);
  const unpaidSum = unpaid.reduce((s, b) => s + b.amount, 0);
  return `<div class="fade-in">
  <h2>Ringkasan ${esc(m.label)}</h2>
  ${scribbleLine(240)}
  <p class="lede">Buku kas ${esc(FAMILY.name)} di ${esc(FAMILY.city)}. ${esc(m.note)} Angka di bawah ini dihitung dari catatan belanja bulan ini — tambah satu catatan, semua angka ikut bergerak.</p>
  <div class="bento">
    <section class="card wide" aria-label="Sisa uang bulan ini">
      <h3>Sisa uang bulan ini</h3>
      <p class="shimmer" style="font-size:2.2rem;font-weight:700;margin:2px 0" data-ticker="${t.left}">${fmt(t.left)}</p>
      <p>dari pemasukan <strong>${fmt(t.income + t.extraIn)}</strong> dikurangi belanja <strong>${fmt(t.spent)}</strong>. <span class="scribble-arrow">catatan tangan Ibu Sari &darr;</span></p>
      <p class="note">Pemasukan: ${m.income.map((i) => `${esc(i.source)} ${fmt(i.amount)}`).join(' &middot; ')}.</p>
    </section>
    <section class="card" aria-label="Tagihan belum dibayar">
      <h3>Tagihan menunggu</h3>
      ${unpaid.length === 0
        ? `<p class="pos">Semua tagihan bulan ini lunas.</p>`
        : `<p class="big-money warn" data-ticker="${unpaidSum}">${fmt(unpaidSum)}</p>
           <p>${unpaid.length} tagihan belum dibayar: ${unpaid.map((b) => esc(b.name)).join(', ')}.</p>
           <p><a href="#/bills">Buka halaman Tagihan &rarr;</a></p>`}
    </section>
    <section class="card" aria-label="Pembagian belanja">
      <h3>Ke mana uang pergi?</h3>
      ${donut(segs)}
    </section>
    <section class="card" aria-label="Catatan terakhir">
      <h3>Catatan terakhir</h3>
      <table><thead><tr><th>Tanggal</th><th>Catatan</th><th class="num">Jumlah</th></tr></thead><tbody>
      ${recent.map((x) => `<tr><td>${esc(x.date.slice(5))}</td><td>${esc(x.desc)}</td><td class="num ${x.type === 'in' ? 'pos' : 'neg'}">${x.type === 'in' ? '+' : '&minus;'}${fmt(x.amount)}</td></tr>`).join('')}
      </tbody></table>
      <p><a href="#/transactions">Lihat semua catatan &rarr;</a></p>
    </section>
    <section class="card" aria-label="Anggota keluarga">
      <h3>Siapa di buku ini</h3>
      ${FAMILY.members.map((p) => `<p><strong>${esc(p.name)}</strong><br><span class="muted">${esc(p.role)}${p.income ? ` — ${fmt(p.income)}/bulan` : ''}</span></p>`).join('')}
      <p class="note">${esc(FAMILY.home)}</p>
    </section>
    <section class="card full" aria-label="Tiga bulan terakhir">
      <h3>Tiga bulan terakhir, masuk lawan keluar</h3>
      ${monthBars(rows)}
    </section>
  </div>
  <h3 class="section-title">Harga yang kami catat di pasar</h3>
  <div class="card"><table><thead><tr><th>Barang</th><th class="num">Harga</th><th>Tempat cek</th><th class="hide-m">Tanggal</th></tr></thead><tbody>
  ${PRICE_CHECK.map((p) => `<tr><td>${esc(p.item)}</td><td class="num">${fmt(p.price)}</td><td>${esc(p.where)}</td><td class="hide-m">${esc(p.when)}</td></tr>`).join('')}
  </tbody></table><p class="note">Harga-harga ini yang dipakai saat menulis anggaran belanja dapur Rp 1.800.000/bulan.</p></div>
  </div>`;
}

export function viewBudget() {
  const m = monthData();
  const t = monthTotals(m);
  const spent = spentByCategory(m);
  const totalAlloc = m.envelopes.reduce((s, e) => s + e.allocated, 0);
  const totalSpent = m.envelopes.reduce((s, e) => s + (spent[e.id] || 0), 0);
  return `<div class="fade-in">
  <h2>Amplop ${esc(m.label)}</h2>
  ${scribbleLine(200)}
  <p class="lede">Sistem amplop: tiap awal bulan uang dibagi ke delapan amplop. Yang terpakai dihitung dari catatan belanja — bukan angka yang ditulis tangan dua kali. Total amplop ${fmt(totalAlloc)} dari pemasukan ${fmt(t.income + t.extraIn)}.</p>
  <div class="bento">
  ${m.envelopes.map((e) => {
    const s = spent[e.id] || 0;
    const left = e.allocated - s;
    const pct = Math.min(100, Math.round((s / e.allocated) * 100));
    return `<section class="card" aria-label="Amplop ${esc(e.name)}">
      <h3><span class="swatch" style="display:inline-block;width:14px;height:14px;background:${e.color};border:1.5px solid #2b2620;margin-right:6px"></span>${esc(e.name)}</h3>
      <p><strong>${fmt(s)}</strong> terpakai dari ${fmt(e.allocated)} <span class="muted">(${pct}%)</span></p>
      <div class="bar-track" role="img" aria-label="${esc(e.name)} terpakai ${pct} persen"><div class="bar-fill ${left < 0 ? 'over' : ''}" style="width:${pct}%;background:repeating-linear-gradient(-45deg, ${e.color} 0 6px, ${e.color}66 6px 12px)"></div></div>
      <p class="${left < 0 ? 'neg' : 'pos'}">${left < 0 ? `Jebol ${fmt(Math.abs(left))} — ambil dari amplop Lain-lain.` : `Sisa ${fmt(left)}.`}</p>
    </section>`;
  }).join('')}
  </div>
  <div class="card" style="margin-top:16px">
    <h3>Total amplop</h3>
    <p>Terpakai <strong>${fmt(totalSpent)}</strong> dari ${fmt(totalAlloc)} — sisa amplop <strong class="${totalAlloc - totalSpent < 0 ? 'neg' : 'pos'}">${fmt(totalAlloc - totalSpent)}</strong>.</p>
    <p class="note">Amplop yang jebol bulan lalu: September, amplop Sekolah jebol Rp 75.000 karena uang buku Dimas — ditutup dari amplop Hiburan. Oktober tidak ada yang jebol.</p>
    <p><a href="#/transactions">Tambah catatan belanja &rarr;</a> <span class="muted">&middot;</span> <a href="#/calculators">Simulasikan potongan &rarr;</a></p>
  </div>
  </div>`;
}

export function viewTransactions() {
  const m = monthData();
  const t = monthTotals(m);
  const cats = m.envelopes;
  const list = [...m.transactions].sort((a, b) => (a.date < b.date ? 1 : -1));
  const shown = state.filter === 'semua' ? list : list.filter((x) => x.cat === state.filter);
  return `<div class="fade-in">
  <h2>Catatan Belanja ${esc(m.label)}</h2>
  ${scribbleLine(260)}
  <p class="lede">Setiap rupiah keluar dan masuk ditulis di sini. Tambah catatan di bawah — saldo, amplop, dan ringkasan langsung berubah. Total keluar bulan ini <strong>${fmt(t.spent)}</strong>, masuk <strong>${fmt(t.income + t.extraIn)}</strong>.</p>
  <div class="two-col">
    <section class="card">
      <h3>Tulis catatan baru</h3>
      <form id="add-form" class="grid-form">
        <label>Tanggal<input type="date" name="date" value="2026-11-26" required></label>
        <label>Jenis<select name="type"><option value="out">Keluar (belanja)</option><option value="in">Masuk (penghasilan)</option></select></label>
        <label class="full-row">Keterangan<input type="text" name="desc" placeholder="cth: Beras 5 kg + gula 1 kg" required maxlength="120"></label>
        <label>Amplop<select name="cat">${cats.map((c) => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select></label>
        <label>Jumlah (Rp)<input type="number" name="amount" min="1000" max="100000000" step="500" placeholder="50000" required></label>
        <p class="full-row"><button class="btn" type="submit">Simpan ke buku</button></p>
        <p class="full-row note" id="add-msg" role="status"></p>
      </form>
    </section>
    <section class="card">
      <h3>Saring catatan</h3>
      <p>
        <button class="btn small ${state.filter === 'semua' ? '' : 'ghost'}" data-filter="semua">Semua</button>
        ${cats.map((c) => `<button class="btn small ${state.filter === c.id ? '' : 'ghost'}" data-filter="${c.id}">${esc(c.name)}</button>`).join('')}
      </p>
      <p class="note">Menampilkan ${shown.length} dari ${list.length} catatan bulan ini.</p>
      <p class="note">Catatan yang kamu tambah tersimpan di halaman ini selama dibuka — buku asli keluarga tidak diubah.</p>
    </section>
  </div>
  <h3 class="section-title">Semua catatan</h3>
  <div class="card"><table><thead><tr><th>Tanggal</th><th>Catatan</th><th>Amplop</th><th class="num">Jumlah</th><th></th></tr></thead><tbody>
  ${shown.map((x) => {
    const cat = cats.find((c) => c.id === x.cat);
    const removable = x.id.startsWith('u-');
    return `<tr><td>${esc(x.date)}</td><td>${esc(x.desc)}</td><td>${cat ? esc(cat.name) : esc(x.cat)}</td><td class="num ${x.type === 'in' ? 'pos' : 'neg'}">${x.type === 'in' ? '+' : '&minus;'}${fmt(x.amount)}</td><td>${removable ? `<button class="btn small ghost" data-del="${x.id}">Hapus</button>` : ''}</td></tr>`;
  }).join('') || '<tr><td colspan="5">Belum ada catatan di amplop ini bulan ini.</td></tr>'}
  </tbody></table></div>
  </div>`;
}

export function viewBills() {
  const bs = bills();
  const m = monthData();
  const paidSum = bs.filter((b) => b.paid).reduce((s, b) => s + b.amount, 0);
  const dueSum = bs.filter((b) => !b.paid).reduce((s, b) => s + b.amount, 0);
  const today = '2026-11-26';
  return `<div class="fade-in">
  <h2>Tagihan ${esc(m.label)}</h2>
  ${scribbleLine(180)}
  <p class="lede">Delapan tagihan rutin setiap bulan. Ketuk “Tandai lunas” saat sudah dibayar — total di bawah langsung berubah. Sudah dibayar <strong>${fmt(paidSum)}</strong>, masih menunggu <strong>${fmt(dueSum)}</strong>.</p>
  <div class="bento">
  ${bs.map((b) => {
    const late = !b.paid && b.due < today;
    const pill = b.paid ? '<span class="pill paid">Lunas</span>' : late ? '<span class="pill late">Lewat tanggal</span>' : '<span class="pill due">Menunggu</span>';
    return `<section class="card" aria-label="Tagihan ${esc(b.name)}">
      <h3>${esc(b.name)}</h3>
      <p class="big-money ${b.paid ? 'good' : 'warn'}">${fmt(b.amount)}</p>
      <p>Jatuh tempo <strong>${esc(b.due)}</strong> ${pill}</p>
      <p class="note">${esc(b.source)}</p>
      <p><button class="btn small ${b.paid ? 'ghost' : ''}" data-bill="${b.id}">${b.paid ? 'Batalkan lunas' : 'Tandai lunas'}</button></p>
    </section>`;
  }).join('')}
  </div>
  <div class="card" style="margin-top:16px">
    <h3>Catatan Ibu Sari</h3>
    <p>“Listrik naik dari Rp 290.000 (September) ke Rp 312.400 (November) karena Dimas sering belajar sampai malam. BPJS Rp 105.000 jatuh tempo hari ini — jangan lupa dibayar sebelum tidur.”</p>
    <p class="note">Total tagihan bulan ini: ${fmt(paidSum + dueSum)}. Tagihan adalah amplop “Tagihan Rumah” Rp 1.100.000 — sisa amplop setelah semua lunas: ${fmt(1100000 - (paidSum + dueSum))}.</p>
  </div>
  </div>`;
}

export function viewCalculators() {
  const m = monthData();
  const t = monthTotals(m);
  const spent = spentByCategory(m);
  const opts = m.envelopes.map((e) => `<option value="${e.id}">${esc(e.name)} — terpakai ${fmt(spent[e.id] || 0)}</option>`).join('');
  return `<div class="fade-in">
  <h2>Kalkulator Keluarga</h2>
  ${scribbleLine(200)}
  <p class="lede">Dua alat yang dipakai keluarga Prasetyo tiap awal bulan. Keduanya menghitung dari angka bulan ini (${esc(m.label)}: sisa ${fmt(t.left)}), bukan dari angka contoh.</p>
  <div class="two-col">
    <section class="card" aria-label="Perencana tanggal tabungan">
      <h3>1 &middot; Kapan target tercapai?</h3>
      <p class="note">Pilih target, isi yang sudah terkumpul dan yang bisa disisihkan tiap bulan — kalkulator memberi tanggal selesainya.</p>
      <form id="goal-form" class="grid-form">
        <label class="full-row">Target<select name="goal">${goals().map((g) => `<option value="${g.id}">${esc(g.name)} — target ${fmt(g.target)}</option>`).join('')}</select></label>
        <label>Tabungan tiap bulan (Rp)<input type="number" name="monthly" min="10000" max="10000000" step="10000" value="250000" required></label>
        <label>Tanggal mulai<input type="date" name="start" value="2026-12-01" required></label>
        <p class="full-row"><button class="btn" type="submit">Hitung tanggal selesai</button></p>
      </form>
      <p class="calc-out" id="goal-out" role="status">Isi angka lalu tekan “Hitung tanggal selesai”.</p>
    </section>
    <section class="card" aria-label="Simulator potongan belanja">
      <h3>2 &middot; Kalau potong belanja ini?</h3>
      <p class="note">Pilih satu amplop, geser berapa persen dipotong — lihat berapa rupiah selamat tiap bulan dan tiap tahun, plus setara berapa kilogram beras.</p>
      <form id="cut-form" class="grid-form">
        <label class="full-row">Amplop yang dipotong<select name="env" id="cut-env">${opts}</select></label>
        <label class="full-row">Potong <output id="cut-pct-out" for="cut-pct">15%</output><input type="range" id="cut-pct" name="pct" min="0" max="50" step="5" value="15"></label>
      </form>
      <p class="calc-out" id="cut-out" role="status"></p>
    </section>
  </div>
  <div class="card" style="margin-top:16px">
    <h3>Contoh yang sudah dihitung Ibu Sari</h3>
    <p>Potong <strong>Makan di Luar 50%</strong> (dari Rp 92.000 yang sudah terpakai bulan ini) menyimpan <strong>Rp 46.000/bulan</strong>, atau <strong>Rp 552.000/tahun</strong> — cukup untuk 8,5 kg beras. Potong <strong>Hiburan 50%</strong> menyimpan Rp 14.000/bulan. Yang paling besar: potong <strong>Belanja Dapur 10%</strong> dengan belanja lebih teliti di Pasar Peterongan menyimpan sekitar <strong>Rp 32.290/bulan</strong>. Geser penggeser di atas untuk menghitung potonganmu sendiri dari angka bulan ini.</p>
    <p class="note">Harga beras Rp 64.500/5 kg = Rp 12.900/kg (cek Indomaret Gayamsari, 24 Nov 2026) dipakai untuk mengubah rupiah jadi kilogram beras.</p>
  </div>
  </div>`;
}

export function viewGoals() {
  const gs = goals();
  const totalSaved = gs.reduce((s, g) => s + g.saved, 0);
  const totalTarget = gs.reduce((s, g) => s + g.target, 0);
  return `<div class="fade-in">
  <h2>Target Keluarga</h2>
  ${scribbleLine(170)}
  <p class="lede">Empat hal yang sedang ditabung bersama. Terkumpul <strong>${fmt(totalSaved)}</strong> dari total target <strong>${fmt(totalTarget)}</strong> (${Math.round((totalSaved / totalTarget) * 100)}%). Tekan “+ Rp 50.000” untuk mencatat setoran — batang dan total ikut bergerak.</p>
  <div class="bento">
  ${gs.map((g) => {
    const pct = Math.min(100, Math.round((g.saved / g.target) * 100));
    const left = g.target - g.saved;
    return `<section class="card" aria-label="Target ${esc(g.name)}">
      <h3>${esc(g.name)}</h3>
      <p><strong>${fmt(g.saved)}</strong> dari ${fmt(g.target)} <span class="muted">(${pct}%)</span></p>
      <div class="bar-track" role="img" aria-label="${esc(g.name)} tercapai ${pct} persen"><div class="bar-fill saved" style="width:${pct}%"></div></div>
      <p class="${left <= 0 ? 'pos' : ''}">${left <= 0 ? 'Tercapai! Selamat, keluarga Prasetyo.' : `Kurang ${fmt(left)} lagi.`}</p>
      <p class="note">${esc(g.note)}</p>
      <p><button class="btn small" data-goal-add="${g.id}">+ Rp 50.000</button> <button class="btn small ghost" data-goal-add100="${g.id}">+ Rp 100.000</button></p>
    </section>`;
  }).join('')}
  </div>
  <div class="card" style="margin-top:16px">
    <h3>Dari mana uang target berasal?</h3>
    <p>Sisa bulan Oktober Rp 612.000 masuk dana darurat. Sisa bulan September Rp 438.000 dibagi: Rp 300.000 ke DP motor, Rp 138.000 ke liburan Dieng. Aturannya ditulis di halaman pertama buku: <em>sisa bulan ini = tabungan bulan depan.</em></p>
    <p><a href="#/calculators">Hitung kapan target tercapai &rarr;</a></p>
  </div>
  </div>`;
}

export const ROUTES = {
  overview: viewOverview,
  budget: viewBudget,
  transactions: viewTransactions,
  bills: viewBills,
  calculators: viewCalculators,
  goals: viewGoals,
};

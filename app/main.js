/* ScribbleLedger — wiring: hash routing, month switching, animated tickers,
   the add-transaction form, bill toggles, goal contributions, and both
   calculators. No network anywhere; all state lives in this page. */

import { ROUTES, state, monthData, viewCalculators } from './views.js';
import { MONTHS, GOALS, monthTotals, spentByCategory, fmt } from './data.js';

const viewEl = document.getElementById('view');
const monthSelect = document.getElementById('month-select');
const monthNote = document.getElementById('month-note');

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function animateTickers() {
  document.querySelectorAll('[data-ticker]').forEach((el) => {
    const target = Number(el.dataset.ticker);
    if (!Number.isFinite(target) || reduceMotion) return;
    const start = performance.now();
    const dur = 700;
    const step = (now) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}

function route() {
  const name = (location.hash.replace(/^#\/?/, '') || 'overview').split('/')[0];
  const fn = ROUTES[name] || ROUTES.overview;
  const title = { overview: 'Ringkasan', budget: 'Amplop', transactions: 'Catatan Belanja', bills: 'Tagihan', calculators: 'Kalkulator', goals: 'Target' }[name] || 'Ringkasan';
  document.title = `ScribbleLedger — ${title} | Anggaran Keluarga Prasetyo`;
  viewEl.innerHTML = fn();
  document.querySelectorAll('.mainnav a').forEach((a) => {
    a.classList.toggle('active', a.dataset.route === (ROUTES[name] ? name : 'overview'));
  });
  if (name === 'calculators') updateCut();
  animateTickers();
  window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
}

function setMonth(key) {
  if (!MONTHS[key]) return;
  state.month = key;
  state.billPaid = {};
  monthSelect.value = key;
  monthNote.textContent = MONTHS[key].note;
  route();
}

monthSelect.addEventListener('change', () => setMonth(monthSelect.value));
window.addEventListener('hashchange', route);

viewEl.addEventListener('click', (ev) => {
  const filterBtn = ev.target.closest('[data-filter]');
  if (filterBtn) {
    state.filter = filterBtn.dataset.filter;
    route();
    return;
  }
  const delBtn = ev.target.closest('[data-del]');
  if (delBtn) {
    state.added = state.added.filter((t) => t.id !== delBtn.dataset.del);
    route();
    return;
  }
  const billBtn = ev.target.closest('[data-bill]');
  if (billBtn) {
    const id = billBtn.dataset.bill;
    const current = state.billPaid[id];
    const base = (MONTHS[state.month].bills || []).find((b) => b.id === id);
    const fallbackPaid = base ? base.paid : false;
    state.billPaid[id] = current !== undefined ? !current : !fallbackPaid;
    route();
    return;
  }
  const goalBtn = ev.target.closest('[data-goal-add]');
  if (goalBtn) {
    state.goalExtra[goalBtn.dataset.goalAdd] = (state.goalExtra[goalBtn.dataset.goalAdd] || 0) + 50000;
    route();
    return;
  }
  const goalBtn100 = ev.target.closest('[data-goal-add100]');
  if (goalBtn100) {
    state.goalExtra[goalBtn100.dataset.goalAdd100] = (state.goalExtra[goalBtn100.dataset.goalAdd100] || 0) + 100000;
    route();
  }
});

viewEl.addEventListener('submit', (ev) => {
  ev.preventDefault();
  const form = ev.target;
  if (form.id === 'add-form') {
    const data = new FormData(form);
    const amount = Math.round(Number(data.get('amount')));
    const desc = String(data.get('desc') || '').trim();
    const date = String(data.get('date') || '2026-11-26');
    if (!desc || !Number.isFinite(amount) || amount < 1000) return;
    state.added.push({
      id: 'u-' + Date.now().toString(36),
      month: state.month,
      date,
      desc,
      cat: String(data.get('cat')),
      amount,
      type: String(data.get('type')),
    });
    route();
    const msg = document.getElementById('add-msg');
    if (msg) msg.textContent = `Tersimpan: ${desc} — ${fmt(amount)}. Saldo dan amplop sudah diperbarui.`;
    return;
  }
  if (form.id === 'goal-form') {
    const data = new FormData(form);
    const goal = GOALS.find((g) => g.id === String(data.get('goal'))) || GOALS[0];
    const extra = state.goalExtra[goal.id] || 0;
    const saved = goal.saved + extra;
    const monthly = Math.round(Number(data.get('monthly')));
    const start = new Date(String(data.get('start')) + 'T00:00:00');
    const out = document.getElementById('goal-out');
    if (!out || !Number.isFinite(monthly) || monthly <= 0 || Number.isNaN(start.getTime())) return;
    const remain = Math.max(0, goal.target - saved);
    if (remain === 0) {
      out.innerHTML = `<span class="hand">Target “${goal.name}” sudah tercapai.</span> Selamat!`;
      return;
    }
    const months = Math.ceil(remain / monthly);
    const done = new Date(start.getFullYear(), start.getMonth() + months, start.getDate());
    const monthName = done.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });
    out.innerHTML = `Kurang <strong>${fmt(remain)}</strong> lagi. Dengan ${fmt(monthly)}/bulan, selesai dalam <strong>${months} bulan</strong> — sekitar <span class="hand">${monthName}</span> (${done.toISOString().slice(0, 10)}).`;
  }
});

viewEl.addEventListener('input', (ev) => {
  if (ev.target.id === 'cut-pct') updateCut();
  if (ev.target.closest('#cut-form')) updateCut();
});

function updateCut() {
  const envSel = document.getElementById('cut-env');
  const pctEl = document.getElementById('cut-pct');
  const outEl = document.getElementById('cut-out');
  const pctOut = document.getElementById('cut-pct-out');
  if (!envSel || !pctEl || !outEl) return;
  const pct = Number(pctEl.value);
  if (pctOut) pctOut.textContent = pct + '%';
  const m = monthData();
  const spent = spentByCategory(m);
  const env = m.envelopes.find((e) => e.id === envSel.value) || m.envelopes[0];
  const base = spent[env.id] || 0;
  const savedMonth = Math.round((base * pct) / 100);
  const savedYear = savedMonth * 12;
  const riceKg = (savedMonth / 12900).toFixed(1);
  const totals = monthTotals(m);
  outEl.innerHTML = base === 0
    ? `Amplop <strong>${env.name}</strong> belum terpakai bulan ini, jadi tidak ada yang bisa dipotong dari sini.`
    : `Potong <strong>${env.name} ${pct}%</strong> dari ${fmt(base)} yang sudah terpakai: hemat <strong>${fmt(savedMonth)}/bulan</strong>, <strong>${fmt(savedYear)}/tahun</strong> — setara <strong>${riceKg} kg beras</strong> tiap bulan. Sisa bulan ini naik dari ${fmt(totals.left)} menjadi ${fmt(totals.left + savedMonth)}.`;
}

monthNote.textContent = MONTHS[state.month].note;
route();

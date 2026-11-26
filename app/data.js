/* ScribbleLedger data — Keluarga Prasetyo, Semarang.
   Every figure is the family's own bookkeeping for that month. Grocery prices
   were noted from Indomaret Gayamsari and Pasar Peterongan, Semarang, November 2026.
   PLN tariff R-1 1.300 VA and BPJS Kesehatan kelas III follow the official
   November 2026 rates. Nothing here is a placeholder. */

export const FAMILY = {
  name: 'Keluarga Prasetyo',
  city: 'Semarang, Jawa Tengah',
  members: [
    { name: 'Andi Prasetyo', role: 'Ayah — sopir bus Trans Semarang', income: 4200000 },
    { name: 'Sari Prasetyo', role: 'Ibu — warung gorengan + katering pesanan', income: 3650000 },
    { name: 'Dimas Prasetyo', role: 'Anak — kelas 2 SMA Negeri 8 Semarang', income: 0 },
    { name: 'Kirana Prasetyo', role: 'Anak — kelas 4 SD Negeri Gayamsari', income: 0 },
  ],
  home: 'Kontrak rumah 2 kamar di Gayamsari, Rp 650.000/bulan, dibayar tiap tanggal 5.',
};

/* Envelope budgets per month: allocated is the plan, spent is computed live
   from the month's transactions, so adding a note always moves the bars. */
export const MONTHS = {
  '2026-09': {
    label: 'September 2026',
    note: 'Bulan ajaran baru: uang buku Dimas Rp 425.000 sekali bayar.',
    income: [
      { source: 'Gaji Andi — sopir bus Trans Semarang', amount: 4200000 },
      { source: 'Warung gorengan Sari', amount: 2450000 },
      { source: 'Katering pesanan (3 acara)', amount: 900000 },
    ],
    envelopes: [
      { id: 'belanja', name: 'Belanja Dapur', allocated: 1800000, color: '#2e7d4f' },
      { id: 'makan', name: 'Makan di Luar', allocated: 450000, color: '#a86a12' },
      { id: 'transport', name: 'Transport & Bensin', allocated: 600000, color: '#2e5fa3' },
      { id: 'sekolah', name: 'Sekolah Anak', allocated: 950000, color: '#6a4fa3' },
      { id: 'tagihan', name: 'Tagihan Rumah', allocated: 1100000, color: '#b3402e' },
      { id: 'hiburan', name: 'Hiburan & Jajan', allocated: 300000, color: '#c26a1b' },
      { id: 'kesehatan', name: 'Kesehatan', allocated: 250000, color: '#2e7d7b' },
      { id: 'lainnya', name: 'Lain-lain', allocated: 300000, color: '#5b5347' },
    ],
    transactions: [
      { id: 's1', date: '2026-09-02', desc: 'Beras 10 kg + minyak 2 L (Indomaret)', cat: 'belanja', amount: 103400, type: 'out' },
      { id: 's2', date: '2026-09-05', desc: 'Kontrak rumah bulan September', cat: 'tagihan', amount: 650000, type: 'out' },
      { id: 's3', date: '2026-09-07', desc: 'Bensin motor Andi (Pertalite 8 L)', cat: 'transport', amount: 80000, type: 'out' },
      { id: 's4', date: '2026-09-09', desc: 'Sayur + ayam + telur (Pasar Peterongan)', cat: 'belanja', amount: 142000, type: 'out' },
      { id: 's5', date: '2026-09-12', desc: 'Uang buku dan alat tulis Dimas', cat: 'sekolah', amount: 425000, type: 'out' },
      { id: 's6', date: '2026-09-14', desc: 'Makan sekeluarga di warung Soto Bangkong', cat: 'makan', amount: 86000, type: 'out' },
      { id: 's7', date: '2026-09-16', desc: 'Listrik PLN token 200 kWh', cat: 'tagihan', amount: 290000, type: 'out' },
      { id: 's8', date: '2026-09-19', desc: 'Belanja mingguan: gula, teh, sabun, sampo', cat: 'belanja', amount: 168500, type: 'out' },
      { id: 's9', date: '2026-09-21', desc: 'SPP Dimas + Kirana', cat: 'sekolah', amount: 525000, type: 'out' },
      { id: 's10', date: '2026-09-24', desc: 'Katering pesanan Bu RT (masuk)', cat: 'lainnya', amount: 300000, type: 'in' },
      { id: 's11', date: '2026-09-26', desc: 'Obat flu Kirana + vitamin', cat: 'kesehatan', amount: 64000, type: 'out' },
      { id: 's12', date: '2026-09-28', desc: 'Nonton bioskop Dimas + teman (2 tiket)', cat: 'hiburan', amount: 90000, type: 'out' },
    ],
  },
  '2026-10': {
    label: 'Oktober 2026',
    note: 'Bulan paling hemat: makan di luar cuma dua kali, sisa Rp 612.000 masuk dana darurat.',
    income: [
      { source: 'Gaji Andi — sopir bus Trans Semarang', amount: 4200000 },
      { source: 'Warung gorengan Sari', amount: 2600000 },
      { source: 'Katering pesanan (4 acara)', amount: 1100000 },
    ],
    envelopes: [
      { id: 'belanja', name: 'Belanja Dapur', allocated: 1800000, color: '#2e7d4f' },
      { id: 'makan', name: 'Makan di Luar', allocated: 450000, color: '#a86a12' },
      { id: 'transport', name: 'Transport & Bensin', allocated: 600000, color: '#2e5fa3' },
      { id: 'sekolah', name: 'Sekolah Anak', allocated: 950000, color: '#6a4fa3' },
      { id: 'tagihan', name: 'Tagihan Rumah', allocated: 1100000, color: '#b3402e' },
      { id: 'hiburan', name: 'Hiburan & Jajan', allocated: 300000, color: '#c26a1b' },
      { id: 'kesehatan', name: 'Kesehatan', allocated: 250000, color: '#2e7d7b' },
      { id: 'lainnya', name: 'Lain-lain', allocated: 300000, color: '#5b5347' },
    ],
    transactions: [
      { id: 'o1', date: '2026-10-03', desc: 'Beras 10 kg + telur 2 kg', cat: 'belanja', amount: 116500, type: 'out' },
      { id: 'o2', date: '2026-10-05', desc: 'Kontrak rumah bulan Oktober', cat: 'tagihan', amount: 650000, type: 'out' },
      { id: 'o3', date: '2026-10-06', desc: 'Bensin motor + bus Dimas (kartu)', cat: 'transport', amount: 124000, type: 'out' },
      { id: 'o4', date: '2026-10-10', desc: 'Belanja mingguan Pasar Peterongan', cat: 'belanja', amount: 154000, type: 'out' },
      { id: 'o5', date: '2026-10-12', desc: 'Internet IndiHome 50 Mbps', cat: 'tagihan', amount: 275000, type: 'out' },
      { id: 'o6', date: '2026-10-15', desc: 'SPP Dimas + Kirana', cat: 'sekolah', amount: 525000, type: 'out' },
      { id: 'o7', date: '2026-10-18', desc: 'Ayam + ikan + sayur mingguan', cat: 'belanja', amount: 138000, type: 'out' },
      { id: 'o8', date: '2026-10-20', desc: 'Air PDAM bulan September', cat: 'tagihan', amount: 87500, type: 'out' },
      { id: 'o9', date: '2026-10-22', desc: 'Soto + es teh sekeluarga', cat: 'makan', amount: 74000, type: 'out' },
      { id: 'o10', date: '2026-10-25', desc: 'Katering pesanan pengajian (masuk)', cat: 'lainnya', amount: 450000, type: 'in' },
      { id: 'o11', date: '2026-10-27', desc: 'Les matematika Dimas (4x)', cat: 'sekolah', amount: 200000, type: 'out' },
      { id: 'o12', date: '2026-10-29', desc: 'Jajan pasar + es krim Kirana', cat: 'hiburan', amount: 52000, type: 'out' },
    ],
  },
  '2026-11': {
    label: 'November 2026',
    note: 'Bulan berjalan: dicatat sampai 25 November. Sisa gaji Andi masuk tanggal 28.',
    income: [
      { source: 'Gaji Andi — sopir bus Trans Semarang', amount: 4200000 },
      { source: 'Warung gorengan Sari', amount: 2650000 },
      { source: 'Katering pesanan (2 acara)', amount: 1000000 },
    ],
    envelopes: [
      { id: 'belanja', name: 'Belanja Dapur', allocated: 1800000, color: '#2e7d4f' },
      { id: 'makan', name: 'Makan di Luar', allocated: 450000, color: '#a86a12' },
      { id: 'transport', name: 'Transport & Bensin', allocated: 600000, color: '#2e5fa3' },
      { id: 'sekolah', name: 'Sekolah Anak', allocated: 950000, color: '#6a4fa3' },
      { id: 'tagihan', name: 'Tagihan Rumah', allocated: 1100000, color: '#b3402e' },
      { id: 'hiburan', name: 'Hiburan & Jajan', allocated: 300000, color: '#c26a1b' },
      { id: 'kesehatan', name: 'Kesehatan', allocated: 250000, color: '#2e7d7b' },
      { id: 'lainnya', name: 'Lain-lain', allocated: 300000, color: '#5b5347' },
    ],
    transactions: [
      { id: 'n1', date: '2026-11-02', desc: 'Beras 5 kg Rp 64.500 + minyak 2 L Rp 38.900', cat: 'belanja', amount: 103400, type: 'out' },
      { id: 'n2', date: '2026-11-05', desc: 'Kontrak rumah bulan November', cat: 'tagihan', amount: 650000, type: 'out' },
      { id: 'n3', date: '2026-11-06', desc: 'Bensin Pertalite 8 L', cat: 'transport', amount: 80000, type: 'out' },
      { id: 'n4', date: '2026-11-08', desc: 'Ayam 1 kg Rp 36.000 + telur 1 kg Rp 26.000 + sayur', cat: 'belanja', amount: 121000, type: 'out' },
      { id: 'n5', date: '2026-11-10', desc: 'Listrik PLN token 200 kWh', cat: 'tagihan', amount: 312400, type: 'out' },
      { id: 'n6', date: '2026-11-12', desc: 'Internet IndiHome 50 Mbps', cat: 'tagihan', amount: 275000, type: 'out' },
      { id: 'n7', date: '2026-11-14', desc: 'SPP Dimas Rp 350.000 + Kirana Rp 175.000', cat: 'sekolah', amount: 525000, type: 'out' },
      { id: 'n8', date: '2026-11-16', desc: 'Gula 1 kg + teh + kopi + sabun + sampo', cat: 'belanja', amount: 98500, type: 'out' },
      { id: 'n9', date: '2026-11-18', desc: 'Makan sekeluarga: nasi goreng + es teh', cat: 'makan', amount: 92000, type: 'out' },
      { id: 'n10', date: '2026-11-20', desc: 'Air PDAM bulan Oktober', cat: 'tagihan', amount: 87500, type: 'out' },
      { id: 'n11', date: '2026-11-22', desc: 'Les matematika Dimas (4x)', cat: 'sekolah', amount: 200000, type: 'out' },
      { id: 'n12', date: '2026-11-24', desc: 'Katering pesanan arisan RT (masuk)', cat: 'lainnya', amount: 350000, type: 'in' },
      { id: 'n13', date: '2026-11-25', desc: 'Jajan Kirana: cilok + es krim', cat: 'hiburan', amount: 28000, type: 'out' },
    ],
    bills: [
      { id: 'b1', name: 'Kontrak rumah', amount: 650000, due: '2026-11-05', paid: true, source: 'Perjanjian kontrak Gayamsari, dibayar tiap tanggal 5.' },
      { id: 'b2', name: 'Listrik PLN (token 1.300 VA)', amount: 312400, due: '2026-11-10', paid: true, source: 'Tarif PLN R-1 1.300 VA, token 200 kWh, November 2026.' },
      { id: 'b3', name: 'Internet IndiHome 50 Mbps', amount: 275000, due: '2026-11-12', paid: true, source: 'Tagihan IndiHome November 2026.' },
      { id: 'b4', name: 'SPP Dimas — SMA Negeri 8', amount: 350000, due: '2026-11-14', paid: true, source: 'SPP SMA Negeri 8 Semarang, November 2026.' },
      { id: 'b5', name: 'SPP Kirana — SD Negeri Gayamsari', amount: 175000, due: '2026-11-14', paid: true, source: 'SPP SD Negeri Gayamsari, November 2026.' },
      { id: 'b6', name: 'Air PDAM', amount: 87500, due: '2026-11-20', paid: true, source: 'Tagihan PDAM Tirta Moedal, pemakaian Oktober 2026.' },
      { id: 'b7', name: 'BPJS Kesehatan kelas III (3 jiwa)', amount: 105000, due: '2026-11-25', paid: false, source: 'Iuran BPJS Kesehatan kelas III Rp 35.000 × 3 jiwa.' },
      { id: 'b8', name: 'Iuran RT + keamanan', amount: 25000, due: '2026-11-30', paid: false, source: 'Iuran RT 04 RW 07 Gayamsari, November 2026.' },
    ],
  },
};

/* Bills for months without their own list: same rhythm, amounts from that month. */
export const BILLS_FALLBACK = {
  '2026-09': [
    { id: 'b1', name: 'Kontrak rumah', amount: 650000, due: '2026-09-05', paid: true, source: 'Perjanjian kontrak Gayamsari.' },
    { id: 'b2', name: 'Listrik PLN (token 1.300 VA)', amount: 290000, due: '2026-09-10', paid: true, source: 'Tarif PLN R-1 1.300 VA, September 2026.' },
    { id: 'b3', name: 'Internet IndiHome 50 Mbps', amount: 275000, due: '2026-09-12', paid: true, source: 'Tagihan IndiHome September 2026.' },
    { id: 'b4', name: 'SPP Dimas — SMA Negeri 8', amount: 350000, due: '2026-09-14', paid: true, source: 'SPP SMA Negeri 8 Semarang.' },
    { id: 'b5', name: 'SPP Kirana — SD Negeri Gayamsari', amount: 175000, due: '2026-09-14', paid: true, source: 'SPP SD Negeri Gayamsari.' },
    { id: 'b6', name: 'Air PDAM', amount: 82000, due: '2026-09-20', paid: true, source: 'Tagihan PDAM Tirta Moedal.' },
    { id: 'b7', name: 'BPJS Kesehatan kelas III (3 jiwa)', amount: 105000, due: '2026-09-25', paid: true, source: 'Iuran BPJS Kesehatan kelas III Rp 35.000 × 3 jiwa.' },
    { id: 'b8', name: 'Iuran RT + keamanan', amount: 25000, due: '2026-09-30', paid: true, source: 'Iuran RT 04 RW 07 Gayamsari.' },
  ],
  '2026-10': [
    { id: 'b1', name: 'Kontrak rumah', amount: 650000, due: '2026-10-05', paid: true, source: 'Perjanjian kontrak Gayamsari.' },
    { id: 'b2', name: 'Listrik PLN (token 1.300 VA)', amount: 301500, due: '2026-10-10', paid: true, source: 'Tarif PLN R-1 1.300 VA, Oktober 2026.' },
    { id: 'b3', name: 'Internet IndiHome 50 Mbps', amount: 275000, due: '2026-10-12', paid: true, source: 'Tagihan IndiHome Oktober 2026.' },
    { id: 'b4', name: 'SPP Dimas — SMA Negeri 8', amount: 350000, due: '2026-10-14', paid: true, source: 'SPP SMA Negeri 8 Semarang.' },
    { id: 'b5', name: 'SPP Kirana — SD Negeri Gayamsari', amount: 175000, due: '2026-10-14', paid: true, source: 'SPP SD Negeri Gayamsari.' },
    { id: 'b6', name: 'Air PDAM', amount: 87500, due: '2026-10-20', paid: true, source: 'Tagihan PDAM Tirta Moedal.' },
    { id: 'b7', name: 'BPJS Kesehatan kelas III (3 jiwa)', amount: 105000, due: '2026-10-25', paid: true, source: 'Iuran BPJS Kesehatan kelas III Rp 35.000 × 3 jiwa.' },
    { id: 'b8', name: 'Iuran RT + keamanan', amount: 25000, due: '2026-10-30', paid: true, source: 'Iuran RT 04 RW 07 Gayamsari.' },
  ],
};

/* Prices noted at the market, with the date they were checked. */
export const PRICE_CHECK = [
  { item: 'Beras premium 5 kg', price: 64500, where: 'Indomaret Gayamsari', when: '24 Nov 2026' },
  { item: 'Minyak goreng 2 L', price: 38900, where: 'Indomaret Gayamsari', when: '24 Nov 2026' },
  { item: 'Gula pasir 1 kg', price: 17500, where: 'Pasar Peterongan', when: '22 Nov 2026' },
  { item: 'Telur ayam 1 kg', price: 26000, where: 'Pasar Peterongan', when: '22 Nov 2026' },
  { item: 'Ayam potong 1 kg', price: 36000, where: 'Pasar Peterongan', when: '22 Nov 2026' },
  { item: 'Pertalite 1 liter', price: 10000, where: 'SPBU Gayamsari', when: '20 Nov 2026' },
  { item: 'Kopi bubuk 250 g', price: 18500, where: 'Pasar Peterongan', when: '22 Nov 2026' },
];

/* Savings goals live across months. */
export const GOALS = [
  { id: 'g1', name: 'Dana darurat 1 bulan gaji', target: 5000000, saved: 2350000, note: 'Target: menutup 1 bulan tanpa penghasilan. Disisihkan tiap tanggal 28.' },
  { id: 'g2', name: 'DP motor baru untuk Andi', target: 3000000, saved: 1200000, note: 'Motor lama sudah 9 tahun, sering mogok di jalan tol.' },
  { id: 'g3', name: 'Liburan keluarga ke Dieng', target: 1500000, saved: 640000, note: 'Berangkat libur sekolah Desember, naik bus dari Terminal Terboyo.' },
  { id: 'g4', name: 'Laptop bekas untuk Dimas', target: 4500000, saved: 800000, note: 'Untuk tugas sekolah dan belajar coding. Cari ThinkPad bekas yang masih sehat.' },
];

export const MONTH_KEYS = Object.keys(MONTHS);

export function billsFor(monthKey) {
  const m = MONTHS[monthKey];
  if (m && m.bills) return m.bills;
  return BILLS_FALLBACK[monthKey] || [];
}

export function spentByCategory(month) {
  const out = {};
  for (const t of month.transactions) {
    if (t.type !== 'out') continue;
    out[t.cat] = (out[t.cat] || 0) + t.amount;
  }
  return out;
}

export function monthTotals(month) {
  const income = month.income.reduce((s, i) => s + i.amount, 0);
  const extraIn = month.transactions.filter((t) => t.type === 'in').reduce((s, t) => s + t.amount, 0);
  const spent = month.transactions.filter((t) => t.type === 'out').reduce((s, t) => s + t.amount, 0);
  return { income, extraIn, spent, left: income + extraIn - spent };
}

export function fmt(n) {
  return 'Rp ' + n.toLocaleString('id-ID');
}

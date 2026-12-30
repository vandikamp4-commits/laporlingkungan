// Read-only sample data for the standalone Vercel portal.
const categories = ['Penerangan', 'Jalan & Trotoar', 'Drainase & Kebersihan', 'Gedung & Fasilitas Umum'];
const samples = [
  { category: 0, status: 'selesai', verify: 24, repair: 1200, rating: 5, month: 0 },
  { category: 1, status: 'selesai', verify: 45, repair: 3200, rating: 4, month: 1 },
  { category: 2, status: 'dikerjakan', verify: 35, month: 0 },
  { category: 1, status: 'diterima', verify: 60, month: 2 },
  { category: 3, status: 'menunggu', month: 0 },
  { category: 0, status: 'selesai', verify: 30, repair: 1800, rating: 5, month: 3 },
];
function median(values) {
  const sorted = values.filter(Number.isFinite).sort((a, b) => a - b);
  if (!sorted.length) return null;
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : Math.round((sorted[mid - 1] + sorted[mid]) / 2);
}
export function demoTransparency() {
  const done = samples.filter(row => row.status === 'selesai');
  const monthly = Array.from({ length: 6 }, (_, index) => {
    const offset = 5 - index;
    const date = new Date();
    date.setDate(1);
    date.setMonth(date.getMonth() - offset);
    const rows = samples.filter(row => row.month === offset);
    return { month: date.toISOString().slice(0, 7), total: rows.length, selesai: rows.filter(row => row.status === 'selesai').length };
  });
  return {
    demo: true,
    stats: { total: samples.length, selesai: done.length, proses: samples.filter(row => ['diterima', 'dikerjakan'].includes(row.status)).length },
    kepatuhan: 100,
    sla: { selesaiTepat: done.length, selesaiTerlambat: 0, aktifTerlambat: 0 },
    median: { verifikasiMenit: median(samples.map(row => row.verify)), perbaikanMenit: median(samples.map(row => row.repair)) },
    rating: { count: done.length, average: Math.round(done.reduce((sum, row) => sum + row.rating, 0) / done.length * 10) / 10 },
    monthly,
    byCategory: categories.map((category, index) => ({
      category,
      total: samples.filter(row => row.category === index).length,
      selesai: done.filter(row => row.category === index).length,
    })),
    terlambat: [],
  };
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);

  const bulanIndonesia = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];

  const hari = date.getDate();
  const bulan = bulanIndonesia[date.getMonth()];
  const tahun = date.getFullYear();

  return `${hari} ${bulan} ${tahun}`;
}

export const formatTimeRange = (start: string, end: string) => {
  if (!start || !end) return "-";

  const s = start.slice(0, 5); // 09:00
  const e = end.slice(0, 5);   // 11:00

  return `${s} s/d ${e}`;
};


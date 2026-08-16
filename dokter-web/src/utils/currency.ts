export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatCompactRupiah(amount: number): string {
  if (amount >= 1000000) {
    const val = (amount / 1000000).toFixed(1).replace('.0', '');
    return `Rp ${val} Juta`;
  }
  if (amount >= 1000) {
    const val = (amount / 1000).toFixed(0);
    return `Rp ${val} Rb`;
  }
  return `Rp ${amount}`;
}

const rupiah = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  // The Rupiah officially has two decimal places, but prices are whole Rupiah.
  maximumFractionDigits: 0,
});

/**
 * Formats a whole-Rupiah amount the way Indonesians write it, e.g.
 * `Rp 13.650.000` (with a non-breaking space after "Rp").
 */
export function formatRupiah(amount: number): string {
  return rupiah.format(amount);
}

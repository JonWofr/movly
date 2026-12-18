/**
 * Formats a whole-Rupiah amount the way Indonesians write it, e.g.
 * `Rp 13.650.000`. Doesn't rely on `Intl`, which isn't available on every
 * mobile JavaScript engine.
 */
export function formatRupiah(amount: number): string {
  const digits = String(Math.round(Math.abs(amount)));
  const grouped = digits.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `${amount < 0 ? '-' : ''}Rp ${grouped}`;
}

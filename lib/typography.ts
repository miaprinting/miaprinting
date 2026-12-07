/**
 * Pemenggalan baris untuk judul: spasi setelah kata depan "di" dibuat tidak
 * bisa dipenggal, supaya "di Tangerang" atau "di tiang" tetap satu baris.
 *
 * @example keepTogether("Jasa X di Tangerang") // "Jasa X di Tangerang"
 */
export function keepTogether(text: string): string {
  return text.replaceAll(" di ", " di\u00a0")
}

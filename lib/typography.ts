/**
 * Pemenggalan baris untuk judul: spasi setelah kata depan "di" dan sebelum
 * "K3" dibuat tidak bisa dipenggal, supaya "di Tangerang" atau "Rambu K3"
 * tetap satu baris.
 *
 * @example keepTogether("Jasa X di Tangerang") // "Jasa X di Tangerang"
 */
export function keepTogether(text: string): string {
  return text.replaceAll(" di ", " di\u00a0").replaceAll(" K3", "\u00a0K3")
}

/**
 * Huruf pertama dikecilkan, untuk teks yang dipakai di tengah kalimat. Sisanya
 * dibiarkan, jadi singkatan dan nama tetap utuh.
 *
 * @example lowerFirst("Rambu K3") // "rambu K3"
 */
export function lowerFirst(text: string): string {
  return text.charAt(0).toLowerCase() + text.slice(1)
}

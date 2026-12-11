/**
 * Pemenggalan baris untuk judul: spasi setelah kata depan "di" (dan "in" di
 * judul Inggris) serta sebelum "K3" dibuat tidak bisa dipenggal, supaya
 * "di Tangerang", "in Tangerang", atau "Rambu K3" tetap satu baris.
 *
 * @example keepTogether("Jasa X di Tangerang") // "Jasa X di Tangerang"
 */
export function keepTogether(text: string): string {
  return text
    .replaceAll(" di ", " di ")
    .replaceAll(" in ", " in ")
    .replaceAll(" K3", " K3")
}

/**
 * Huruf pertama dikecilkan, untuk teks yang dipakai di tengah kalimat. Sisanya
 * dibiarkan. Singkatan di awal teks ("K3 signs", "PT Maju") dan kata "I"
 * bahasa Inggris ("I'll apply it") juga dibiarkan.
 *
 * @example lowerFirst("Rambu K3") // "rambu K3"
 * @example lowerFirst("K3 signs") // "K3 signs"
 */
export function lowerFirst(text: string): string {
  if (/^(\p{Lu}[\p{Lu}\p{N}]|I\b)/u.test(text)) return text
  return text.charAt(0).toLowerCase() + text.slice(1)
}

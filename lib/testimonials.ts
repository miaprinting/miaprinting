/**
 * Testimoni pelanggan untuk bagian "Kata pelanggan" di Beranda.
 *
 * TODO: isi dengan testimoni asli yang sudah diizinkan pelanggannya
 * (kalimat sesuai aslinya, nama, dan usaha/jabatan). Selama daftar ini
 * kosong DAN rating Google (`googleRating` di `lib/contact.ts`) belum
 * diisi, bagian tersebut tidak ditampilkan.
 */
export type Testimonial = {
  /** Kutipan, tanpa tanda kutip. */
  quote: string
  /** Nama pelanggan (boleh nama depan saja). */
  name: string
  /** Peran atau usaha, mis. "Pemilik kedai kopi, Pasar Kemis". */
  role: string
  /** Produk yang dipesan, mis. "Spanduk". */
  product?: string
}

export const TESTIMONIALS: Testimonial[] = []

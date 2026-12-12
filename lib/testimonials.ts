/**
 * Testimoni pelanggan untuk bagian "Kata pelanggan" di Beranda.
 *
 * TODO: isi dengan testimoni asli yang sudah diizinkan pelanggannya
 * (kalimat sesuai aslinya, nama, dan usaha/jabatan). Selama daftar ini
 * kosong DAN rating Google (`googleRating` di `lib/contact.ts`) belum
 * diisi, bagian tersebut tidak ditampilkan.
 */
import type { Locale, Localized } from "@/lib/i18n"

export type Testimonial = {
  /**
   * Kutipan, tanpa tanda kutip, persis seperti kata pelanggannya. Tidak
   * diterjemahkan: di halaman bahasa lain kutipan tampil dalam bahasa aslinya.
   */
  quote: string
  /** Bahasa kutipannya. Bawaannya "id". */
  quoteLang?: Locale
  /** Nama pelanggan (boleh nama depan saja). */
  name: string
  /**
   * Peran atau usaha, mis.
   * `{ id: "Pemilik kedai kopi, Pasar Kemis", en: "Coffee shop owner, Pasar Kemis" }`.
   */
  role: Localized
  /** Produk yang dipesan, mis. `{ id: "Spanduk", en: "Banners" }`. */
  product?: Localized
}

export const TESTIMONIALS: Testimonial[] = []

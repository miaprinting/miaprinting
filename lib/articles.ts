/**
 * Daftar artikel situs dan fungsi bantunya.
 *
 * Setiap artikel ditulis di satu file `content/artikel/<slug>.tsx` yang
 * mengekspor objek `article` (data + isi). File ini hanya mengumpulkannya,
 * sehingga halaman `/artikel`, `/artikel/[slug]`, sitemap, dan data
 * terstruktur selalu membaca daftar yang sama.
 *
 * Menambah artikel baru:
 *   1. Baca `content/artikel/PANDUAN.md`: nada tulisan, kerangka, fakta yang
 *      boleh ditulis, dan daftar periksanya.
 *   2. Taruh fotonya di `public/artikel/<slug>/` (lebar 1200–1600px, WebP),
 *      ditambah `og.jpg` 1200×630 untuk pratinjau saat link dibagikan.
 *   3. Salin file artikel yang sudah ada di `content/artikel/` menjadi
 *      `<slug>.tsx`, lalu ganti data dan isinya.
 *   4. Daftarkan di `ARTICLES` di bawah.
 */
import type { ComponentType } from "react"
import type { StaticImageData } from "next/image"

import type { ServiceLineId } from "@/lib/service-lines"
import { article as jasaHurufTimbul } from "@/content/artikel/jasa-huruf-timbul-led-tangerang"
import { article as jasaPapanNamaToko } from "@/content/artikel/jasa-papan-nama-toko-tangerang"

/** Satu entri daftar isi artikel: `id` heading `<h2>` dan judulnya. */
export type TocItem = { id: string; title: string }

/** Satu artikel. */
export type Article = {
  /** Bagian akhir alamat: `/artikel/<slug>`. Huruf kecil, kata dipisah "-". */
  slug: string
  /** Judul lengkap, tampil sebagai `<h1>` di halaman artikel. */
  title: string
  /**
   * Judul pendek untuk tab browser & hasil Google (maks. ±48 karakter;
   * " | Mia Printing" ditambahkan otomatis). Taruh kata kunci utama di depan.
   */
  seoTitle: string
  /** Ringkasan untuk hasil pencarian Google (±150 karakter). */
  description: string
  /** Paragraf pembuka di bawah judul, juga dipakai di kartu daftar artikel. */
  excerpt: string
  /** Jenis artikel, tampil sebagai label. */
  category: "Layanan" | "Studi Kasus" | "Tips"
  /** Lini layanan yang dibahas; menentukan link "Lihat produk" di akhir artikel. */
  line: ServiceLineId
  /** Tanggal terbit, format "YYYY-MM-DD". */
  publishedAt: string
  /** Tanggal terakhir isinya diubah (bila pernah), format "YYYY-MM-DD". */
  updatedAt?: string
  /** Perkiraan waktu baca dalam menit (±200 kata per menit). */
  readingMinutes: number
  /**
   * Foto utama di atas artikel dan di kartu daftar artikel. `caption`
   * (opsional) tampil di bawah foto pada halaman artikel.
   */
  cover: { image: StaticImageData; alt: string; caption?: string }
  /** Alamat gambar pratinjau 1200×630 di `public/`, mis. `/artikel/<slug>/og.jpg`. */
  ogImage: string
  /**
   * Class warna cahaya dekoratif di balik foto utama, disesuaikan dengan
   * warna dominan fotonya. Tulis class lengkap (mis. `"bg-green-500/20"`)
   * agar terbaca oleh Tailwind.
   */
  glow?: string
  /**
   * Kotak ajakan di akhir artikel: judul, satu-dua kalimat, dan pesan
   * WhatsApp yang otomatis terisi saat tombolnya ditekan. `button` (teks
   * tombol, bawaan "Chat WhatsApp") juga dipakai kartu WhatsApp di samping
   * daftar isi; `note` adalah kalimat kecil penenang di bawah tombol, mis.
   * "Bertanya dulu tidak mengikat."
   */
  cta: {
    title: string
    text: string
    whatsappMessage: string
    button?: string
    note?: string
  }
  /** Daftar isi: harus sama dengan `id` & judul setiap `<H2>` di isi artikel. */
  toc: TocItem[]
  /** Isi artikel. */
  Body: ComponentType
}

/**
 * Semua artikel, terbaru lebih dulu. Artikel yang tanggal terbitnya sama
 * mengikuti urutan di sini, jadi taruh artikel baru paling depan.
 */
export const ARTICLES: Article[] = [jasaPapanNamaToko, jasaHurufTimbul].sort(
  (a, b) => b.publishedAt.localeCompare(a.publishedAt)
)

/** Artikel dengan `slug` tertentu, atau `undefined` bila tidak ada. */
export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((article) => article.slug === slug)
}

/** Alamat halaman artikel, mis. `/artikel/huruf-timbul-...`. */
export function articlePath(slug: string): string {
  return `/artikel/${slug}`
}

/** Format tanggal Indonesia, mis. "6 Desember 2026". */
const dateFormat = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "long",
  // Tanggal disimpan tanpa jam; UTC mencegah tanggal bergeser sehari.
  timeZone: "UTC",
})

/**
 * Tanggal artikel dalam format waktu ISO 8601 untuk metadata & schema.org.
 * Tanggal disimpan tanpa jam, jadi dianggap awal hari waktu Indonesia Barat.
 *
 * @example toDateTime("2026-12-06") // "2026-12-06T00:00:00+07:00"
 */
export function toDateTime(date: string): string {
  return `${date}T00:00:00+07:00`
}

/**
 * Tanggal artikel untuk ditampilkan.
 *
 * @param date - Tanggal "YYYY-MM-DD".
 * @example formatArticleDate("2026-12-06") // "6 Desember 2026"
 */
export function formatArticleDate(date: string): string {
  return dateFormat.format(new Date(`${date}T00:00:00Z`))
}

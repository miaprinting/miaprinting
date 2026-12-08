/**
 * Daftar artikel situs dan fungsi bantunya.
 *
 * Setiap artikel ditulis di satu file `content/artikel/<slug>.tsx` yang
 * mengekspor objek `article` (data + isi). File ini hanya mengumpulkannya,
 * sehingga halaman `/artikel`, `/artikel/[slug]`, sitemap, dan data
 * terstruktur selalu membaca daftar yang sama.
 *
 * Menambah artikel baru:
 *   1. Baca `content/artikel/PANDUAN.md`, lalu kumpulkan faktanya dari
 *      pemilik sebelum menulis.
 *   2. Taruh fotonya di `public/artikel/<slug>/` (WebP): foto utuh, potongan
 *      untuk kepala artikel dan isinya, `cover` 1600×900, dan `og.jpg`
 *      1200×630 untuk pratinjau saat link dibagikan.
 *   3. Salin `content/artikel/jasa-papan-nama-toko-tangerang.tsx` menjadi
 *      `<slug>.tsx`, lalu ganti data dan isinya.
 *   4. Daftarkan di `ARTICLES` di bawah.
 */
import type { ComponentType } from "react"
import type { StaticImageData } from "next/image"

import type { PhotoPoint } from "@/components/artikel/annotated-photo"
import { CONTACT } from "@/lib/contact"
import type { Order } from "@/lib/order"
import type { ServiceLineId } from "@/lib/service-lines"
import type { LightId, WallId } from "@/lib/sign"
import { SITE_URL } from "@/lib/site"
import { keepTogether, lowerFirst } from "@/lib/typography"
import { article as jasaCuttingSticker } from "@/content/artikel/jasa-cutting-sticker-tangerang"
import { article as jasaHurufTimbul } from "@/content/artikel/jasa-huruf-timbul-led-tangerang"
import { article as jasaPapanNamaToko } from "@/content/artikel/jasa-papan-nama-toko-tangerang"

/** Satu entri daftar isi artikel: `id` heading `<h2>` dan judulnya. */
export type TocItem = { id: string; title: string }

/** Satu jawaban singkat di kepala artikel. */
export type Answer = {
  /** Pertanyaannya, seperti yang masuk lewat WhatsApp: "Berapa lama?" */
  question: string
  /** Jawabannya dalam beberapa kata: "2 sampai 4 minggu". */
  answer: string
  /** Satu kalimat pelengkap. */
  detail: string
}

/** Satu artikel. */
export type Article = {
  /** Bagian akhir alamat: `/artikel/<slug>`. Huruf kecil, kata dipisah "-". */
  slug: string
  /**
   * Judul lengkap, tampil sebagai huruf timbul di kepala artikel. Bagian
   * setelah koma atau titik dua pertama dipasang lebih kecil di bawahnya.
   */
  title: string
  /** Nama singkat layanannya, untuk pesan ringkasan. Contoh: "Papan nama toko". */
  name: string
  /**
   * Judul pendek untuk tab browser & hasil Google (maks. ±48 karakter;
   * " | Mia Printing" ditambahkan otomatis). Taruh kata kunci utama di depan.
   */
  seoTitle: string
  /** Ringkasan untuk hasil pencarian Google (±150 karakter). */
  description: string
  /** Paragraf pembuka, tepat di bawah kepala artikel. */
  intro: string
  /** Jenis artikel, untuk data terstruktur. */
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
   * Dinding dan warna nyala judulnya, dipilih senada dengan foto proyeknya.
   * Cahaya di latar halaman mengikuti warna nyala ini.
   */
  sign: { wall: WallId; light: LightId }
  /** Tiga jawaban untuk yang paling sering ditanyakan, tampil di layar pertama. */
  answers: [Answer, Answer, Answer]
  /**
   * Foto berpenanda di kepala artikel. `image` potongan yang menonjolkan
   * pekerjaannya (nama klien jangan terpotong), `full` foto utuhnya, dan
   * `subject` nama proyek di foto itu.
   */
  hero: {
    image: StaticImageData
    full: StaticImageData
    alt: string
    subject: string
    points: PhotoPoint[]
  }
  /** Foto 16:9 untuk kartu artikel dan data terstruktur. */
  cover: { image: StaticImageData; alt: string }
  /** Alamat gambar pratinjau 1200×630 di `public/`, mis. `/artikel/<slug>/og.jpg`. */
  ogImage: string
  /**
   * Fakta layanannya. Tampil di kepala artikel, di kartu daftar artikel, dan
   * di pesan ringkasan yang bisa diteruskan pembaca (`articleSummary()`).
   */
  service: {
    price: string
    duration: string
    /** Lamanya dihitung sejak atau sampai kapan, mis. "sampai terpasang". */
    durationNote: string
    material: string
    /** Satu fakta lain yang penting untuk layanan ini, mis. garansinya. */
    extra: { label: string; value: string }
    /** Nama proyek contoh di artikel ini. */
    examples: string
  }
  /** Isian pesan WhatsApp artikel ini, lihat `lib/order.ts`. */
  order: Order
  /**
   * Ajakan di akhir artikel: judul, satu-dua kalimat, dan `visit` untuk yang
   * mau datang ke toko. `note` adalah kalimat kecil di bawah tombol.
   */
  cta: {
    title: string
    text: string
    visit: string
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
export const ARTICLES: Article[] = [
  jasaCuttingSticker,
  jasaPapanNamaToko,
  jasaHurufTimbul,
].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))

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

/**
 * Judul artikel dibagi dua untuk papan namanya: bagian utama sampai koma atau
 * titik dua pertama, lalu sisanya.
 *
 * @example splitTitle("Jasa X di Tangerang, dari A sampai B")
 * // ["Jasa X di Tangerang,", "dari A sampai B"]
 */
export function splitTitle(title: string): [string, string] {
  const text = keepTogether(title)
  const end = text.search(/[,:]\s/) + 1
  return end === 0 ? [text, ""] : [text.slice(0, end), text.slice(end + 1)]
}

/**
 * Ringkasan artikel untuk diteruskan lewat WhatsApp, mis. ke atasan atau
 * rekan usaha yang ikut memutuskan.
 */
export function articleSummary({ name, service, slug }: Article): string {
  const { price, duration, durationNote, material, extra, examples } = service
  const shop = CONTACT.area ? `${CONTACT.name} (${CONTACT.area})` : CONTACT.name

  return [
    `${name}, dari ${shop}`,
    "",
    `Harga: ${price}`,
    `Lama: biasanya ${duration}, ${durationNote}`,
    `Bahan: ${lowerFirst(material)}`,
    `${extra.label}: ${lowerFirst(extra.value)}`,
    `Contoh: ${examples}`,
    "",
    `Foto dan penjelasannya: ${SITE_URL}${articlePath(slug)}`,
  ].join("\n")
}

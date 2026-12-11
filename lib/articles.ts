/**
 * Daftar artikel situs dan fungsi bantunya.
 *
 * Setiap artikel ditulis di satu file `content/artikel/<slug>.tsx` yang
 * mengekspor objek `article` (data + isi), dan terjemahan Inggrisnya di
 * `content/artikel/en/<slug-inggris>.tsx`. File ini hanya mengumpulkannya,
 * sehingga halaman daftar artikel, halaman artikel, sitemap, dan data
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
 *   4. Daftarkan di `ARTICLE_SETS` di bawah.
 *   5. Terjemahan Inggrisnya boleh menyusul: salin
 *      `content/artikel/en/shop-signs-tangerang.tsx`, ikuti bagian "Versi
 *      bahasa Inggris" di PANDUAN.md, lalu isi `en` di `ARTICLE_SETS`.
 *      Selama `en` kosong, artikelnya hanya tampil di situs Indonesia.
 */
import type { ComponentType } from "react"
import type { StaticImageData } from "next/image"

import type { PhotoPoint } from "@/components/artikel/annotated-photo"
import { CONTACT } from "@/lib/contact"
import {
  INTL_LOCALE,
  LOCALES,
  localized,
  type Locale,
  type Localized,
} from "@/lib/i18n"
import { PAGES } from "@/lib/navigation"
import type { Order } from "@/lib/order"
import type { ServiceLineId } from "@/lib/service-lines"
import type { LightId, WallId } from "@/lib/sign"
import { SITE_URL } from "@/lib/site"
import { keepTogether, lowerFirst } from "@/lib/typography"
import { article as jasaCuttingSticker } from "@/content/artikel/jasa-cutting-sticker-tangerang"
import { article as jasaHurufTimbul } from "@/content/artikel/jasa-huruf-timbul-led-tangerang"
import { article as jasaPapanNamaToko } from "@/content/artikel/jasa-papan-nama-toko-tangerang"
import { article as ledLetters } from "@/content/artikel/en/3d-led-letters-tangerang"
import { article as cuttingSticker } from "@/content/artikel/en/cutting-sticker-tangerang"
import { article as shopSigns } from "@/content/artikel/en/shop-signs-tangerang"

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

/** Jenis artikel, untuk data terstruktur. */
export type ArticleCategory = "layanan" | "studi-kasus" | "tips"

/** Nama jenis artikel di setiap bahasa. */
const CATEGORY_LABEL: Record<ArticleCategory, Localized> = {
  layanan: { id: "Layanan", en: "Services" },
  "studi-kasus": { id: "Studi Kasus", en: "Case studies" },
  tips: { id: "Tips", en: "Tips" },
}

/** Satu artikel. */
export type Article = {
  /**
   * Bagian akhir alamat: `/artikel/<slug>` atau `/en/articles/<slug>`. Huruf
   * kecil, kata dipisah "-".
   */
  slug: string
  /** Bahasa artikel ini. */
  locale: Locale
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
  category: ArticleCategory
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
  /**
   * Daftar isi: harus sama dengan `id` & judul setiap `<H2>` di isi artikel.
   * Bagian "Cara pesan" memakai id dari `ORDER_SECTION_ID` (`lib/order.ts`).
   */
  toc: TocItem[]
  /** Isi artikel. */
  Body: ComponentType
}

/**
 * Setiap artikel beserta terjemahan Inggrisnya (bila sudah ada). Urutan di
 * sini menentukan urutan artikel yang tanggal terbitnya sama, jadi taruh
 * artikel baru paling depan.
 */
const ARTICLE_SETS: { id: Article; en?: Article }[] = [
  { id: jasaCuttingSticker, en: cuttingSticker },
  { id: jasaPapanNamaToko, en: shopSigns },
  { id: jasaHurufTimbul, en: ledLetters },
]

/** Urutkan dari yang terbaru. */
function newestFirst(articles: Article[]): Article[] {
  return articles.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
}

/** Semua artikel setiap bahasa, terbaru lebih dulu. */
export const ARTICLES: Localized<Article[]> = {
  id: newestFirst(ARTICLE_SETS.map((set) => set.id)),
  en: newestFirst(ARTICLE_SETS.flatMap((set) => (set.en ? [set.en] : []))),
}

/** Artikel dengan `slug` tertentu dalam satu bahasa, atau `undefined`. */
export function getArticle(slug: string, locale: Locale): Article | undefined {
  return ARTICLES[locale].find((article) => article.slug === slug)
}

/** Artikel yang sama dalam bahasa `locale`, bila terjemahannya sudah ada. */
export function translateArticle(
  article: Article,
  locale: Locale
): Article | undefined {
  return ARTICLE_SETS.find((set) => set[article.locale] === article)?.[locale]
}

/**
 * Artikel dalam bahasa `locale`, dicari dari slug versi Indonesianya.
 * Katalog produk dan Beranda menyebut artikel dengan slug Indonesia.
 */
export function articleFromIdSlug(
  slug: string,
  locale: Locale
): Article | undefined {
  return ARTICLE_SETS.find((set) => set.id.slug === slug)?.[locale]
}

/** Alamat halaman artikel, mis. `/artikel/<slug>` atau `/en/articles/<slug>`. */
export function articlePath({
  slug,
  locale,
}: Pick<Article, "slug" | "locale">): string {
  return `${PAGES.articles[locale]}/${slug}`
}

/** Alamat artikel ini di setiap bahasa yang sudah tersedia. */
export function articlePaths(article: Article): Partial<Localized> {
  return Object.fromEntries(
    LOCALES.flatMap((locale) => {
      const version = translateArticle(article, locale)
      return version ? [[locale, articlePath(version)]] : []
    })
  )
}

/** Nama jenis artikel dalam bahasa artikelnya, mis. "Layanan". */
export function categoryLabel(article: Article): string {
  return CATEGORY_LABEL[article.category][article.locale]
}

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
 * @example formatArticleDate("2026-12-06", "id") // "6 Desember 2026"
 * @example formatArticleDate("2026-12-06", "en") // "6 December 2026"
 */
export function formatArticleDate(date: string, locale: Locale): string {
  return new Intl.DateTimeFormat(INTL_LOCALE[locale], {
    dateStyle: "long",
    // Tanggal disimpan tanpa jam; UTC mencegah tanggal bergeser sehari.
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`))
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

/** Label baris pesan ringkasan. */
const SUMMARY = localized(
  {
    from: "dari",
    price: "Harga",
    duration: (duration: string, note: string) =>
      `Lama: biasanya ${duration}, ${note}`,
    material: "Bahan",
    examples: "Contoh",
    link: "Foto dan penjelasannya",
  },
  {
    from: "from",
    price: "Price",
    duration: (duration: string, note: string) =>
      `Time: usually ${duration}, ${note}`,
    material: "Material",
    examples: "Example",
    link: "Photos and details",
  }
)

/**
 * Ringkasan artikel untuk diteruskan lewat WhatsApp, mis. ke atasan atau
 * rekan usaha yang ikut memutuskan.
 */
export function articleSummary(article: Article): string {
  const { name, service, locale } = article
  const { price, duration, durationNote, material, extra, examples } = service
  const text = SUMMARY[locale]
  const shop = CONTACT.area ? `${CONTACT.name} (${CONTACT.area})` : CONTACT.name

  return [
    `${name}, ${text.from} ${shop}`,
    "",
    `${text.price}: ${price}`,
    text.duration(duration, durationNote),
    `${text.material}: ${lowerFirst(material)}`,
    `${extra.label}: ${lowerFirst(extra.value)}`,
    `${text.examples}: ${examples}`,
    "",
    `${text.link}: ${SITE_URL}${articlePath(article)}`,
  ].join("\n")
}

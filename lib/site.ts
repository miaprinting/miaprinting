/**
 * Data dasar situs untuk SEO: alamat situs, deskripsi, dan pembuat metadata
 * per halaman, dalam setiap bahasa situs.
 *
 * Dipakai root layout (metadata default), setiap halaman (lewat
 * `pageMetadata()`), `app/sitemap.ts`, `app/robots.ts`, dan data terstruktur
 * di `lib/structured-data.ts`, sehingga semuanya selalu menunjuk ke alamat
 * situs yang sama.
 */
import type { Metadata } from "next"

import { CONTACT } from "@/lib/contact"
import {
  HTML_LANG,
  LOCALES,
  OG_LOCALE,
  type Locale,
  type Localized,
} from "@/lib/i18n"
import { PAGES } from "@/lib/navigation"

/**
 * Alamat situs produksi, tanpa garis miring di akhir.
 *
 * Dipakai untuk URL canonical, sitemap, dan Open Graph, jadi harus SELALU
 * alamat produksi, termasuk saat build untuk preview: mesin pencari harus
 * diarahkan ke situs utama, bukan ke alamat preview.
 *
 * Harus sama persis dengan domain utama di pengaturan domain Vercel. Saat
 * ini domain utamanya versi `www`; `miaprinting.com` (tanpa `www`)
 * dialihkan permanen ke sana. Bila pengaturan itu dibalik, ubah juga nilai
 * ini: canonical dan sitemap yang menunjuk ke alamat yang dialihkan
 * membingungkan Google.
 */
export const SITE_URL = "https://www.miaprinting.com"

/** Nama situs, sama dengan nama usaha di Google Business Profile. */
export const SITE_NAME = CONTACT.name

/**
 * Logo lengkap Mia Printing (600px, latar putih) di `public/`, untuk data
 * terstruktur. Ikon tab browser & hasil Google ada di `app/favicon.ico`,
 * `app/icon.png`, dan `app/apple-icon.png` (hanya monogram "MP" agar tetap
 * terbaca di ukuran kecil).
 */
export const LOGO_PATH = "/logo.png"

/**
 * Judul default situs (dipakai di beranda). Memuat jenis usaha dan lokasi,
 * karena itulah yang diketik orang di Google ("percetakan tangerang",
 * "printing tangerang").
 */
export const SITE_TITLE: Localized = {
  id: `${SITE_NAME} – Percetakan Digital, Offset & Sablon di Tangerang`,
  en: `${SITE_NAME} – Digital, Offset & Screen Printing in Tangerang`,
  ms: `${SITE_NAME} – Cetakan Digital, Offset & Skrin di Tangerang`,
  zh: `${SITE_NAME} – 印尼丹格朗的数码印刷、胶印与丝网印刷`,
  ja: `${SITE_NAME} – タンゲランのデジタル印刷・オフセット印刷・シルク印刷`,
  ko: `${SITE_NAME} – 탕에랑의 디지털·오프셋·실크스크린 인쇄`,
}

/**
 * Deskripsi default situs (dipakai di beranda dan data terstruktur).
 * Maksimal ±155 karakter agar tidak terpotong di hasil pencarian Google;
 * aturan yang sama berlaku untuk deskripsi setiap halaman.
 */
export const SITE_DESCRIPTION: Localized = {
  id: "Percetakan di Pasar Kemis, Tangerang: digital printing, offset, sablon, dan reklame untuk perusahaan maupun personal, harga bersaing. Pesan lewat WhatsApp.",
  en: "Print shop in Pasar Kemis, Tangerang: digital printing, offset, screen printing and signage for companies and individuals. Order on WhatsApp.",
  ms: "Kedai percetakan di Pasar Kemis, Tangerang, Indonesia: cetakan digital, offset, cetakan skrin dan papan tanda untuk syarikat dan individu. Tempah di WhatsApp.",
  zh: "位于印尼丹格朗 Pasar Kemis 的印刷店：为企业和个人提供数码印刷、胶印、丝网印刷和招牌制作。通过 WhatsApp 下单。",
  ja: "インドネシア・タンゲランのPasar Kemisにある印刷店です。企業・個人向けにデジタル印刷、オフセット印刷、シルクスクリーン印刷、看板製作を承ります。ご注文はWhatsAppで。",
  ko: "인도네시아 탕에랑 Pasar Kemis의 인쇄소입니다. 기업과 개인을 위한 디지털 인쇄, 오프셋 인쇄, 실크스크린 인쇄, 간판 제작. 주문은 WhatsApp으로 받습니다.",
}

/**
 * Halaman yang sengaja tidak diindeks (belum ada isinya). Halaman di sini
 * diberi `noindex` oleh `pageMetadata()` dan tidak masuk sitemap. Hapus
 * alamatnya dari daftar ini setelah halamannya selesai.
 */
export const NOINDEX_PATHS: readonly string[] = Object.values(PAGES.about)

/**
 * Gambar pratinjau saat link dibagikan (WhatsApp, Facebook, X), dari file
 * `public/opengraph-image.jpg` (1200×630). Bila gambarnya diganti, ukurannya
 * harus tetap 1200×630.
 */
export function ogImage(locale: Locale) {
  return {
    url: "/opengraph-image.jpg",
    width: 1200,
    height: 630,
    alt: {
      id: "Mia Printing, percetakan digital printing, offset, sablon, dan reklame di Pasar Kemis, Tangerang",
      en: "Mia Printing, a digital printing, offset, screen printing and signage shop in Pasar Kemis, Tangerang",
      ms: "Mia Printing, kedai cetakan digital, offset, cetakan skrin dan papan tanda di Pasar Kemis, Tangerang",
      zh: "Mia Printing，丹格朗 Pasar Kemis 的数码印刷、胶印、丝网印刷和招牌店",
      ja: "Mia Printing、タンゲランのPasar Kemisにあるデジタル印刷・オフセット印刷・シルクスクリーン印刷・看板の店",
      ko: "Mia Printing, 탕에랑 Pasar Kemis의 디지털 인쇄·오프셋 인쇄·실크스크린 인쇄·간판 업체",
    }[locale],
  }
}

/** Setelan Open Graph yang sama untuk semua halaman satu bahasa. */
export function baseOpenGraph(locale: Locale) {
  return {
    type: "website",
    locale: OG_LOCALE[locale],
    alternateLocale: LOCALES.filter((other) => other !== locale).map(
      (other) => OG_LOCALE[other]
    ),
    siteName: SITE_NAME,
  } satisfies Metadata["openGraph"]
}

/**
 * Tautan `hreflang` ke setiap versi bahasa halaman ini, dengan kode dari
 * `HTML_LANG` (mis. `zh-Hans`). `x-default` (untuk pengunjung yang bahasanya
 * tidak ada di situs) menunjuk ke versi Inggris bila ada.
 *
 * @param paths - Alamat halaman ini di setiap bahasa yang tersedia.
 */
export function languageAlternates(
  paths: Partial<Localized>
): Record<string, string> | undefined {
  const available = LOCALES.filter((locale) => paths[locale])
  if (available.length < 2) return undefined
  return {
    ...Object.fromEntries(
      available.map((locale) => [HTML_LANG[locale], paths[locale]!])
    ),
    "x-default": (paths.en ?? paths.id)!,
  }
}

/**
 * Metadata satu halaman: judul, deskripsi, URL canonical, tautan versi
 * bahasa lain (`hreflang`), Open Graph, dan `noindex` bila alamatnya ada di
 * `NOINDEX_PATHS`.
 *
 * Open Graph ditulis lengkap di sini (termasuk gambarnya) karena Next.js
 * tidak menggabungkan `openGraph` halaman dengan milik layout: objek di
 * halaman menggantikan seluruhnya.
 *
 * @param title - Judul halaman tanpa nama situs; " | Mia Printing" ditambahkan
 *   otomatis oleh `title.template` di root layout.
 * @param description - Ringkasan halaman untuk hasil pencarian (±150 karakter).
 * @param paths - Alamat halaman ini di setiap bahasa yang tersedia; wajib
 *   memuat bahasa `locale`.
 *
 * @example
 * export const metadata = pageMetadata({
 *   locale: "id",
 *   title: "Kontak",
 *   description: "Hubungi Mia Printing ...",
 *   paths: PAGES.contact,
 * })
 */
export function pageMetadata({
  locale,
  title,
  description,
  paths,
}: {
  locale: Locale
  title: string
  description: string
  paths: Partial<Localized>
}): Metadata {
  const path = paths[locale]
  if (!path) throw new Error(`Halaman "${title}" tidak punya alamat ${locale}.`)

  return {
    title,
    description,
    alternates: { canonical: path, languages: languageAlternates(paths) },
    openGraph: {
      ...baseOpenGraph(locale),
      title: `${title} | ${SITE_NAME}`,
      description,
      url: path,
      images: ogImage(locale),
    },
    ...(NOINDEX_PATHS.includes(path)
      ? { robots: { index: false, follow: true } }
      : {}),
  }
}

/**
 * Metadata default untuk root layout satu bahasa. Halaman turunan
 * menimpanya lewat `pageMetadata()`.
 *
 * URL canonical sengaja TIDAK diisi di sini: nilai di layout diwarisi semua
 * halaman yang tidak menimpanya, sehingga semuanya akan menunjuk ke beranda.
 */
export function rootMetadata(locale: Locale): Metadata {
  return {
    // Awalan untuk semua URL relatif di metadata (canonical, Open Graph).
    metadataBase: new URL(SITE_URL),
    title: {
      default: SITE_TITLE[locale],
      // Judul halaman lain menjadi mis. "Kontak & Lokasi ... | Mia Printing".
      template: `%s | ${SITE_NAME}`,
    },
    description: SITE_DESCRIPTION[locale],
    openGraph: {
      ...baseOpenGraph(locale),
      title: SITE_TITLE[locale],
      description: SITE_DESCRIPTION[locale],
      images: ogImage(locale),
    },
    // Pratinjau gambar besar saat link dibagikan di X/Twitter.
    twitter: { card: "summary_large_image" },
    // Kode verifikasi Google Search Console (metode "Tag HTML"), diisi lewat
    // environment variable di Vercel. Tidak perlu bila situs diverifikasi
    // lewat DNS (properti "Domain").
    ...(process.env.GOOGLE_SITE_VERIFICATION
      ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
      : {}),
  }
}

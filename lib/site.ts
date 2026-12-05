/**
 * Data dasar situs untuk SEO: alamat situs, deskripsi, dan pembuat metadata
 * per halaman.
 *
 * Dipakai root layout (metadata default), setiap `page.tsx` (lewat
 * `pageMetadata()`), `app/sitemap.ts`, `app/robots.ts`, dan data terstruktur
 * di `lib/structured-data.ts`, sehingga semuanya selalu menunjuk ke alamat
 * situs yang sama.
 */
import type { Metadata } from "next"

import { CONTACT } from "@/lib/contact"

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
 * karena itulah yang diketik orang di Google ("percetakan tangerang").
 */
export const SITE_TITLE = `${SITE_NAME} – Percetakan Digital, Offset & Sablon di Tangerang`

/**
 * Deskripsi default situs (dipakai di beranda dan data terstruktur).
 * Maksimal ±155 karakter agar tidak terpotong di hasil pencarian Google;
 * aturan yang sama berlaku untuk deskripsi setiap halaman.
 */
export const SITE_DESCRIPTION =
  "Percetakan di Pasar Kemis, Tangerang: digital printing, offset, sablon, dan reklame untuk perusahaan maupun personal, harga bersaing. Pesan lewat WhatsApp."

/**
 * Halaman yang sengaja tidak diindeks (belum ada isinya). Halaman di sini
 * diberi `noindex` oleh `pageMetadata()` dan tidak masuk sitemap. Hapus
 * alamatnya dari daftar ini setelah halamannya selesai.
 */
export const NOINDEX_PATHS: readonly string[] = ["/tentang"]

/**
 * Gambar pratinjau saat link dibagikan (WhatsApp, Facebook, X), dari file
 * `app/opengraph-image.jpg` (1200×630).
 *
 * File itu otomatis dipakai beranda, tetapi TIDAK oleh halaman yang menulis
 * `openGraph` sendiri, jadi `pageMetadata()` mencantumkannya lagi di sini.
 * Bila gambarnya diganti, ukurannya harus tetap 1200×630. Teks `alt` di
 * sini harus sama dengan isi `app/opengraph-image.alt.txt` (dipakai beranda).
 */
export const OG_IMAGE = {
  url: "/opengraph-image.jpg",
  width: 1200,
  height: 630,
  alt: "Mia Printing, percetakan digital printing, offset, sablon, dan reklame di Pasar Kemis, Tangerang",
}

/** Setelan Open Graph yang sama untuk semua halaman. */
export const BASE_OPEN_GRAPH = {
  type: "website",
  locale: "id_ID",
  siteName: SITE_NAME,
} satisfies Metadata["openGraph"]

/**
 * Metadata satu halaman: judul, deskripsi, URL canonical, Open Graph, dan
 * `noindex` bila alamatnya ada di `NOINDEX_PATHS`.
 *
 * Open Graph ditulis lengkap di sini (termasuk gambarnya) karena Next.js
 * tidak menggabungkan `openGraph` halaman dengan milik layout: objek di
 * halaman menggantikan seluruhnya.
 *
 * @param title - Judul halaman tanpa nama situs; " | Mia Printing" ditambahkan
 *   otomatis oleh `title.template` di root layout.
 * @param description - Ringkasan halaman untuk hasil pencarian (±150 karakter).
 * @param path - Alamat halaman, mis. `"/produk"`.
 *
 * @example
 * export const metadata = pageMetadata({
 *   title: "Kontak",
 *   description: "Hubungi Mia Printing ...",
 *   path: "/kontak",
 * })
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string
  description: string
  path: string
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      ...BASE_OPEN_GRAPH,
      title: `${title} | ${SITE_NAME}`,
      description,
      url: path,
      images: OG_IMAGE,
    },
    ...(NOINDEX_PATHS.includes(path)
      ? { robots: { index: false, follow: true } }
      : {}),
  }
}

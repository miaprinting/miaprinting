/**
 * Sitemap situs (`/sitemap.xml`): daftar halaman yang perlu diindeks mesin
 * pencari. Kirim alamat ini di Google Search Console → Sitemaps.
 *
 * Diambil dari menu utama (`NAV_ITEMS`), jadi halaman baru di menu otomatis
 * ikut masuk. Halaman di `NOINDEX_PATHS` dilewati. Halaman yang tidak ada di
 * menu (mis. halaman per produk) perlu ditambahkan manual di sini.
 *
 * `lastModified`, `changeFrequency`, dan `priority` sengaja tidak diisi:
 * Google mengabaikan `changeFrequency` & `priority`, dan tanggal build bukan
 * tanggal isi halaman berubah.
 */
import type { MetadataRoute } from "next"

import { NAV_ITEMS } from "@/lib/navigation"
import { NOINDEX_PATHS, SITE_URL } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  return NAV_ITEMS.filter(({ href }) => !NOINDEX_PATHS.includes(href)).map(
    ({ href }) => ({ url: href === "/" ? SITE_URL : `${SITE_URL}${href}` })
  )
}

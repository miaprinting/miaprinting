/**
 * Sitemap situs (`/sitemap.xml`): daftar halaman yang perlu diindeks mesin
 * pencari. Kirim alamat ini di Google Search Console → Sitemaps.
 *
 * Isinya:
 *   - Halaman di menu utama (`NAV_ITEMS`), jadi halaman baru di menu
 *     otomatis ikut masuk. Halaman di `NOINDEX_PATHS` dilewati.
 *   - Setiap artikel di `ARTICLES` (`lib/articles.ts`), otomatis.
 * Halaman lain yang tidak ada di menu (mis. halaman per produk) perlu
 * ditambahkan manual di sini.
 *
 * `changeFrequency` & `priority` sengaja tidak diisi karena diabaikan
 * Google. `lastModified` hanya diisi untuk artikel, dari tanggal isinya
 * terakhir berubah; halaman lain tidak diisi karena tanggal build bukan
 * tanggal isi halaman berubah.
 */
import type { MetadataRoute } from "next"

import { ARTICLES, articlePath } from "@/lib/articles"
import { NAV_ITEMS } from "@/lib/navigation"
import { NOINDEX_PATHS, SITE_URL } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = NAV_ITEMS.filter(
    ({ href }) => !NOINDEX_PATHS.includes(href)
  ).map(({ href }) => ({
    url: href === "/" ? SITE_URL : `${SITE_URL}${href}`,
  }))

  const articles = ARTICLES.map((article) => ({
    url: `${SITE_URL}${articlePath(article.slug)}`,
    lastModified: article.updatedAt ?? article.publishedAt,
  }))

  return [...pages, ...articles]
}

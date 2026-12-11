/**
 * Sitemap situs (`/sitemap.xml`): daftar halaman yang perlu diindeks mesin
 * pencari. Kirim alamat ini di Google Search Console → Sitemaps.
 *
 * Isinya, untuk setiap bahasa:
 *   - Halaman di menu utama (`NAV_ITEMS`), jadi halaman baru di menu
 *     otomatis ikut masuk. Halaman di `NOINDEX_PATHS` dilewati.
 *   - Setiap artikel di `ARTICLES` (`lib/articles.ts`), otomatis.
 * Setiap alamat menyebut versi bahasa lainnya (`alternates.languages`),
 * sama dengan tautan `hreflang` di halamannya. Halaman lain yang tidak ada di
 * menu (mis. halaman per produk) perlu ditambahkan manual di sini.
 *
 * `changeFrequency` & `priority` sengaja tidak diisi karena diabaikan
 * Google. `lastModified` hanya diisi untuk artikel, dari tanggal isinya
 * terakhir berubah; halaman lain tidak diisi karena tanggal build bukan
 * tanggal isi halaman berubah.
 */
import type { MetadataRoute } from "next"

import { ARTICLES, articlePaths } from "@/lib/articles"
import { LOCALES, type Localized } from "@/lib/i18n"
import { NAV_ITEMS, PAGES } from "@/lib/navigation"
import { languageAlternates, NOINDEX_PATHS, SITE_URL } from "@/lib/site"

/** URL absolut, mis. `/produk` → `https://www.miaprinting.com/produk`. */
function absoluteUrl(path: string): string {
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`
}

/** Satu entri per bahasa yang tersedia, masing-masing dengan alternatifnya. */
function entries(
  paths: Partial<Localized>,
  lastModified?: string
): MetadataRoute.Sitemap {
  const languages = languageAlternates(paths)
  return LOCALES.flatMap((locale) => {
    const path = paths[locale]
    if (!path || NOINDEX_PATHS.includes(path)) return []
    return [
      {
        url: absoluteUrl(path),
        ...(lastModified ? { lastModified } : {}),
        ...(languages
          ? {
              alternates: {
                languages: Object.fromEntries(
                  Object.entries(languages).map(([lang, href]) => [
                    lang,
                    absoluteUrl(href),
                  ])
                ),
              },
            }
          : {}),
      },
    ]
  })
}

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = NAV_ITEMS.flatMap(({ page }) => entries(PAGES[page]))
  const articles = ARTICLES.id.flatMap((article) =>
    entries(articlePaths(article), article.updatedAt ?? article.publishedAt)
  )

  return [...pages, ...articles]
}

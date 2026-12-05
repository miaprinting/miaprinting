/**
 * Aturan crawler (`/robots.txt`): semua halaman boleh dirayapi, dan lokasi
 * sitemap diberitahukan ke mesin pencari.
 *
 * Halaman yang tidak boleh diindeks diatur dengan `noindex` di metadata
 * halamannya (lihat `NOINDEX_PATHS` di `lib/site.ts`), BUKAN dengan
 * `disallow` di sini: halaman yang diblokir di robots.txt tidak bisa
 * dirayapi, sehingga Google tidak pernah melihat tanda `noindex`-nya.
 */
import type { MetadataRoute } from "next"

import { SITE_URL } from "@/lib/site"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}

/**
 * Halaman Tentang versi Inggris (route `/en/about`).
 *
 * TODO: masih halaman sementara, sama dengan `/tentang`. Ganti bersamaan.
 */
import { ComingSoon } from "@/components/coming-soon"
import { PAGES } from "@/lib/navigation"
import { pageMetadata } from "@/lib/site"

/** Diberi `noindex` lewat `NOINDEX_PATHS` selama isinya belum ada. */
export const metadata = pageMetadata({
  locale: "en",
  title: "About Us",
  description:
    "About Mia Printing, a digital printing, offset, screen printing and signage shop in Pasar Kemis, Tangerang.",
  paths: PAGES.about,
})

export default function About() {
  return <ComingSoon locale="en" eyebrow="About" title="About Mia Printing" />
}

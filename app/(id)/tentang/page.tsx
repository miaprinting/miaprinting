/**
 * Halaman Tentang (route `/tentang`).
 *
 * TODO: masih berisi halaman sementara — ganti dengan profil Mia Printing,
 * bersama versi Inggrisnya di `app/(en)/en/about/page.tsx`.
 */
import { ComingSoon } from "@/components/coming-soon"
import { PAGES } from "@/lib/navigation"
import { pageMetadata } from "@/lib/site"

/**
 * Selama isinya masih "segera hadir", halaman ini diberi `noindex` (lewat
 * `NOINDEX_PATHS` di `lib/site.ts`) agar halaman tipis tidak diindeks.
 * Hapus alamatnya dari daftar itu setelah profil selesai ditulis.
 */
export const metadata = pageMetadata({
  locale: "id",
  title: "Tentang Kami",
  description:
    "Mengenal Mia Printing, percetakan digital printing, offset, sablon, dan reklame di Pasar Kemis, Tangerang.",
  paths: PAGES.about,
})

export default function TentangPage() {
  return <ComingSoon locale="id" eyebrow="Tentang" title="Tentang Mia Printing" />
}

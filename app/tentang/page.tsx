/**
 * Halaman Tentang (route `/tentang`).
 *
 * TODO: masih berisi halaman sementara — ganti dengan profil Mia Printing.
 */
import { ComingSoon } from "@/components/coming-soon"
import { pageMetadata } from "@/lib/site"

/**
 * Selama isinya masih "segera hadir", halaman ini diberi `noindex` (lewat
 * `NOINDEX_PATHS` di `lib/site.ts`) agar halaman tipis tidak diindeks.
 * Hapus "/tentang" dari daftar itu setelah profil selesai ditulis.
 */
export const metadata = pageMetadata({
  title: "Tentang Kami",
  description:
    "Mengenal Mia Printing, percetakan digital printing, offset, sablon, dan reklame di Pasar Kemis, Tangerang.",
  path: "/tentang",
})

export default function TentangPage() {
  return <ComingSoon eyebrow="Tentang" title="Tentang Mia Printing" />
}

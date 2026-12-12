/**
 * Halaman Beranda (route `/`). Isinya di `components/beranda/home-page.tsx`,
 * dipakai bersama versi bahasa lainnya (`/en`, `/ms`, `/zh`, `/ja`, `/ko`).
 */
import { HomePage, homeMetadata } from "@/components/beranda/home-page"

export const metadata = homeMetadata("id")

/**
 * Halaman dirender statis, lalu dibuat ulang paling lambat sehari sekali
 * (detik), agar blok "Musim cetak" yang dihitung dari tanggal hari ini tetap
 * tepat tanpa perlu deploy ulang.
 */
export const revalidate = 86400

export default function Home() {
  return <HomePage locale="id" />
}

/**
 * Halaman Tentang (route `/tentang`). Isinya di `components/about-page.tsx`,
 * dipakai bersama versi bahasa lainnya (`/en/about`, `/ms/tentang`, ...).
 */
import { AboutPage, aboutMetadata } from "@/components/about-page"

export const metadata = aboutMetadata("id")

export default function TentangPage() {
  return <AboutPage locale="id" />
}

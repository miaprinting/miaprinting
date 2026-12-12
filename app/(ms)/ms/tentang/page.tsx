/** Halaman Tentang versi Melayu (route `/ms/tentang`). */
import { AboutPage, aboutMetadata } from "@/components/about-page"

export const metadata = aboutMetadata("ms")

export default function About() {
  return <AboutPage locale="ms" />
}

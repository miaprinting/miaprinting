/** Halaman Tentang versi Jepang (route `/ja/about`). */
import { AboutPage, aboutMetadata } from "@/components/about-page"

export const metadata = aboutMetadata("ja")

export default function About() {
  return <AboutPage locale="ja" />
}

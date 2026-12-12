/** Halaman Tentang versi Mandarin (route `/zh/about`). */
import { AboutPage, aboutMetadata } from "@/components/about-page"

export const metadata = aboutMetadata("zh")

export default function About() {
  return <AboutPage locale="zh" />
}

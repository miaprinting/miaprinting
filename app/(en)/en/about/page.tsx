/** Halaman Tentang versi Inggris (route `/en/about`). */
import { AboutPage, aboutMetadata } from "@/components/about-page"

export const metadata = aboutMetadata("en")

export default function About() {
  return <AboutPage locale="en" />
}

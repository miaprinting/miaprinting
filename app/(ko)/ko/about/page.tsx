/** Halaman Tentang versi Korea (route `/ko/about`). */
import { AboutPage, aboutMetadata } from "@/components/about-page"

export const metadata = aboutMetadata("ko")

export default function About() {
  return <AboutPage locale="ko" />
}

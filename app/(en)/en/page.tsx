/**
 * Beranda versi Inggris (route `/en`). Isinya sama dengan Beranda Indonesia,
 * dari `components/beranda/home-page.tsx`.
 */
import { HomePage, homeMetadata } from "@/components/beranda/home-page"

export const metadata = homeMetadata("en")

/** Dibuat ulang paling lambat sehari sekali, sama dengan Beranda Indonesia. */
export const revalidate = 86400

export default function Home() {
  return <HomePage locale="en" />
}

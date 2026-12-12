/**
 * Beranda versi Jepang (route `/ja`). Isinya sama dengan Beranda Indonesia,
 * dari `components/beranda/home-page.tsx`.
 */
import { HomePage, homeMetadata } from "@/components/beranda/home-page"

export const metadata = homeMetadata("ja")

/** Dibuat ulang paling lambat sehari sekali, sama dengan Beranda Indonesia. */
export const revalidate = 86400

export default function Home() {
  return <HomePage locale="ja" />
}

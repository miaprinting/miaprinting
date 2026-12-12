/**
 * Beranda versi Mandarin (route `/zh`). Isinya sama dengan Beranda Indonesia,
 * dari `components/beranda/home-page.tsx`.
 */
import { HomePage, homeMetadata } from "@/components/beranda/home-page"

export const metadata = homeMetadata("zh")

/** Dibuat ulang paling lambat sehari sekali, sama dengan Beranda Indonesia. */
export const revalidate = 86400

export default function Home() {
  return <HomePage locale="zh" />
}

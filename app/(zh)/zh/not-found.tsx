/**
 * Halaman 404 situs Mandarin, untuk alamat di bawah `/zh` yang tidak dikenal
 * (lihat `[...rest]/page.tsx`).
 */
import { NotFoundPage, notFoundMetadata } from "@/components/not-found-page"

export const metadata = notFoundMetadata("zh")

export default function NotFound() {
  return <NotFoundPage locale="zh" />
}

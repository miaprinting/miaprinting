/**
 * Halaman 404 situs Korea, untuk alamat di bawah `/ko` yang tidak dikenal
 * (lihat `[...rest]/page.tsx`).
 */
import { NotFoundPage, notFoundMetadata } from "@/components/not-found-page"

export const metadata = notFoundMetadata("ko")

export default function NotFound() {
  return <NotFoundPage locale="ko" />
}

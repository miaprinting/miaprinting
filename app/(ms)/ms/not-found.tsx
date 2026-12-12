/**
 * Halaman 404 situs Melayu, untuk alamat di bawah `/ms` yang tidak dikenal
 * (lihat `[...rest]/page.tsx`).
 */
import { NotFoundPage, notFoundMetadata } from "@/components/not-found-page"

export const metadata = notFoundMetadata("ms")

export default function NotFound() {
  return <NotFoundPage locale="ms" />
}

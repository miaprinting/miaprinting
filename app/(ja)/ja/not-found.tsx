/**
 * Halaman 404 situs Jepang, untuk alamat di bawah `/ja` yang tidak dikenal
 * (lihat `[...rest]/page.tsx`).
 */
import { NotFoundPage, notFoundMetadata } from "@/components/not-found-page"

export const metadata = notFoundMetadata("ja")

export default function NotFound() {
  return <NotFoundPage locale="ja" />
}

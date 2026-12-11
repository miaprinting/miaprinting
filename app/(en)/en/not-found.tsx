/**
 * Halaman 404 situs Inggris, untuk alamat di bawah `/en` yang tidak dikenal
 * (lihat `[...rest]/page.tsx`).
 */
import { NotFoundPage, notFoundMetadata } from "@/components/not-found-page"

export const metadata = notFoundMetadata("en")

export default function NotFound() {
  return <NotFoundPage locale="en" />
}

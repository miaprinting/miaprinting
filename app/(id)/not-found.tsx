/**
 * Halaman 404 situs Indonesia: tampil saat `notFound()` dipanggil di bawah
 * root layout Indonesia, termasuk untuk semua alamat yang tidak dikenal
 * (lihat `[...rest]/page.tsx`). Isinya di `components/not-found-page.tsx`.
 */
import { NotFoundPage, notFoundMetadata } from "@/components/not-found-page"

export const metadata = notFoundMetadata("id")

export default function NotFound() {
  return <NotFoundPage locale="id" />
}

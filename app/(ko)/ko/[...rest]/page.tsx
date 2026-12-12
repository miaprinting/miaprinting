/**
 * Penangkap alamat tak dikenal di bawah `/ko`, supaya halaman 404-nya
 * berbahasa Korea. Pasangan `app/(id)/[...rest]/page.tsx`.
 */
import { notFound } from "next/navigation"

import { notFoundMetadata } from "@/components/not-found-page"

export const metadata = notFoundMetadata("ko")

export default function CatchAll() {
  notFound()
}

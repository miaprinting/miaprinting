/**
 * Penangkap alamat tak dikenal di bawah `/zh`, supaya halaman 404-nya
 * berbahasa Mandarin. Pasangan `app/(id)/[...rest]/page.tsx`.
 */
import { notFound } from "next/navigation"

import { notFoundMetadata } from "@/components/not-found-page"

export const metadata = notFoundMetadata("zh")

export default function CatchAll() {
  notFound()
}

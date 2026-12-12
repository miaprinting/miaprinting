/**
 * Penangkap alamat tak dikenal di bawah `/ms`, supaya halaman 404-nya
 * berbahasa Melayu. Pasangan `app/(id)/[...rest]/page.tsx`.
 */
import { notFound } from "next/navigation"

import { notFoundMetadata } from "@/components/not-found-page"

export const metadata = notFoundMetadata("ms")

export default function CatchAll() {
  notFound()
}

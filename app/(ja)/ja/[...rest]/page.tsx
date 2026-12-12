/**
 * Penangkap alamat tak dikenal di bawah `/ja`, supaya halaman 404-nya
 * berbahasa Jepang. Pasangan `app/(id)/[...rest]/page.tsx`.
 */
import { notFound } from "next/navigation"

import { notFoundMetadata } from "@/components/not-found-page"

export const metadata = notFoundMetadata("ja")

export default function CatchAll() {
  notFound()
}

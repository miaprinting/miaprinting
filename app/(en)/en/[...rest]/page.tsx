/**
 * Penangkap alamat tak dikenal di bawah `/en`, supaya halaman 404-nya
 * berbahasa Inggris. Pasangan `app/(id)/[...rest]/page.tsx`.
 */
import { notFound } from "next/navigation"

import { notFoundMetadata } from "@/components/not-found-page"

export const metadata = notFoundMetadata("en")

export default function CatchAll() {
  notFound()
}

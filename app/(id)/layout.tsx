/**
 * Root layout situs berbahasa Indonesia (semua alamat di luar `/en`).
 *
 * Situs punya dua root layout, satu per bahasa, supaya `<html lang>` selalu
 * benar: yang ini dan `app/(en)/layout.tsx`. Isinya sama-sama dari
 * `RootDocument` (`components/root-document.tsx`).
 */
import { RootDocument } from "@/components/root-document"
import { rootMetadata } from "@/lib/site"

export const metadata = rootMetadata("id")

/**
 * `LayoutProps` adalah helper tipe global dari Next.js (dibuat otomatis saat
 * `next dev`/`next build`), jadi tidak perlu di-import.
 */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return <RootDocument locale="id">{children}</RootDocument>
}

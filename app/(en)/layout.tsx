/**
 * Root layout situs berbahasa Inggris (semua alamat di bawah `/en`).
 *
 * Pasangan `app/(id)/layout.tsx`; isinya sama-sama dari `RootDocument`
 * (`components/root-document.tsx`), hanya bahasanya yang berbeda.
 */
import { RootDocument } from "@/components/root-document"
import { rootMetadata } from "@/lib/site"

export const metadata = rootMetadata("en")

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <RootDocument locale="en">{children}</RootDocument>
}

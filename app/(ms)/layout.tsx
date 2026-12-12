/**
 * Root layout situs berbahasa Melayu (semua alamat di bawah `/ms`).
 *
 * Setiap bahasa punya root layout sendiri supaya `<html lang>` selalu benar;
 * isinya sama-sama dari `RootDocument` (`components/root-document.tsx`),
 * hanya bahasanya yang berbeda.
 */
import { RootDocument } from "@/components/root-document"
import { rootMetadata } from "@/lib/site"

export const metadata = rootMetadata("ms")

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <RootDocument locale="ms">{children}</RootDocument>
}

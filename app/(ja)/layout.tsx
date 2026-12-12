/**
 * Root layout situs berbahasa Jepang (semua alamat di bawah `/ja`).
 *
 * Setiap bahasa punya root layout sendiri supaya `<html lang>` selalu benar;
 * isinya sama-sama dari `RootDocument` (`components/root-document.tsx`),
 * hanya bahasanya yang berbeda.
 */
import { RootDocument } from "@/components/root-document"
import { rootMetadata } from "@/lib/site"

export const metadata = rootMetadata("ja")

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <RootDocument locale="ja">{children}</RootDocument>
}

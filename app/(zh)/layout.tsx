/**
 * Root layout situs berbahasa Mandarin (semua alamat di bawah `/zh`).
 *
 * Setiap bahasa punya root layout sendiri supaya `<html lang>` selalu benar;
 * isinya sama-sama dari `RootDocument` (`components/root-document.tsx`),
 * hanya bahasanya yang berbeda.
 */
import { RootDocument } from "@/components/root-document"
import { rootMetadata } from "@/lib/site"

export const metadata = rootMetadata("zh")

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <RootDocument locale="zh">{children}</RootDocument>
}

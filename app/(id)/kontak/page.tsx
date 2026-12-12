/**
 * Halaman Kontak (route `/kontak`). Isinya di
 * `components/kontak/contact-page.tsx`, dipakai bersama versi bahasa
 * lainnya (`/en/contact`, `/ms/hubungi`, ...).
 */
import { ContactPage, contactMetadata } from "@/components/kontak/contact-page"

export const metadata = contactMetadata("id")

export default function KontakPage() {
  return <ContactPage locale="id" />
}

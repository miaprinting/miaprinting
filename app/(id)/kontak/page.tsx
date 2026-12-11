/**
 * Halaman Kontak (route `/kontak`). Isinya di
 * `components/kontak/contact-page.tsx`, dipakai bersama versi Inggrisnya
 * (`/en/contact`).
 */
import { ContactPage, contactMetadata } from "@/components/kontak/contact-page"

export const metadata = contactMetadata("id")

export default function KontakPage() {
  return <ContactPage locale="id" />
}

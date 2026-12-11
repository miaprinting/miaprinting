/** Halaman Kontak versi Inggris (route `/en/contact`). */
import { ContactPage, contactMetadata } from "@/components/kontak/contact-page"

export const metadata = contactMetadata("en")

export default function Contact() {
  return <ContactPage locale="en" />
}

/** Halaman Kontak versi Jepang (route `/ja/contact`). */
import { ContactPage, contactMetadata } from "@/components/kontak/contact-page"

export const metadata = contactMetadata("ja")

export default function Contact() {
  return <ContactPage locale="ja" />
}

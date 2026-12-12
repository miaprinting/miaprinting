/** Halaman Kontak versi Melayu (route `/ms/hubungi`). */
import { ContactPage, contactMetadata } from "@/components/kontak/contact-page"

export const metadata = contactMetadata("ms")

export default function Contact() {
  return <ContactPage locale="ms" />
}

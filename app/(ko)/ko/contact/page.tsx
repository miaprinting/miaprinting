/** Halaman Kontak versi Korea (route `/ko/contact`). */
import { ContactPage, contactMetadata } from "@/components/kontak/contact-page"

export const metadata = contactMetadata("ko")

export default function Contact() {
  return <ContactPage locale="ko" />
}

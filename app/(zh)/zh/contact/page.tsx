/** Halaman Kontak versi Mandarin (route `/zh/contact`). */
import { ContactPage, contactMetadata } from "@/components/kontak/contact-page"

export const metadata = contactMetadata("zh")

export default function Contact() {
  return <ContactPage locale="zh" />
}

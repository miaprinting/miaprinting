/**
 * Bagian "Siap jadi rekanan" di Beranda (dari Konsep B "Mitra Perusahaan"):
 * jalur pemesanan dan dokumen untuk pembeli perusahaan, pabrik, dan
 * instansi, dalam kartu navy dengan aksen warna logo.
 *
 * Hanya dokumen yang benar-benar tersedia yang tampil. Legalitas dan
 * ketentuan pembayaran dibaca dari `lib/company.ts`; selama masih `null`,
 * barisnya otomatis disembunyikan.
 */
import type { ComponentProps, ReactNode } from "react"
import {
  BadgeCheck,
  CalendarDays,
  Download,
  FileText,
  Mail,
  Receipt,
  type LucideIcon,
} from "lucide-react"

import {
  glassButtonClass,
  whatsappButtonClass,
} from "@/components/kontak/button-styles"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { COMPANY } from "@/lib/company"
import {
  CONTACT,
  emailHref,
  whatsappHref,
  whatsappMessage,
} from "@/lib/contact"
import { localized, type Locale } from "@/lib/i18n"
import { cn } from "@/lib/utils"

const TEXT = localized(
  {
    badge: "Untuk perusahaan, pabrik & instansi",
    title: "Siap jadi rekanan perusahaan",
    lead: "Dari kartu nama karyawan dan stiker rambu K3 sampai huruf timbul di lobi. Dokumen yang biasa diminta tim pengadaan siap kami kirim.",
    quote: "Minta penawaran resmi",
    po: "Kirim PO lewat email",
    poSubject: "Permintaan penawaran / PO – [nama perusahaan]",
    // Pesan WhatsApp permintaan penawaran perusahaan.
    quoteOpening: "saya dari perusahaan dan mau minta penawaran resmi.",
    quoteFields: [
      "Nama perusahaan:",
      "Kebutuhan:",
      "Perkiraan jumlah:",
      "Dibutuhkan tanggal:",
      "Penawaran dikirim ke email:",
    ],
    quotation: "Penawaran resmi (PDF)",
    quotationDetail:
      "Spesifikasi dan harga per item, siap dilampirkan ke pengajuan internal.",
    invoice: "Invoice",
    invoiceByEmail: "Dikirim lewat email untuk proses pembayaran.",
    invoiceSent: "Dikirim untuk proses pembayaran.",
    poEmail: "PO lewat email",
    legal: "Legalitas usaha",
    taxInvoice: "Faktur pajak",
    taxInvoiceDetail:
      "Usaha berstatus PKP; faktur pajak diterbitkan bersama invoice.",
    paymentTerms: "Tempo pembayaran",
    profile: "Company profile",
    profileLink: "Unduh PDF untuk pendaftaran vendor",
  },
  {
    badge: "For companies, factories & institutions",
    title: "Ready to be your company's print vendor",
    lead: "From staff business cards and K3 safety sign stickers to 3D letters in the lobby. We can send the documents your procurement team usually asks for.",
    quote: "Request a formal quotation",
    po: "Send a PO by email",
    poSubject: "Quotation request / PO – [company name]",
    quoteOpening:
      "I am writing from a company and would like a formal quotation.",
    quoteFields: [
      "Company name:",
      "What we need:",
      "Estimated quantity:",
      "Needed by:",
      "Send the quotation to (email):",
    ],
    quotation: "Formal quotation (PDF)",
    quotationDetail:
      "Specifications and price per item, ready to attach to your internal request.",
    invoice: "Invoice",
    invoiceByEmail: "Sent by email for payment processing.",
    invoiceSent: "Sent for payment processing.",
    poEmail: "PO by email",
    legal: "Business registration",
    taxInvoice: "Tax invoice (faktur pajak)",
    taxInvoiceDetail:
      "We are a registered taxable business (PKP); tax invoices are issued with the invoice.",
    paymentTerms: "Payment terms",
    profile: "Company profile",
    profileLink: "Download the PDF for vendor registration",
  }
)

/** Gaya link di atas latar navy. */
const linkClass =
  "rounded-sm font-medium break-all text-[#a9acff] underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-[#a9acff]/50"

/**
 * Dokumen & ketentuan yang tersedia, urut dari yang paling sering diminta.
 * `wide`: kartu selebar dua kolom, untuk isi panjang seperti alamat email.
 */
function getDocuments(locale: Locale): {
  icon: LucideIcon
  title: string
  detail: ReactNode
  wide?: boolean
}[] {
  const text = TEXT[locale]
  const { email } = CONTACT
  const { nib, npwp, taxableEntrepreneur, paymentTerms, companyProfileUrl } =
    COMPANY
  const legal = [nib && `NIB ${nib}`, npwp && `NPWP ${npwp}`]
    .filter(Boolean)
    .join(" · ")

  return [
    {
      icon: FileText,
      title: text.quotation,
      detail: text.quotationDetail,
    },
    {
      icon: Receipt,
      title: text.invoice,
      detail: email ? text.invoiceByEmail : text.invoiceSent,
    },
    ...(email
      ? [
          {
            icon: Mail,
            title: text.poEmail,
            detail: (
              <a href={emailHref(email)} className={linkClass}>
                {email}
              </a>
            ),
            wide: true,
          },
        ]
      : []),
    ...(legal ? [{ icon: BadgeCheck, title: text.legal, detail: legal }] : []),
    ...(taxableEntrepreneur
      ? [
          {
            icon: Receipt,
            title: text.taxInvoice,
            detail: text.taxInvoiceDetail,
          },
        ]
      : []),
    ...(paymentTerms
      ? [
          {
            icon: CalendarDays,
            title: text.paymentTerms,
            detail: paymentTerms[locale],
          },
        ]
      : []),
    ...(companyProfileUrl
      ? [
          {
            icon: Download,
            title: text.profile,
            detail: (
              <a
                href={companyProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                {text.profileLink}
              </a>
            ),
            wide: true,
          },
        ]
      : []),
  ]
}

/**
 * @param locale - Bahasa halaman.
 */
export function PartnerSection({
  locale,
  className,
  ...props
}: ComponentProps<"section"> & { locale: Locale }) {
  const text = TEXT[locale]
  const { email } = CONTACT
  const poHref = email
    ? `${emailHref(email)}?subject=${encodeURIComponent(text.poSubject)}`
    : null

  return (
    <section
      aria-labelledby="rekanan-judul"
      className={cn("py-16 sm:py-24", className)}
      {...props}
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        {/* Kartu navy. `dark` memakai token warna gelap di dalamnya. */}
        <div className="dark relative isolate overflow-hidden rounded-[2rem] bg-[#0b0e2c] text-foreground">
          {/* Grid tipis seperti kertas milimeter + cahaya biru logo. */}
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.05)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:linear-gradient(to_right,black,transparent_80%)]"
          />
          <div
            aria-hidden
            className="absolute -top-40 -left-24 -z-10 size-[30rem] rounded-full bg-[#2E3192]/60 blur-3xl"
          />

          <div className="grid gap-10 p-7 sm:p-10 lg:grid-cols-[1fr_1.15fr] lg:gap-14 lg:p-14">
            <div className="flex flex-col items-start">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-sm text-white/85">
                <span
                  aria-hidden
                  className="size-1.5 rounded-full bg-[#ED1C24]"
                />
                {text.badge}
              </p>
              <h2
                id="rekanan-judul"
                className="mt-6 font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl"
              >
                {text.title}
              </h2>
              <p className="mt-4 max-w-md text-lg text-pretty text-muted-foreground">
                {text.lead}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={whatsappHref(
                    whatsappMessage(locale, text.quoteOpening, text.quoteFields)
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={whatsappButtonClass}
                >
                  <WhatsAppIcon className="size-5" />
                  {text.quote}
                </a>
                {poHref && (
                  <a href={poHref} className={cn(glassButtonClass, "h-12 px-5")}>
                    <Mail aria-hidden />
                    {text.po}
                  </a>
                )}
              </div>
            </div>

            <ul className="grid content-start gap-3 sm:grid-cols-2">
              {getDocuments(locale).map(({ icon: Icon, title, detail, wide }) => (
                <li
                  key={title}
                  className={cn(
                    "flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5",
                    wide && "sm:col-span-2"
                  )}
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#2E3192] text-white">
                    <Icon aria-hidden className="size-4.5" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-semibold">{title}</h3>
                    <p className="mt-1 text-sm text-pretty text-muted-foreground">
                      {detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

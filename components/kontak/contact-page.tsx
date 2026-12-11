/**
 * Halaman Kontak (`/kontak` dan `/en/contact`).
 *
 * Gabungan Konsep A "Chat Dulu" (WhatsApp sebagai jalur utama) dengan kartu
 * lokasi dari Konsep C. Urutan isi:
 *   1. Hero — judul, status buka, dan pemilih keperluan yang mengisi pesan
 *      WhatsApp secara otomatis.
 *   2. Divisi — chat langsung per lini layanan.
 *   3. Lokasi — peta, alamat, jam buka, dan kanal kontak lain.
 *   4. Pertanyaan umum + ajakan chat.
 *
 * Semua data kontak dibaca dari `lib/contact.ts`. Selama datanya masih
 * kosong, bagian terkait disembunyikan atau tampil "belum diisi".
 */
import type { Metadata } from "next"
import {
  ArrowRight,
  Camera,
  ChevronDown,
  Layers,
  Lightbulb,
  Mail,
  MapPin,
  Phone,
  Printer,
  Shirt,
  Star,
  type LucideIcon,
} from "lucide-react"

import {
  ghostButtonClass,
  glassButtonClass,
  whatsappButtonClass,
} from "@/components/kontak/button-styles"
import { IntentPicker } from "@/components/kontak/intent-picker"
import { MapCard } from "@/components/kontak/map-card"
import { OpenStatus } from "@/components/kontak/open-status"
import { OpeningHoursTable } from "@/components/kontak/opening-hours-table"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { GENERAL_FAQ } from "@/content/faq"
import {
  CONTACT,
  emailHref,
  instagramHref,
  phoneHref,
  whatsappHref,
  whatsappMessage,
} from "@/lib/contact"
import { INTL_LOCALE, localized, type Locale, type Localized } from "@/lib/i18n"
import { LOCATION_ID, PAGES } from "@/lib/navigation"
import { pageMetadata } from "@/lib/site"
import { cn } from "@/lib/utils"

const TEXT = localized(
  {
    metaTitle: "Kontak & Lokasi di Pasar Kemis, Tangerang",
    metaDescription:
      "Hubungi Mia Printing lewat WhatsApp, telepon, atau email, atau datang ke toko di Pasar Kemis, Tangerang. Minta harga, konsultasi desain, dan cek pesanan.",
    eyebrow: "Kontak",
    title: "Mau Cetak Apa Hari Ini?",
    lead: "Pilih keperluan Anda dan pesan WhatsApp langsung terisi rapi.",
    replies: (time: string) =>
      ` Admin kami membalas sekitar ${time} pada jam kerja.`,
    rating: (value: string, count: string) =>
      `${value} di Google · ${count} ulasan`,
    call: "Telepon",
    route: "Rute ke toko",
    divisionsTitle: "Langsung ke divisi yang tepat",
    divisionsText:
      "Pilih lini layanan, pesan Anda langsung diteruskan ke orang yang menanganinya.",
    divisionMessage: (name: string) =>
      `saya mau bertanya tentang layanan ${name}.`,
    divisionField: "Kebutuhan saya:",
    divisionLabel: (name: string) => `Chat admin ${name} lewat WhatsApp`,
    chatAdmin: "Chat admin",
    locationTitle: "Datang ke toko",
    locationText:
      "Lihat contoh bahan, serahkan file, atau ambil pesanan langsung di toko kami.",
    hours: "Jam buka",
    channels: "Kanal kontak lain",
    phone: "Telepon",
    noPhone: "Nomor telepon belum diisi",
    companyEmail: "Email perusahaan",
    emailDetail: (email: string) => `${email} · PO, penawaran resmi & invoice`,
    noEmail: "Email belum diisi",
    instagramDetail: (username: string) => `@${username} · hasil cetak terbaru`,
    noInstagram: "Akun Instagram belum diisi",
    faqTitle: "Sebelum bertanya",
    moreTitle: "Masih ada pertanyaan?",
    moreText:
      "Ceritakan kebutuhan cetak Anda. Admin kami bantu memilih bahan, ukuran, dan cara cetak yang paling pas.",
    moreMessage: "saya mau bertanya.",
    chat: "Chat WhatsApp",
  },
  {
    metaTitle: "Contact & Location in Pasar Kemis, Tangerang",
    metaDescription:
      "Contact Mia Printing on WhatsApp, by phone or email, or visit the shop in Pasar Kemis, Tangerang. Ask for a price, get design advice, check your order.",
    eyebrow: "Contact",
    title: "What Would You Like to Print Today?",
    lead: "Choose what you need and the WhatsApp message is filled in for you.",
    replies: (time: string) =>
      ` Our admin usually replies within about ${time} during working hours.`,
    rating: (value: string, count: string) =>
      `${value} on Google · ${count} reviews`,
    call: "Call",
    route: "Directions to the shop",
    divisionsTitle: "Go straight to the right team",
    divisionsText:
      "Choose a service line, and your message goes straight to the person who handles it.",
    divisionMessage: (name: string) =>
      `I have a question about your ${name} service.`,
    divisionField: "What I need:",
    divisionLabel: (name: string) => `Chat with the ${name} admin on WhatsApp`,
    chatAdmin: "Chat with admin",
    locationTitle: "Visit the shop",
    locationText:
      "See material samples, hand over your file, or collect your order at our shop.",
    hours: "Opening hours",
    channels: "Other contact channels",
    phone: "Phone",
    noPhone: "Phone number not yet added",
    companyEmail: "Business email",
    emailDetail: (email: string) =>
      `${email} · POs, formal quotations & invoices`,
    noEmail: "Email not yet added",
    instagramDetail: (username: string) => `@${username} · our latest prints`,
    noInstagram: "Instagram account not yet added",
    faqTitle: "Before you ask",
    moreTitle: "Still have questions?",
    moreText:
      "Tell us what you need printed. Our admin will help you choose the material, size and printing method that suit it.",
    moreMessage: "I have a question.",
    chat: "Chat on WhatsApp",
  }
)

/** Metadata halaman Kontak dalam satu bahasa. */
export function contactMetadata(locale: Locale): Metadata {
  return pageMetadata({
    locale,
    title: TEXT[locale].metaTitle,
    description: TEXT[locale].metaDescription,
    paths: PAGES.contact,
  })
}

/**
 * Empat lini layanan (sama dengan `lib/service-lines.ts`). Warna ikonnya
 * mengikuti tinta cetak CMYK: cyan, magenta, kuning, dan hitam/putih.
 */
const DIVISIONS: {
  name: Localized
  products: Localized
  icon: LucideIcon
  tone: string
}[] = [
  {
    name: { id: "Digital Printing", en: "Digital Printing" },
    products: {
      id: "Spanduk & baliho, X-banner & roll up, stiker & label",
      en: "Banners & roadside banners, X-banners & roll-ups, stickers & labels",
    },
    icon: Printer,
    tone: "bg-cyan-400/15 text-cyan-300",
  },
  {
    name: { id: "Offset", en: "Offset Printing" },
    products: {
      id: "Brosur & flyer, kartu nama, kalender, kemasan, buku & company profile",
      en: "Brochures & flyers, business cards, calendars, packaging, books & company profiles",
    },
    icon: Layers,
    tone: "bg-fuchsia-400/15 text-fuchsia-300",
  },
  {
    name: { id: "Sablon", en: "Screen Printing" },
    products: {
      id: "Kaos & seragam, totebag & merchandise",
      en: "T-shirts & uniforms, tote bags & merchandise",
    },
    icon: Shirt,
    tone: "bg-yellow-400/15 text-yellow-300",
  },
  {
    name: { id: "Reklame", en: "Signage" },
    products: {
      id: "Neon box & huruf timbul, papan nama & billboard",
      en: "Neon boxes & 3D letters, signboards & billboards",
    },
    icon: Lightbulb,
    tone: "bg-white/10 text-white",
  },
]

export function ContactPage({ locale }: { locale: Locale }) {
  const text = TEXT[locale]
  const { phone, email, instagram, googleRating, openingHours, responseTime } =
    CONTACT
  const number = (value: number) => value.toLocaleString(INTL_LOCALE[locale])

  return (
    // Class `dark` memakai token warna mode gelap (seperti halaman
    // Produk) agar teks putih Navbar kaca tetap terbaca. `isolate` +
    // `overflow-clip` menahan cahaya dekoratif tetap di dalam halaman.
    // Sengaja `clip`, bukan `hidden`: elemen `overflow-hidden` masih bisa
    // ter-scroll oleh browser (mis. saat lompat ke #lokasi), sehingga isi
    // halaman bergeser ke samping.
    <main className="dark relative isolate flex flex-1 flex-col overflow-clip bg-background text-foreground">
      {/* Cahaya dekoratif cyan & magenta (warna tinta cetak), senada dengan Footer. */}
      <div
        aria-hidden
        className="absolute -top-40 left-[4%] -z-10 size-[34rem] rounded-full bg-cyan-500/15 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute top-[26rem] -right-24 -z-10 size-[32rem] rounded-full bg-fuchsia-500/10 blur-3xl"
      />

      {/* `pt-32` memberi ruang untuk Navbar yang mengambang (fixed). */}
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-20 px-4 pt-32 pb-24 sm:gap-24 sm:px-6">
        {/* 1. Hero: judul + pemilih keperluan WhatsApp. */}
        <section
          aria-labelledby="kontak-judul"
          className="grid items-start gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14"
        >
          <div className="flex flex-col gap-6 lg:pt-6">
            <div className="flex items-center gap-3.5">
              <CmykDots />
              <p className="text-sm font-medium tracking-widest text-muted-foreground uppercase">
                {text.eyebrow}
              </p>
            </div>
            <h1
              id="kontak-judul"
              className="font-heading text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl"
            >
              {text.title}
            </h1>
            <p className="max-w-xl text-lg text-pretty text-muted-foreground sm:text-xl">
              {text.lead}
              {responseTime && text.replies(responseTime[locale])}
            </p>

            {(openingHours || googleRating) && (
              <div className="flex flex-wrap gap-2.5">
                <OpenStatus />
                {googleRating && (
                  <a
                    href={googleRating.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-sm text-foreground/90 transition-colors outline-none hover:bg-white/10 focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    <Star
                      aria-hidden
                      className="size-4 fill-yellow-400 text-yellow-400"
                    />
                    {text.rating(
                      number(googleRating.value),
                      number(googleRating.count)
                    )}
                  </a>
                )}
              </div>
            )}

            {/* Jalur pendamping. `-ml-4` meratakan teks tombol transparan
                dengan teks di atasnya. */}
            <div className="-ml-4 flex flex-wrap gap-1">
              {phone && (
                <a href={phoneHref(phone)} className={ghostButtonClass}>
                  <Phone aria-hidden />
                  {text.call}
                </a>
              )}
              {email && (
                <a href={emailHref(email)} className={ghostButtonClass}>
                  <Mail aria-hidden />
                  Email
                </a>
              )}
              <a href={`#${LOCATION_ID[locale]}`} className={ghostButtonClass}>
                <MapPin aria-hidden />
                {text.route}
              </a>
            </div>
          </div>

          <IntentPicker />
        </section>

        {/* 2. Divisi: chat langsung per lini layanan. */}
        <section aria-labelledby="divisi-judul">
          <SectionHeading
            id="divisi-judul"
            title={text.divisionsTitle}
            description={text.divisionsText}
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {DIVISIONS.map(({ name, products, icon: Icon, tone }) => (
              <article
                key={name.id}
                className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-md"
              >
                <span
                  className={cn(
                    "flex size-12 items-center justify-center rounded-2xl",
                    tone
                  )}
                >
                  <Icon aria-hidden className="size-6" />
                </span>
                <div>
                  <h3 className="font-heading text-xl font-bold">
                    {name[locale]}
                  </h3>
                  <p className="mt-1.5 text-[0.9375rem] text-pretty text-muted-foreground">
                    {products[locale]}
                  </p>
                </div>
                <a
                  href={whatsappHref(
                    whatsappMessage(locale, text.divisionMessage(name[locale]), [
                      text.divisionField,
                    ])
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={text.divisionLabel(name[locale])}
                  className={cn(glassButtonClass, "mt-auto self-start")}
                >
                  <WhatsAppIcon className="size-4.5 text-[#25D366]" />
                  {text.chatAdmin}
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* 3. Lokasi: peta + jam buka + kanal lain. `scroll-mt-28` agar
            judulnya tidak tertutup Navbar saat dibuka lewat link #lokasi. */}
        <section
          id={LOCATION_ID[locale]}
          aria-labelledby="lokasi-judul"
          className="scroll-mt-28"
        >
          <SectionHeading
            id="lokasi-judul"
            title={text.locationTitle}
            description={text.locationText}
          />
          <div className="mt-8 grid gap-4 lg:grid-cols-[1.6fr_1fr]">
            <MapCard />

            <div className="flex flex-col gap-4">
              <article className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-md">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-heading text-xl font-bold">
                    {text.hours}
                  </h3>
                  <OpenStatus compact />
                </div>
                <OpeningHoursTable className="mt-2" />
              </article>

              <article
                aria-label={text.channels}
                className="rounded-3xl border border-white/10 bg-white/5 p-2.5 backdrop-blur-md"
              >
                <ChannelRow
                  icon={Phone}
                  title={text.phone}
                  detail={phone?.display ?? text.noPhone}
                  href={phone ? phoneHref(phone) : null}
                />
                <ChannelRow
                  icon={Mail}
                  title={text.companyEmail}
                  detail={email ? text.emailDetail(email) : text.noEmail}
                  href={email ? emailHref(email) : null}
                  tone="bg-fuchsia-400/15 text-fuchsia-300"
                />
                <ChannelRow
                  icon={Camera}
                  title="Instagram"
                  detail={
                    instagram
                      ? text.instagramDetail(instagram)
                      : text.noInstagram
                  }
                  href={instagram ? instagramHref(instagram) : null}
                  external
                  tone="bg-yellow-400/15 text-yellow-300"
                />
              </article>
            </div>
          </div>
        </section>

        {/* 4. Pertanyaan umum + ajakan chat (CTA utama diulang di akhir halaman). */}
        <section
          aria-labelledby="faq-judul"
          className="grid items-start gap-4 lg:grid-cols-[1.4fr_1fr]"
        >
          <div className="rounded-3xl border border-white/10 bg-white/5 px-6 pt-6 pb-2 backdrop-blur-md sm:px-7 sm:pt-7">
            <h2
              id="faq-judul"
              className="font-heading text-2xl font-bold tracking-tight"
            >
              {text.faqTitle}
            </h2>
            <div className="mt-2 divide-y divide-white/10">
              {/* Tanya jawab umum dari `content/faq.tsx` (sama dengan Beranda).
                  Item pertama terbuka secara default. */}
              {GENERAL_FAQ[locale].map(({ question, answer }, index) => (
                // `<details>` bawaan browser: bisa dibuka-tutup tanpa JavaScript.
                <details key={question} open={index === 0} className="group">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-lg py-4 font-medium outline-none focus-visible:ring-3 focus-visible:ring-ring/50 [&::-webkit-details-marker]:hidden">
                    {question}
                    <ChevronDown
                      aria-hidden
                      className="size-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180 motion-reduce:transition-none"
                    />
                  </summary>
                  <p className="pr-8 pb-5 text-[0.9375rem] text-pretty text-muted-foreground">
                    {answer}
                  </p>
                </details>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-[#25D366]/25 bg-[#25D366]/5 p-6 sm:p-7">
            <h2 className="font-heading text-2xl font-bold tracking-tight">
              {text.moreTitle}
            </h2>
            <p className="mt-3 text-pretty text-muted-foreground">
              {text.moreText}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <a
                href={whatsappHref(whatsappMessage(locale, text.moreMessage))}
                target="_blank"
                rel="noopener noreferrer"
                className={whatsappButtonClass}
              >
                <WhatsAppIcon className="size-5" />
                {text.chat}
              </a>
              {phone && (
                <a href={phoneHref(phone)} className={ghostButtonClass}>
                  <Phone aria-hidden />
                  {text.call}
                </a>
              )}
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}

/** Empat titik warna tinta cetak (cyan, magenta, kuning, putih) sebagai aksen. */
function CmykDots() {
  return (
    <span aria-hidden className="flex gap-1.5">
      {["bg-cyan-400", "bg-fuchsia-400", "bg-yellow-400", "bg-white"].map(
        (color) => (
          <span key={color} className={cn("size-2 rounded-full", color)} />
        )
      )}
    </span>
  )
}

/** Judul + deskripsi singkat di awal setiap bagian halaman. */
function SectionHeading({
  id,
  title,
  description,
}: {
  id: string
  title: string
  description: string
}) {
  return (
    <div className="max-w-2xl">
      <h2
        id={id}
        className="font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl"
      >
        {title}
      </h2>
      <p className="mt-3 text-lg text-pretty text-muted-foreground">
        {description}
      </p>
    </div>
  )
}

/**
 * Satu baris kanal kontak (ikon, judul, detail). Menjadi link bila `href`
 * ada; bila datanya belum diisi, tampil sebagai teks biasa.
 *
 * @param external - Buka di tab baru (untuk situs luar seperti Instagram).
 * @param tone - Class warna latar & ikon.
 */
function ChannelRow({
  icon: Icon,
  title,
  detail,
  href,
  external = false,
  tone = "bg-white/10 text-white",
}: {
  icon: LucideIcon
  title: string
  detail: string
  href: string | null
  external?: boolean
  tone?: string
}) {
  const content = (
    <>
      <span
        className={cn(
          "flex size-11 shrink-0 items-center justify-center rounded-xl",
          tone
        )}
      >
        <Icon aria-hidden className="size-5" />
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="font-medium">{title}</span>
        <span className="text-sm text-pretty break-words text-muted-foreground">
          {detail}
        </span>
      </span>
      {href && (
        <ArrowRight
          aria-hidden
          className="size-4.5 shrink-0 text-muted-foreground transition-transform group-hover/row:translate-x-0.5"
        />
      )}
    </>
  )
  const rowClass = "flex min-h-16 items-center gap-3.5 rounded-2xl px-3 py-2.5"

  if (!href) return <div className={rowClass}>{content}</div>

  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        rowClass,
        "group/row transition-colors outline-none hover:bg-white/5 focus-visible:ring-3 focus-visible:ring-ring/50"
      )}
    >
      {content}
    </a>
  )
}

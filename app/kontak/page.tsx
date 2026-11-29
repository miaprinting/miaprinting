/**
 * Halaman Kontak (route `/kontak`).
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
import type { ReactNode } from "react"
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
import {
  CONTACT,
  emailHref,
  instagramHref,
  phoneHref,
  whatsappHref,
} from "@/lib/contact"
import { groupOpeningHours, SCHEMA_ORG_DAYS } from "@/lib/opening-hours"
import { cn } from "@/lib/utils"

/** Deskripsi singkat usaha, untuk data terstruktur (schema.org). */
const BUSINESS_DESCRIPTION =
  "Digital printing, offset, sablon, hingga reklame untuk perusahaan maupun personal."

export const metadata: Metadata = {
  title: "Kontak | Mia Printing",
  description:
    "Hubungi Mia Printing lewat WhatsApp, telepon, atau email, atau datang langsung ke toko. Minta harga, konsultasi desain, dan cek status pesanan cetak Anda.",
}

/**
 * Empat lini layanan (sama dengan Footer & Portofolio). Warna ikonnya
 * mengikuti tinta cetak CMYK: cyan, magenta, kuning, dan hitam/putih.
 */
const DIVISIONS: {
  name: string
  products: string
  icon: LucideIcon
  tone: string
}[] = [
  {
    name: "Digital Printing",
    products: "Spanduk & baliho, X-banner & roll up, stiker & label",
    icon: Printer,
    tone: "bg-cyan-400/15 text-cyan-300",
  },
  {
    name: "Offset",
    products:
      "Brosur & flyer, kartu nama, kalender, kemasan, buku & company profile",
    icon: Layers,
    tone: "bg-fuchsia-400/15 text-fuchsia-300",
  },
  {
    name: "Sablon",
    products: "Kaos & seragam, totebag & merchandise",
    icon: Shirt,
    tone: "bg-yellow-400/15 text-yellow-300",
  },
  {
    name: "Reklame",
    products: "Neon box & huruf timbul, papan nama & billboard",
    icon: Lightbulb,
    tone: "bg-white/10 text-white",
  },
]

/**
 * Pertanyaan yang sering diajukan. Item pertama terbuka secara default.
 *
 * TODO: sesuaikan jawaban dengan kebijakan Mia Printing (format file yang
 * diterima, layanan cetak kilat, dan minimal pemesanan).
 */
const FAQ: { question: string; answer: ReactNode }[] = [
  {
    question: "Format file apa yang diterima?",
    answer: (
      <>
        PDF, CDR, AI, PSD, atau JPG/PNG resolusi tinggi. Lewat WhatsApp, kirim
        sebagai{" "}
        <strong className="font-semibold text-foreground">Dokumen</strong>{" "}
        (bukan Foto) agar kualitasnya tidak turun. File berukuran besar bisa
        dikirim lewat link Google Drive.
      </>
    ),
  },
  {
    question: "Bisa selesai hari ini?",
    answer:
      "Tergantung jenis produk dan antrean produksi. Sebutkan tanggal dibutuhkan saat chat, admin akan memastikan jadwalnya.",
  },
  {
    question: "Berapa minimal pemesanan?",
    answer:
      "Berbeda untuk setiap produk. Cetak digital cocok untuk jumlah sedikit, sedangkan offset lebih hemat untuk jumlah banyak. Sebutkan perkiraan jumlah saat chat agar admin bisa menyarankan cara cetak yang paling hemat.",
  },
]

/**
 * Data terstruktur LocalBusiness (schema.org) agar mesin pencari memahami
 * nama, alamat, telepon, dan jam buka toko.
 *
 * Hanya dibuat bila alamat sudah diisi, karena Google mensyaratkan nama +
 * alamat. Rating Google sengaja tidak dimasukkan: ulasan dari pihak ketiga
 * tidak boleh ditandai sebagai rating milik sendiri.
 */
function getLocalBusinessJsonLd() {
  const { name, address, phone, whatsapp, email, instagram, maps, openingHours } =
    CONTACT
  if (!address) return null

  const telephone = phone ?? whatsapp

  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name,
    description: BUSINESS_DESCRIPTION,
    address: {
      "@type": "PostalAddress",
      streetAddress: address.street,
      addressLocality: address.city,
      addressRegion: address.region,
      postalCode: address.postalCode,
      addressCountry: "ID",
    },
    ...(telephone ? { telephone: `+${telephone.number}` } : {}),
    ...(email ? { email } : {}),
    ...(maps.url ? { hasMap: maps.url } : {}),
    ...(maps.geo ? { geo: { "@type": "GeoCoordinates", ...maps.geo } } : {}),
    ...(instagram ? { sameAs: [instagramHref(instagram)] } : {}),
    ...(openingHours
      ? {
          openingHoursSpecification: groupOpeningHours(
            openingHours.days
          ).flatMap(({ days, hours }) =>
            hours
              ? [
                  {
                    "@type": "OpeningHoursSpecification",
                    dayOfWeek: days.map((day) => SCHEMA_ORG_DAYS[day]),
                    opens: hours.open,
                    closes: hours.close,
                  },
                ]
              : []
          ),
        }
      : {}),
  }
}

export default function KontakPage() {
  const { phone, email, instagram, googleRating, openingHours, responseTime } =
    CONTACT
  const jsonLd = getLocalBusinessJsonLd()

  return (
    // Class `dark` memakai token warna mode gelap (seperti halaman
    // Portofolio) agar teks putih Navbar kaca tetap terbaca. `isolate` +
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
                Kontak
              </p>
            </div>
            <h1
              id="kontak-judul"
              className="font-heading text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl"
            >
              Mau Cetak Apa Hari Ini?
            </h1>
            <p className="max-w-xl text-lg text-pretty text-muted-foreground sm:text-xl">
              Pilih keperluan Anda dan pesan WhatsApp langsung terisi rapi.
              {responseTime &&
                ` Admin kami membalas sekitar ${responseTime} pada jam kerja.`}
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
                    {googleRating.value.toLocaleString("id-ID")} di Google ·{" "}
                    {googleRating.count.toLocaleString("id-ID")} ulasan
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
                  Telepon
                </a>
              )}
              {email && (
                <a href={emailHref(email)} className={ghostButtonClass}>
                  <Mail aria-hidden />
                  Email
                </a>
              )}
              <a href="#lokasi" className={ghostButtonClass}>
                <MapPin aria-hidden />
                Rute ke toko
              </a>
            </div>
          </div>

          <IntentPicker />
        </section>

        {/* 2. Divisi: chat langsung per lini layanan. */}
        <section aria-labelledby="divisi-judul">
          <SectionHeading
            id="divisi-judul"
            title="Langsung ke divisi yang tepat"
            description="Pilih lini layanan, pesan Anda langsung diteruskan ke orang yang menanganinya."
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {DIVISIONS.map(({ name, products, icon: Icon, tone }) => (
              <article
                key={name}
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
                  <h3 className="font-heading text-xl font-bold">{name}</h3>
                  <p className="mt-1.5 text-[0.9375rem] text-pretty text-muted-foreground">
                    {products}
                  </p>
                </div>
                <a
                  href={whatsappHref(
                    `Halo ${CONTACT.name}, saya mau bertanya tentang layanan ${name}.\n\nKebutuhan saya:`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Chat admin ${name} lewat WhatsApp`}
                  className={cn(glassButtonClass, "mt-auto self-start")}
                >
                  <WhatsAppIcon className="size-4.5 text-[#25D366]" />
                  Chat admin
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* 3. Lokasi: peta + jam buka + kanal lain. `scroll-mt-28` agar
            judulnya tidak tertutup Navbar saat dibuka lewat link #lokasi. */}
        <section
          id="lokasi"
          aria-labelledby="lokasi-judul"
          className="scroll-mt-28"
        >
          <SectionHeading
            id="lokasi-judul"
            title="Datang ke toko"
            description="Lihat contoh bahan, serahkan file, atau ambil pesanan langsung di toko kami."
          />
          <div className="mt-8 grid gap-4 lg:grid-cols-[1.6fr_1fr]">
            <MapCard />

            <div className="flex flex-col gap-4">
              <article className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-md">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-heading text-xl font-bold">Jam buka</h3>
                  <OpenStatus compact />
                </div>
                <OpeningHoursTable className="mt-2" />
              </article>

              <article
                aria-label="Kanal kontak lain"
                className="rounded-3xl border border-white/10 bg-white/5 p-2.5 backdrop-blur-md"
              >
                <ChannelRow
                  icon={Phone}
                  title="Telepon"
                  detail={phone?.display ?? "Nomor telepon belum diisi"}
                  href={phone ? phoneHref(phone) : null}
                />
                <ChannelRow
                  icon={Mail}
                  title="Email perusahaan"
                  detail={
                    email
                      ? `${email} · PO, penawaran resmi & invoice`
                      : "Email belum diisi"
                  }
                  href={email ? emailHref(email) : null}
                  tone="bg-fuchsia-400/15 text-fuchsia-300"
                />
                <ChannelRow
                  icon={Camera}
                  title="Instagram"
                  detail={
                    instagram
                      ? `@${instagram} · hasil cetak terbaru`
                      : "Akun Instagram belum diisi"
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
              Sebelum bertanya
            </h2>
            <div className="mt-2 divide-y divide-white/10">
              {FAQ.map(({ question, answer }, index) => (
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
              Masih ada pertanyaan?
            </h2>
            <p className="mt-3 text-pretty text-muted-foreground">
              Ceritakan kebutuhan cetak Anda. Admin kami bantu memilih bahan,
              ukuran, dan cara cetak yang paling pas.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <a
                href={whatsappHref(`Halo ${CONTACT.name}, saya mau bertanya.`)}
                target="_blank"
                rel="noopener noreferrer"
                className={whatsappButtonClass}
              >
                <WhatsAppIcon className="size-5" />
                Chat WhatsApp
              </a>
              {phone && (
                <a href={phoneHref(phone)} className={ghostButtonClass}>
                  <Phone aria-hidden />
                  Telepon
                </a>
              )}
            </div>
          </div>
        </section>
      </div>

      {/* Data terstruktur untuk SEO lokal. `<` di-escape agar aman dari XSS
          (rekomendasi panduan JSON-LD Next.js). */}
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      )}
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

/**
 * Halaman Beranda (`/` dan `/en`).
 *
 * Kerangka dari Konsep A "Chat & Cetak" (untuk UMKM & pembeli perorangan
 * yang membuka situs dari HP), ditambah blok "Siap jadi rekanan" dari
 * Konsep B dan "Musim cetak" dari Konsep C. Urutan isi:
 *   1. Hero + pemesan cepat WhatsApp.
 *   2. Empat janji layanan.
 *   3. Produk pilihan.
 *   4. Musim cetak.
 *   5. Cara pesan 4 langkah.
 *   6. Kirim file sendiri (Canva/HP).
 *   7. Hasil kerja nyata.
 *   8. Siap jadi rekanan (pembeli perusahaan).
 *   9. Kata pelanggan: tampil setelah ada testimoni atau rating Google.
 *   10. Tanya jawab.
 *   11. Lokasi, jam buka & ajakan chat.
 *
 * Hanya data yang pasti benar yang tampil. Harga & waktu pengerjaan
 * (`lib/products.ts`), batas pesan musim (`lib/seasons.ts`), legalitas &
 * pembayaran (`lib/company.ts`), dan testimoni (`lib/testimonials.ts`)
 * otomatis muncul setelah diisi.
 */
import type { Metadata } from "next"
import type { ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  ChevronDown,
  CircleCheck,
  Layers,
  MessageCircle,
  Phone,
  Quote,
  Star,
  Store,
  TriangleAlert,
  Wrench,
  type LucideIcon,
} from "lucide-react"

import { Hero } from "@/components/beranda/hero"
import { PartnerSection } from "@/components/beranda/partner-section"
import { SeasonCalendar } from "@/components/beranda/season-calendar"
import { SectionHeading } from "@/components/beranda/section-heading"
import {
  ghostButtonClass,
  whatsappButtonClass,
} from "@/components/kontak/button-styles"
import { MapCard } from "@/components/kontak/map-card"
import { OpenStatus } from "@/components/kontak/open-status"
import { OpeningHoursTable } from "@/components/kontak/opening-hours-table"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { GENERAL_FAQ, type FaqItem } from "@/content/faq"
import { articleFromIdSlug, articlePath } from "@/lib/articles"
import { COMPANY } from "@/lib/company"
import {
  CONTACT,
  phoneHref,
  whatsappHref,
  whatsappMessage,
} from "@/lib/contact"
import {
  HTML_LANG,
  INTL_LOCALE,
  localized,
  type Locale,
  type Localized,
} from "@/lib/i18n"
import { LOCATION_ID, PAGES } from "@/lib/navigation"
import { summarizeOpeningHours } from "@/lib/opening-hours"
import { FEATURED_PRODUCTS, getProduct, PRODUCTS } from "@/lib/products"
import { upcomingSeasons } from "@/lib/seasons"
import { serviceLineHref, type ServiceLineId } from "@/lib/service-lines"
import {
  baseOpenGraph,
  languageAlternates,
  ogImage,
  SITE_DESCRIPTION,
  SITE_TITLE,
} from "@/lib/site"
import { TESTIMONIALS } from "@/lib/testimonials"
import { cn } from "@/lib/utils"

/**
 * Judul & deskripsi beranda memakai default dari root layout; di sini hanya
 * ditambah URL canonical, tautan versi bahasa lain, dan Open Graph.
 */
export function homeMetadata(locale: Locale): Metadata {
  return {
    alternates: {
      canonical: PAGES.home[locale],
      languages: languageAlternates(PAGES.home),
    },
    openGraph: {
      ...baseOpenGraph(locale),
      title: SITE_TITLE[locale],
      description: SITE_DESCRIPTION[locale],
      url: PAGES.home[locale],
      images: ogImage(locale),
    },
  }
}

const TEXT = localized(
  {
    whyTitle: `Kenapa pesan di ${CONTACT.name}`,
    promises: {
      quantity: "Jumlah sedikit sampai ribuan",
      quantityText:
        "Cetak digital untuk jumlah sedikit, offset lebih hemat untuk jumlah banyak.",
      help: "Dibantu sampai siap cetak",
      helpText:
        "Admin membantu memilih bahan, ukuran, dan cara cetak yang paling pas.",
      pickup: "Ambil di toko",
      install: "Dipasang di lokasi",
      installText: "Huruf timbul LED dibuat dan dipasang langsung oleh tim kami.",
    },
    products: {
      eyebrow: "Produk",
      title: "Produk pilihan",
      description:
        "Yang paling umum untuk usaha dan acara. Kirim ukuran dan jumlahnya, admin menghitungkan harganya.",
      all: "Lihat semua produk",
      from: "mulai",
      ready: (time: string) => `Selesai ± ${time}`,
      ask: "Tanya harga",
      askLabel: (title: string) => `Tanya harga ${title} lewat WhatsApp`,
      message: (title: string) =>
        whatsappMessage("id", `saya mau tanya harga ${title.toLowerCase()}.`, [
          "Ukuran / jumlah:",
          "Bahan (bila tahu):",
          "Dibutuhkan tanggal:",
        ]),
    },
    steps: {
      eyebrow: "Cara pesan",
      title: "Empat langkah, semuanya lewat chat",
      description:
        "Tidak harus datang ke toko. Bila ingin melihat contoh bahan dulu, Anda tetap bisa mampir.",
      step: (number: number) => `Langkah ${number}: `,
      items: (area: string) => [
        {
          title: "Chat & kirim file",
          text: "Sebutkan produk, jumlah, dan tanggal dibutuhkan. Belum punya desain? Kirim ide atau contoh yang Anda suka.",
        },
        {
          title: "Terima harga & jadwal",
          text: "Admin membantu memilih bahan dan ukuran, lalu mengirim harga dan perkiraan selesai.",
        },
        {
          title: "Setujui, lalu dicetak",
          text: "Produksi dimulai setelah Anda setuju dengan harga dan desainnya.",
        },
        {
          title: "Ambil atau kami pasang",
          text: `Ambil pesanan di toko kami di ${area}. Untuk huruf timbul, tim kami yang memasang di lokasi.`,
        },
      ],
    },
    files: {
      eyebrow: "Kirim file",
      title: "Desain sendiri di Canva atau HP? Bisa langsung dicetak.",
      description:
        "Kirim file sebagai Dokumen, bukan Foto, agar kualitasnya tidak turun. File besar bisa lewat link Google Drive.",
      formatsLabel: "Format file yang diterima",
      drive: "Link Google Drive",
      checkTitle: "Sebelum mengirim, cek empat hal ini:",
      tips: [
        "Ukuran desain sama dengan ukuran cetak",
        "Foto dan logo tetap tajam saat diperbesar",
        "Teks penting tidak terlalu dekat tepi potong",
        "Warna di layar bisa sedikit berbeda dari hasil cetak",
      ],
      send: "Kirim file lewat WhatsApp",
      message: whatsappMessage("id", "saya mau kirim file untuk dicetak.", [
        "Produk:",
        "Ukuran:",
        "Jumlah:",
      ]),
    },
    works: {
      eyebrow: "Hasil kerja",
      title: "Foto pekerjaan kami, bukan foto katalog",
      description:
        "Dari stiker rambu untuk pabrik sampai huruf timbul LED yang kami pasang sendiri.",
      count: (count: number) =>
        `${count} jenis produk dari empat lini layanan.`,
      catalog: "Lihat katalog",
    },
    reviews: {
      eyebrow: "Ulasan",
      title: "Kata pelanggan kami",
      count: (count: string) => `dari ${count} ulasan di Google`,
    },
    faq: {
      eyebrow: "Tanya jawab",
      title: "Sebelum Anda bertanya",
      description:
        "Belum terjawab? Tanyakan langsung lewat WhatsApp, bertanya dulu tidak mengikat.",
    },
    location: {
      eyebrow: "Lokasi",
      title: "Mampir ke toko, atau cukup chat",
      description: (area: string) =>
        `${CONTACT.name} di ${area}. Lihat contoh bahan, serahkan file, atau ambil pesanan langsung di toko.`,
      hours: "Jam buka",
      ready: "Siap cetak?",
      readyText:
        "Ceritakan kebutuhan Anda. Admin membantu memilih bahan, ukuran, dan cara cetak yang paling hemat.",
      message: whatsappMessage("id", "saya mau bertanya soal cetak.", [
        "Kebutuhan saya:",
      ]),
      chat: "Chat WhatsApp",
      call: "Telepon",
    },
  },
  {
    whyTitle: `Why order from ${CONTACT.name}`,
    promises: {
      quantity: "From a few pieces to thousands",
      quantityText:
        "Digital printing for small quantities, offset is cheaper for large ones.",
      help: "Help until it is ready to print",
      helpText:
        "Our admin helps you choose the material, size and printing method that suit the job.",
      pickup: "Collect at the shop",
      install: "Installed on site",
      installText: "Our own team makes and installs 3D LED letters.",
    },
    products: {
      eyebrow: "Products",
      title: "Featured products",
      description:
        "The most common ones for businesses and events. Send the size and quantity, and our admin works out the price.",
      all: "See all products",
      from: "from",
      ready: (time: string) => `Ready in ± ${time}`,
      ask: "Ask for a price",
      askLabel: (title: string) => `Ask for a price for ${title} on WhatsApp`,
      // Nama produk di baris sendiri, supaya huruf besarnya tetap.
      message: (title: string) =>
        whatsappMessage("en", "I would like a price.", [
          `Product: ${title}`,
          "Size / quantity:",
          "Material (if known):",
          "Needed by:",
        ]),
    },
    steps: {
      eyebrow: "How to order",
      title: "Four steps, all by chat",
      description:
        "You do not have to come to the shop. If you would like to see material samples first, you are welcome to drop by.",
      step: (number: number) => `Step ${number}: `,
      items: (area: string) => [
        {
          title: "Chat & send your file",
          text: "Tell us the product, the quantity and the date you need it. No design yet? Send your idea or an example you like.",
        },
        {
          title: "Get a price & schedule",
          text: "Our admin helps you choose the material and size, then sends the price and an estimated finish date.",
        },
        {
          title: "Approve, then we print",
          text: "Production starts once you agree to the price and the design.",
        },
        {
          title: "Collect, or we install",
          text: `Collect your order at our shop in ${area}. For 3D letters, our team installs them on site.`,
        },
      ],
    },
    files: {
      eyebrow: "Send your file",
      title: "Designed it yourself in Canva or on your phone? We can print it.",
      description:
        "Send the file as a Document, not a Photo, so the quality does not drop. Large files can go through a Google Drive link.",
      formatsLabel: "Accepted file formats",
      drive: "Google Drive link",
      checkTitle: "Before sending, check these four things:",
      tips: [
        "The design is the same size as the print",
        "Photos and logos stay sharp when enlarged",
        "Important text is not too close to the trim edge",
        "Colours on screen can look slightly different in print",
      ],
      send: "Send a file on WhatsApp",
      message: whatsappMessage("en", "I would like to send a file for printing.", [
        "Product:",
        "Size:",
        "Quantity:",
      ]),
    },
    works: {
      eyebrow: "Our work",
      title: "Photos of our own work, not catalogue photos",
      description:
        "From safety sign stickers for factories to 3D LED letters we installed ourselves.",
      count: (count: number) =>
        `${count} kinds of products from four service lines.`,
      catalog: "See the catalogue",
    },
    reviews: {
      eyebrow: "Reviews",
      title: "What our customers say",
      count: (count: string) => `from ${count} reviews on Google`,
    },
    faq: {
      eyebrow: "FAQ",
      title: "Before you ask",
      description:
        "Still have a question? Ask us on WhatsApp. Asking first is no obligation.",
    },
    location: {
      eyebrow: "Location",
      title: "Drop by the shop, or just chat",
      description: (area: string) =>
        `${CONTACT.name} in ${area}. See material samples, hand over your file, or collect your order at the shop.`,
      hours: "Opening hours",
      ready: "Ready to print?",
      readyText:
        "Tell us what you need. Our admin helps you choose the material, size and the most economical way to print it.",
      message: whatsappMessage("en", "I have a question about printing.", [
        "What I need:",
      ]),
      chat: "Chat on WhatsApp",
      call: "Call",
    },
  }
)

/** Warna ikon empat janji layanan, mengikuti tinta CMYK. */
const PROMISE_TONES = [
  "bg-cyan-100 text-cyan-800",
  "bg-fuchsia-100 text-fuchsia-800",
  "bg-yellow-100 text-yellow-800",
  "bg-neutral-200 text-neutral-800",
]

/** Empat janji layanan di bawah hero. */
function getPromises(locale: Locale): {
  icon: LucideIcon
  title: string
  text: string
}[] {
  const text = TEXT[locale].promises
  const hours = CONTACT.openingHours
    ? summarizeOpeningHours(CONTACT.openingHours.days, locale)
    : null

  return [
    { icon: Layers, title: text.quantity, text: text.quantityText },
    { icon: MessageCircle, title: text.help, text: text.helpText },
    {
      icon: Store,
      title: text.pickup,
      text: [CONTACT.area, hours].filter(Boolean).join(" · "),
    },
    { icon: Wrench, title: text.install, text: text.installText },
  ]
}

/** Langkah pemesanan. Ketentuan DP ikut tampil setelah diisi di `lib/company.ts`. */
function getOrderSteps(locale: Locale): { title: string; text: string }[] {
  const steps = TEXT[locale].steps.items(CONTACT.area ?? "Tangerang")
  const deposit = COMPANY.downPayment?.[locale]
  return steps.map((step, index) =>
    index === 2 && deposit ? { ...step, text: `${step.text} ${deposit}` } : step
  )
}

/** Warna nomor langkah (cyan, magenta, kuning, hitam), kontras ≥ 4,5:1. */
const STEP_TONES = [
  "bg-cyan-700 text-white",
  "bg-fuchsia-600 text-white",
  "bg-yellow-400 text-neutral-950",
  "bg-neutral-900 text-white",
]

/** Format file yang diterima (sama dengan tanya jawab di `content/faq.tsx`). */
const FILE_FORMATS = ["PDF", "CDR", "AI", "PSD", "JPG / PNG"]

/**
 * Foto hasil kerja asli, dari katalog produk. Yang pertama tampil besar.
 * Kartu menautkan ke artikelnya (`article`, slug Indonesia) bila sudah ada
 * dalam bahasa halaman, atau ke lininya di halaman Produk.
 */
const WORKS: {
  product: string
  title: Localized
  detail: Localized
  alt: Localized
  article?: string
  line: ServiceLineId
}[] = [
  {
    product: "huruf-timbul",
    title: { id: "Huruf timbul LED", en: "3D LED letters" },
    detail: {
      id: "PT Global Inti Solusindo · dibuat & dipasang",
      en: "PT Global Inti Solusindo · made & installed",
    },
    alt: {
      id: "Huruf timbul LED hijau menyala berbentuk logo GIS dan tulisan PT. Global Inti Solusindo",
      en: "Green lit 3D LED letters forming the GIS logo and the name PT. Global Inti Solusindo",
    },
    article: "jasa-huruf-timbul-led-tangerang",
    line: "reklame",
  },
  {
    product: "neon-box",
    title: { id: "Neon box", en: "Neon box" },
    detail: {
      id: "Papan nama warung makan",
      en: "Sign for a small eatery",
    },
    alt: {
      id: "Neon box warung makan dengan tulisan merah dan hijau",
      en: "Neon box for a small eatery, with red and green lettering",
    },
    line: "reklame",
  },
  {
    product: "stiker",
    title: { id: "Stiker rambu K3", en: "K3 safety sign stickers" },
    detail: {
      id: "Cutting sticker · pesanan pabrik",
      en: "Cutting sticker · factory order",
    },
    alt: {
      id: "Tumpukan stiker rambu K3 bertuliskan WARNING dan NO SMOKING AREA",
      en: "A stack of K3 safety sign stickers reading WARNING and NO SMOKING AREA",
    },
    article: "jasa-cutting-sticker-tangerang",
    line: "digital-printing",
  },
  {
    product: "kaos",
    title: { id: "Sablon kaos", en: "T-shirt screen printing" },
    detail: { id: "Kaos custom satu warna", en: "Custom one-colour T-shirt" },
    alt: {
      id: "Kaos merah dengan sablon tulisan putih",
      en: "Red T-shirt with white screen-printed text",
    },
    line: "sablon",
  },
]

/** Link kartu hasil kerja: artikelnya bila ada, atau lininya di halaman Produk. */
function workHref(work: (typeof WORKS)[number], locale: Locale): string {
  const article = work.article && articleFromIdSlug(work.article, locale)
  return article ? articlePath(article) : serviceLineHref(work.line, locale)
}

/** Tanya jawab umum (sama dengan halaman Kontak) + pertanyaan khas Beranda. */
function getFaq(locale: Locale): FaqItem[] {
  const { email } = CONTACT
  const extra: Localized<FaqItem[]> = {
    id: [
      {
        question: "Bisa dibantu desain?",
        answer:
          "Bisa. Ceritakan ide Anda, lalu kirim logo dan contoh desain yang Anda suka lewat WhatsApp. Admin membantu menyiapkannya sampai siap dicetak.",
      },
      {
        question: "Bisa minta penawaran resmi dan invoice?",
        answer: email
          ? `Bisa. Untuk keperluan administrasi perusahaan, penawaran resmi dan invoice dikirim lewat email ${email}.`
          : "Bisa. Untuk keperluan administrasi perusahaan, penawaran resmi dan invoice bisa dikirim lewat WhatsApp.",
      },
      {
        question: "Bisa dipasang di lokasi?",
        answer:
          "Huruf timbul LED kami buat dan pasang langsung di lokasi Anda. Untuk neon box dan papan nama, sebutkan lokasi pemasangannya saat chat.",
      },
    ],
    en: [
      {
        question: "Can you help with the design?",
        answer:
          "Yes. Tell us your idea, then send your logo and examples of designs you like on WhatsApp. Our admin helps get it ready to print.",
      },
      {
        question: "Can I get a formal quotation and an invoice?",
        answer: email
          ? `Yes. For company paperwork, formal quotations and invoices are sent by email from ${email}.`
          : "Yes. For company paperwork, formal quotations and invoices can be sent on WhatsApp.",
      },
      {
        question: "Can you install on site?",
        answer:
          "We make 3D LED letters and install them at your location ourselves. For neon boxes and signboards, tell us where they will go when you chat.",
      },
    ],
  }
  return [...GENERAL_FAQ[locale], ...extra[locale]]
}

/**
 * @param locale - Bahasa halaman.
 */
export function HomePage({ locale }: { locale: Locale }) {
  const text = TEXT[locale]
  // Momen musim cetak saat ini + tiga berikutnya (lihat `revalidate` di
  // halaman Beranda).
  const seasons = upcomingSeasons(new Date(), 4)
  const { googleRating, phone } = CONTACT
  const showReviews = TESTIMONIALS.length > 0 || googleRating !== null
  const number = (value: number) => value.toLocaleString(INTL_LOCALE[locale])

  return (
    // `flex-1` membuat <main> mengisi sisa tinggi <body> (lihat `RootDocument`).
    <main className="flex flex-1 flex-col bg-white text-neutral-900">
      {/* 1. Hero + pemesan cepat. */}
      <Hero locale={locale} />

      {/* 2. Janji layanan: jawaban singkat atas keberatan paling umum. */}
      <section
        aria-labelledby="janji-judul"
        className="border-b border-neutral-200"
      >
        <h2 id="janji-judul" className="sr-only">
          {text.whyTitle}
        </h2>
        <ul className="mx-auto grid w-full max-w-6xl gap-x-8 gap-y-6 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          {getPromises(locale).map(({ icon: Icon, title, text: detail }, index) => (
            <li key={title} className="flex items-start gap-4">
              <span
                className={cn(
                  "flex size-11 shrink-0 items-center justify-center rounded-2xl",
                  PROMISE_TONES[index]
                )}
              >
                <Icon aria-hidden className="size-5" />
              </span>
              <div>
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-pretty text-neutral-600">
                  {detail}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* 3. Produk pilihan. Harga & waktu pengerjaan baru tampil setelah
          diisi di `lib/products.ts`. */}
      <section
        aria-labelledby="produk-judul"
        className="bg-neutral-50 py-16 sm:py-24"
      >
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              id="produk-judul"
              eyebrow={text.products.eyebrow}
              title={text.products.title}
              description={text.products.description}
            />
            <Link
              href={PAGES.products[locale]}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-sm font-semibold text-neutral-900 underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-cyan-500/40"
            >
              {text.products.all}
              <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>

          <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {FEATURED_PRODUCTS.map(({ id }) => {
              const product = getProduct(id)
              const title = product.title[locale]

              return (
                <li
                  key={product.id}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-neutral-900">
                    <Image
                      src={product.image}
                      alt={title}
                      fill
                      placeholder="blur"
                      sizes="(min-width: 1152px) 270px, (min-width: 1024px) 23vw, 50vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-4 sm:p-5">
                    <h3 className="font-heading text-lg font-bold">{title}</h3>
                    <p className="mt-1 text-sm text-pretty text-neutral-600">
                      {product.description[locale]}
                    </p>
                    {product.priceFrom && (
                      <p className="mt-2 text-sm text-neutral-700">
                        {text.products.from}{" "}
                        <span className="font-semibold text-neutral-900">
                          {product.priceFrom.amount}
                        </span>
                        {product.priceFrom.unit[locale]}
                      </p>
                    )}
                    {product.leadTime && (
                      <p className="mt-0.5 text-sm text-neutral-500">
                        {text.products.ready(product.leadTime[locale])}
                      </p>
                    )}
                    <a
                      href={whatsappHref(text.products.message(title))}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={text.products.askLabel(title)}
                      className="mt-auto inline-flex items-center gap-1.5 self-start rounded-sm pt-4 text-sm font-semibold text-emerald-700 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-emerald-500/40"
                    >
                      <WhatsAppIcon className="size-4" />
                      {text.products.ask}
                    </a>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* 4. Musim cetak (dari Konsep C). */}
      <SeasonCalendar locale={locale} seasons={seasons} />

      {/* 5. Cara pesan. */}
      <section
        aria-labelledby="cara-judul"
        className="bg-neutral-50 py-16 sm:py-24"
      >
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <SectionHeading
            id="cara-judul"
            eyebrow={text.steps.eyebrow}
            title={text.steps.title}
            description={text.steps.description}
          />
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {getOrderSteps(locale).map((step, index) => (
              <li
                key={step.title}
                className="flex flex-col gap-3 rounded-3xl border border-neutral-200 bg-white p-6"
              >
                <span
                  aria-hidden
                  className={cn(
                    "flex size-11 items-center justify-center rounded-2xl font-heading text-lg font-bold",
                    STEP_TONES[index % STEP_TONES.length]
                  )}
                >
                  {index + 1}
                </span>
                <h3 className="font-heading text-lg font-bold">
                  <span className="sr-only">{text.steps.step(index + 1)}</span>
                  {step.title}
                </h3>
                <p className="text-[0.9375rem] text-pretty text-neutral-600">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. Kirim file sendiri (Canva/HP). */}
      <section aria-labelledby="file-judul" className="py-16 sm:py-24">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              id="file-judul"
              eyebrow={text.files.eyebrow}
              title={text.files.title}
              description={text.files.description}
            />
            <ul
              aria-label={text.files.formatsLabel}
              className="mt-6 flex flex-wrap gap-2"
            >
              {[...FILE_FORMATS, text.files.drive].map((format) => (
                <li
                  key={format}
                  className="rounded-full border border-neutral-300 bg-white px-3 py-1 font-mono text-[0.8125rem] text-neutral-700"
                >
                  {format}
                </li>
              ))}
            </ul>
            <p className="mt-7 font-semibold">{text.files.checkTitle}</p>
            <ul className="mt-3 flex flex-col gap-3">
              {text.files.tips.map((tip) => (
                <li key={tip} className="flex items-start gap-3">
                  <CircleCheck
                    aria-hidden
                    className="mt-0.5 size-5 shrink-0 text-emerald-600"
                  />
                  <span className="text-pretty text-neutral-700">{tip}</span>
                </li>
              ))}
            </ul>
            <a
              href={whatsappHref(text.files.message)}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(whatsappButtonClass, "mt-8")}
            >
              <WhatsAppIcon className="size-5" />
              {text.files.send}
            </a>
          </div>

          <FileTipsCard locale={locale} />
        </div>
      </section>

      {/* 7. Hasil kerja nyata. Latar gelap agar foto lebih menonjol. */}
      <section
        aria-labelledby="karya-judul"
        className="dark bg-neutral-950 py-16 text-foreground sm:py-24"
      >
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <SectionHeading
            id="karya-judul"
            eyebrow={text.works.eyebrow}
            title={text.works.title}
            description={text.works.description}
            dark
          />
          {/* Mulai `lg`: foto pertama 2 × 2, sisanya mengisi kolom kanan,
              dan satu kotak tautan katalog menutup grid. */}
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
            {WORKS.map((work, index) => (
              <li
                key={work.product}
                className={cn(
                  "group relative overflow-hidden rounded-3xl border border-white/10",
                  index === 0
                    ? "aspect-video sm:col-span-2 lg:row-span-2 lg:aspect-auto"
                    : "aspect-[4/3]"
                )}
              >
                <Image
                  src={getProduct(work.product).image}
                  alt={work.alt[locale]}
                  fill
                  placeholder="blur"
                  sizes={
                    index === 0
                      ? "(min-width: 1024px) 560px, 100vw"
                      : "(min-width: 1024px) 270px, (min-width: 640px) 50vw, 100vw"
                  }
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
                />
                <Link
                  href={workHref(work, locale)}
                  className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-black/85 via-black/30 to-transparent p-5 outline-none focus-visible:ring-3 focus-visible:ring-white/60 focus-visible:ring-inset"
                >
                  <span className="font-heading text-lg font-bold text-white">
                    {work.title[locale]}
                  </span>
                  <span className="text-sm text-white/75">
                    {work.detail[locale]}
                  </span>
                </Link>
              </li>
            ))}
            <li className="flex flex-col justify-between gap-6 rounded-3xl border border-white/10 bg-white/5 p-6">
              <p className="font-heading text-lg font-bold text-pretty">
                {text.works.count(PRODUCTS.length)}
              </p>
              <Link
                href={PAGES.products[locale]}
                className="inline-flex items-center gap-1.5 self-start rounded-sm font-semibold underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-white/50"
              >
                {text.works.catalog}
                <ArrowRight aria-hidden className="size-4" />
              </Link>
            </li>
          </ul>
        </div>
      </section>

      {/* 8. Siap jadi rekanan (dari Konsep B). */}
      <PartnerSection locale={locale} />

      {/* 9. Kata pelanggan. Tampil setelah testimoni (`lib/testimonials.ts`)
          atau rating Google (`lib/contact.ts`) diisi. */}
      {showReviews && (
        <section
          aria-labelledby="ulasan-judul"
          className="bg-neutral-50 py-16 sm:py-24"
        >
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeading
                id="ulasan-judul"
                eyebrow={text.reviews.eyebrow}
                title={text.reviews.title}
              />
              {googleRating && (
                <a
                  href={googleRating.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 rounded-3xl border border-neutral-200 bg-white px-6 py-5 transition-colors outline-none hover:border-neutral-300 focus-visible:ring-3 focus-visible:ring-cyan-500/40"
                >
                  <span className="flex items-center gap-3">
                    <span className="font-heading text-4xl font-bold">
                      {number(googleRating.value)}
                    </span>
                    <Star
                      aria-hidden
                      className="size-6 fill-yellow-400 text-yellow-400"
                    />
                  </span>
                  <span className="mt-1 block text-sm text-neutral-600">
                    {text.reviews.count(number(googleRating.count))}
                  </span>
                </a>
              )}
            </div>

            {TESTIMONIALS.length > 0 && (
              <ul className="mt-10 grid gap-4 md:grid-cols-3">
                {TESTIMONIALS.map((item) => (
                  <li
                    key={`${item.name}-${item.quote}`}
                    className="flex flex-col rounded-3xl border border-neutral-200 bg-white p-6"
                  >
                    <Quote aria-hidden className="size-7 text-fuchsia-500" />
                    {/* Kutipan tampil dalam bahasa aslinya. */}
                    <blockquote
                      lang={HTML_LANG[item.quoteLang ?? "id"]}
                      className="mt-4 flex-1 text-pretty text-neutral-800"
                    >
                      “{item.quote}”
                    </blockquote>
                    <p className="mt-6 text-sm">
                      <span className="font-semibold">{item.name}</span>
                      <span className="block text-neutral-500">
                        {[item.role[locale], item.product?.[locale]]
                          .filter(Boolean)
                          .join(" · ")}
                      </span>
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}

      {/* 10. Tanya jawab. */}
      <section
        aria-labelledby="faq-judul"
        className={cn("py-16 sm:py-24", !showReviews && "bg-neutral-50")}
      >
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <SectionHeading
            id="faq-judul"
            eyebrow={text.faq.eyebrow}
            title={text.faq.title}
            description={text.faq.description}
          />
          <div className="divide-y divide-neutral-200 rounded-3xl border border-neutral-200 bg-white px-6">
            {getFaq(locale).map(({ question, answer }, index) => (
              // `<details>` bawaan browser: bisa dibuka-tutup tanpa JavaScript.
              <details key={question} open={index === 0} className="group">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-lg py-4 font-semibold outline-none focus-visible:ring-3 focus-visible:ring-cyan-500/40 [&::-webkit-details-marker]:hidden">
                  {question}
                  <ChevronDown
                    aria-hidden
                    className="size-5 shrink-0 text-neutral-500 transition-transform group-open:rotate-180 motion-reduce:transition-none"
                  />
                </summary>
                <p className="pr-8 pb-5 text-[0.9375rem] text-pretty text-neutral-600">
                  {answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Lokasi, jam buka & ajakan chat. Latar gelap: komponen peta dan
          jam buka dari halaman Kontak dirancang untuk latar gelap. */}
      <section
        id={LOCATION_ID[locale]}
        aria-labelledby="lokasi-judul"
        className="dark relative isolate scroll-mt-28 overflow-clip bg-neutral-950 py-16 text-foreground sm:py-24"
      >
        <div
          aria-hidden
          className="absolute -top-40 left-[6%] -z-10 size-[30rem] rounded-full bg-cyan-500/15 blur-3xl"
        />
        <div
          aria-hidden
          className="absolute -right-24 bottom-0 -z-10 size-[28rem] rounded-full bg-fuchsia-500/10 blur-3xl"
        />
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <SectionHeading
            id="lokasi-judul"
            eyebrow={text.location.eyebrow}
            title={text.location.title}
            description={text.location.description(CONTACT.area ?? "Tangerang")}
            dark
          />
          <div className="mt-10 grid gap-4 lg:grid-cols-[1.5fr_1fr]">
            <MapCard />
            <div className="flex flex-col gap-4">
              <article className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-md">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-heading text-xl font-bold">
                    {text.location.hours}
                  </h3>
                  <OpenStatus compact />
                </div>
                <OpeningHoursTable className="mt-2" />
              </article>
              <article className="flex flex-1 flex-col rounded-3xl border border-[#25D366]/25 bg-[#25D366]/5 p-6">
                <h3 className="font-heading text-xl font-bold">
                  {text.location.ready}
                </h3>
                <p className="mt-2 text-pretty text-muted-foreground">
                  {text.location.readyText}
                </p>
                <div className="mt-auto flex flex-wrap gap-2 pt-6">
                  <a
                    href={whatsappHref(text.location.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={whatsappButtonClass}
                  >
                    <WhatsAppIcon className="size-5" />
                    {text.location.chat}
                  </a>
                  {phone && (
                    <a href={phoneHref(phone)} className={ghostButtonClass}>
                      <Phone aria-hidden />
                      {text.location.call}
                    </a>
                  )}
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

/** Teks contoh pengecekan file. */
const FILE_CHECK = localized(
  {
    eyebrow: "Contoh pengecekan",
    file: "spanduk-promo.pdf",
    product: "Spanduk 3 × 1 m",
    ok: "Sesuai: ",
    fix: "Perlu diperbaiki: ",
    rows: [
      {
        ok: true,
        label: "Ukuran",
        text: "Desain 300 × 100 cm, sama dengan ukuran pesanan",
      },
      {
        ok: true,
        label: "Resolusi",
        text: "Logo tetap tajam dilihat dari jarak 2 meter",
      },
      {
        ok: false,
        label: "Tepi potong",
        text: "Nomor WhatsApp terlalu dekat tepi: geser ±3 cm ke dalam",
      },
      {
        ok: true,
        label: "Warna",
        text: "Merah di layar tampak sedikit lebih gelap saat dicetak",
      },
    ],
    caption:
      "Ragu dengan file Anda? Kirim saja, admin kami bantu cek sebelum dicetak.",
  },
  {
    eyebrow: "Example check",
    file: "promo-banner.pdf",
    product: "Banner 3 × 1 m",
    ok: "OK: ",
    fix: "Needs fixing: ",
    rows: [
      {
        ok: true,
        label: "Size",
        text: "Design is 300 × 100 cm, the same as the order",
      },
      {
        ok: true,
        label: "Resolution",
        text: "The logo stays sharp seen from 2 metres away",
      },
      {
        ok: false,
        label: "Trim edge",
        text: "The WhatsApp number is too close to the edge: move it ±3 cm inwards",
      },
      {
        ok: true,
        label: "Colour",
        text: "The red on screen prints slightly darker",
      },
    ],
    caption:
      "Not sure about your file? Send it anyway, and our admin will check it before printing.",
  }
)

/**
 * Contoh pengecekan file untuk pesanan spanduk 3 × 1 m: menggambarkan saran
 * di sebelahnya, bukan data pesanan nyata.
 */
function FileTipsCard({ locale }: { locale: Locale }) {
  const text = FILE_CHECK[locale]
  const rows: { ok: boolean; label: string; text: ReactNode }[] = text.rows

  return (
    <figure className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-xl shadow-neutral-900/5 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-dashed border-neutral-300 pb-5">
        <div>
          <p className="font-mono text-xs tracking-widest text-neutral-500 uppercase">
            {text.eyebrow}
          </p>
          <p className="mt-1 font-heading text-lg font-bold">{text.file}</p>
        </div>
        <span className="rounded-full bg-neutral-100 px-3 py-1 text-sm font-medium text-neutral-700">
          {text.product}
        </span>
      </div>
      <ul className="divide-y divide-neutral-100">
        {rows.map((row) => (
          <li key={row.label} className="flex items-start gap-3 py-4">
            {row.ok ? (
              <CircleCheck
                aria-hidden
                className="mt-0.5 size-5 shrink-0 text-emerald-600"
              />
            ) : (
              <TriangleAlert
                aria-hidden
                className="mt-0.5 size-5 shrink-0 text-amber-500"
              />
            )}
            <span className="text-[0.9375rem]">
              <span className="sr-only">{row.ok ? text.ok : text.fix}</span>
              <span className="font-semibold">{row.label}</span>
              <span className="block text-pretty text-neutral-600">
                {row.text}
              </span>
            </span>
          </li>
        ))}
      </ul>
      <figcaption className="mt-2 rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-pretty text-emerald-900">
        {text.caption}
      </figcaption>
    </figure>
  )
}

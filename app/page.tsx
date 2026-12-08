/**
 * Halaman Beranda (route `/`).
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
import { COMPANY } from "@/lib/company"
import {
  CONTACT,
  phoneHref,
  whatsappHref,
  whatsappMessage,
} from "@/lib/contact"
import { summarizeOpeningHours } from "@/lib/opening-hours"
import { FEATURED_PRODUCTS, getProduct, PRODUCTS } from "@/lib/products"
import { upcomingSeasons } from "@/lib/seasons"
import {
  BASE_OPEN_GRAPH,
  SITE_DESCRIPTION,
  SITE_TITLE,
} from "@/lib/site"
import { TESTIMONIALS } from "@/lib/testimonials"
import { cn } from "@/lib/utils"

/**
 * Judul & deskripsi beranda memakai default dari root layout; di sini hanya
 * ditambah URL canonical dan URL Open Graph.
 */
export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    ...BASE_OPEN_GRAPH,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: "/",
  },
}

/**
 * Halaman dirender statis, lalu dibuat ulang paling lambat sehari sekali
 * (detik), agar blok "Musim cetak" yang dihitung dari tanggal hari ini tetap
 * tepat tanpa perlu deploy ulang.
 */
export const revalidate = 86400

/** Ringkasan jam buka, mis. "Senin – Sabtu 08.00 – 20.00, Minggu Tutup". */
const HOURS = CONTACT.openingHours
  ? summarizeOpeningHours(CONTACT.openingHours.days)
  : null

/** Empat janji layanan di bawah hero. Warna ikon mengikuti tinta CMYK. */
const PROMISES: {
  icon: LucideIcon
  title: string
  text: string
  tone: string
}[] = [
  {
    icon: Layers,
    title: "Jumlah sedikit sampai ribuan",
    text: "Cetak digital untuk jumlah sedikit, offset lebih hemat untuk jumlah banyak.",
    tone: "bg-cyan-100 text-cyan-800",
  },
  {
    icon: MessageCircle,
    title: "Dibantu sampai siap cetak",
    text: "Admin membantu memilih bahan, ukuran, dan cara cetak yang paling pas.",
    tone: "bg-fuchsia-100 text-fuchsia-800",
  },
  {
    icon: Store,
    title: "Ambil di toko",
    text: [CONTACT.area, HOURS].filter(Boolean).join(" · "),
    tone: "bg-yellow-100 text-yellow-800",
  },
  {
    icon: Wrench,
    title: "Dipasang di lokasi",
    text: "Huruf timbul LED dibuat dan dipasang langsung oleh tim kami.",
    tone: "bg-neutral-200 text-neutral-800",
  },
]

/** Langkah pemesanan. Ketentuan DP ikut tampil setelah diisi di `lib/company.ts`. */
const ORDER_STEPS: { title: string; text: string }[] = [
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
    text: [
      "Produksi dimulai setelah Anda setuju dengan harga dan desainnya.",
      COMPANY.downPayment,
    ]
      .filter(Boolean)
      .join(" "),
  },
  {
    title: "Ambil atau kami pasang",
    text: `Ambil pesanan di toko kami di ${CONTACT.area ?? "Tangerang"}. Untuk huruf timbul, tim kami yang memasang di lokasi.`,
  },
]

/** Warna nomor langkah (cyan, magenta, kuning, hitam), kontras ≥ 4,5:1. */
const STEP_TONES = [
  "bg-cyan-700 text-white",
  "bg-fuchsia-600 text-white",
  "bg-yellow-400 text-neutral-950",
  "bg-neutral-900 text-white",
]

/** Format file yang diterima (sama dengan tanya jawab di `content/faq.tsx`). */
const FILE_FORMATS = ["PDF", "CDR", "AI", "PSD", "JPG / PNG", "Link Google Drive"]

/** Saran untuk pelanggan sebelum mengirim file desainnya sendiri. */
const FILE_TIPS = [
  "Ukuran desain sama dengan ukuran cetak",
  "Foto dan logo tetap tajam saat diperbesar",
  "Teks penting tidak terlalu dekat tepi potong",
  "Warna di layar bisa sedikit berbeda dari hasil cetak",
]

/** Foto hasil kerja asli, dari katalog produk. Yang pertama tampil besar. */
const WORKS: {
  product: string
  title: string
  detail: string
  alt: string
  href: string
}[] = [
  {
    product: "huruf-timbul",
    title: "Huruf timbul LED",
    detail: "PT Global Inti Solusindo · dibuat & dipasang",
    alt: "Huruf timbul LED hijau menyala berbentuk logo GIS dan tulisan PT. Global Inti Solusindo",
    href: "/artikel/jasa-huruf-timbul-led-tangerang",
  },
  {
    product: "neon-box",
    title: "Neon box",
    detail: "Papan nama warung makan",
    alt: "Neon box warung makan dengan tulisan merah dan hijau",
    href: "/produk#reklame",
  },
  {
    product: "stiker",
    title: "Stiker rambu K3",
    detail: "Cutting sticker · pesanan pabrik",
    alt: "Tumpukan stiker rambu K3 bertuliskan WARNING dan NO SMOKING AREA",
    href: "/artikel/jasa-cutting-sticker-tangerang",
  },
  {
    product: "kaos",
    title: "Sablon kaos",
    detail: "Kaos custom satu warna",
    alt: "Kaos merah dengan sablon tulisan putih",
    href: "/produk#sablon",
  },
]

/** Tanya jawab umum (sama dengan halaman Kontak) + pertanyaan khas Beranda. */
const FAQ: FaqItem[] = [
  ...GENERAL_FAQ,
  {
    question: "Bisa dibantu desain?",
    answer:
      "Bisa. Ceritakan ide Anda, lalu kirim logo dan contoh desain yang Anda suka lewat WhatsApp. Admin membantu menyiapkannya sampai siap dicetak.",
  },
  {
    question: "Bisa minta penawaran resmi dan invoice?",
    answer: CONTACT.email
      ? `Bisa. Untuk keperluan administrasi perusahaan, penawaran resmi dan invoice dikirim lewat email ${CONTACT.email}.`
      : "Bisa. Untuk keperluan administrasi perusahaan, penawaran resmi dan invoice bisa dikirim lewat WhatsApp.",
  },
  {
    question: "Bisa dipasang di lokasi?",
    answer:
      "Huruf timbul LED kami buat dan pasang langsung di lokasi Anda. Untuk neon box dan papan nama, sebutkan lokasi pemasangannya saat chat.",
  },
]

export default function Home() {
  // Momen musim cetak saat ini + tiga berikutnya (lihat `revalidate`).
  const seasons = upcomingSeasons(new Date(), 4)
  const { googleRating, phone } = CONTACT
  const showReviews = TESTIMONIALS.length > 0 || googleRating !== null

  return (
    // `flex-1` membuat <main> mengisi sisa tinggi <body> (lihat app/layout.tsx).
    <main className="flex flex-1 flex-col bg-white text-neutral-900">
      {/* 1. Hero + pemesan cepat. */}
      <Hero />

      {/* 2. Janji layanan: jawaban singkat atas keberatan paling umum. */}
      <section
        aria-labelledby="janji-judul"
        className="border-b border-neutral-200"
      >
        <h2 id="janji-judul" className="sr-only">
          Kenapa pesan di {CONTACT.name}
        </h2>
        <ul className="mx-auto grid w-full max-w-6xl gap-x-8 gap-y-6 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          {PROMISES.map(({ icon: Icon, title, text, tone }) => (
            <li key={title} className="flex items-start gap-4">
              <span
                className={cn(
                  "flex size-11 shrink-0 items-center justify-center rounded-2xl",
                  tone
                )}
              >
                <Icon aria-hidden className="size-5" />
              </span>
              <div>
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-pretty text-neutral-600">
                  {text}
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
              eyebrow="Produk"
              title="Produk pilihan"
              description="Yang paling umum untuk usaha dan acara. Kirim ukuran dan jumlahnya, admin menghitungkan harganya."
            />
            <Link
              href="/produk"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-sm font-semibold text-neutral-900 underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-cyan-500/40"
            >
              Lihat semua produk
              <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>

          <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {FEATURED_PRODUCTS.map(({ id }) => {
              const product = getProduct(id)

              return (
                <li
                  key={product.id}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-neutral-900">
                    <Image
                      src={product.image}
                      alt={product.title}
                      fill
                      placeholder="blur"
                      sizes="(min-width: 1152px) 270px, (min-width: 1024px) 23vw, 50vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-4 sm:p-5">
                    <h3 className="font-heading text-lg font-bold">
                      {product.title}
                    </h3>
                    <p className="mt-1 text-sm text-pretty text-neutral-600">
                      {product.description}
                    </p>
                    {product.priceFrom && (
                      <p className="mt-2 text-sm text-neutral-700">
                        mulai{" "}
                        <span className="font-semibold text-neutral-900">
                          {product.priceFrom.amount}
                        </span>
                        {product.priceFrom.unit}
                      </p>
                    )}
                    {product.leadTime && (
                      <p className="mt-0.5 text-sm text-neutral-500">
                        Selesai ± {product.leadTime}
                      </p>
                    )}
                    <a
                      href={whatsappHref(
                        whatsappMessage(
                          `saya mau tanya harga ${product.title.toLowerCase()}.`,
                          [
                            "Ukuran / jumlah:",
                            "Bahan (bila tahu):",
                            "Dibutuhkan tanggal:",
                          ]
                        )
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Tanya harga ${product.title} lewat WhatsApp`}
                      className="mt-auto inline-flex items-center gap-1.5 self-start rounded-sm pt-4 text-sm font-semibold text-emerald-700 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-emerald-500/40"
                    >
                      <WhatsAppIcon className="size-4" />
                      Tanya harga
                    </a>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* 4. Musim cetak (dari Konsep C). */}
      <SeasonCalendar seasons={seasons} />

      {/* 5. Cara pesan. */}
      <section
        aria-labelledby="cara-judul"
        className="bg-neutral-50 py-16 sm:py-24"
      >
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <SectionHeading
            id="cara-judul"
            eyebrow="Cara pesan"
            title="Empat langkah, semuanya lewat chat"
            description="Tidak harus datang ke toko. Bila ingin melihat contoh bahan dulu, Anda tetap bisa mampir."
          />
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ORDER_STEPS.map((step, index) => (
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
                  <span className="sr-only">Langkah {index + 1}: </span>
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
              eyebrow="Kirim file"
              title="Desain sendiri di Canva atau HP? Bisa langsung dicetak."
              description="Kirim file sebagai Dokumen, bukan Foto, agar kualitasnya tidak turun. File besar bisa lewat link Google Drive."
            />
            <ul
              aria-label="Format file yang diterima"
              className="mt-6 flex flex-wrap gap-2"
            >
              {FILE_FORMATS.map((format) => (
                <li
                  key={format}
                  className="rounded-full border border-neutral-300 bg-white px-3 py-1 font-mono text-[0.8125rem] text-neutral-700"
                >
                  {format}
                </li>
              ))}
            </ul>
            <p className="mt-7 font-semibold">
              Sebelum mengirim, cek empat hal ini:
            </p>
            <ul className="mt-3 flex flex-col gap-3">
              {FILE_TIPS.map((tip) => (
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
              href={whatsappHref(
                whatsappMessage("saya mau kirim file untuk dicetak.", [
                  "Produk:",
                  "Ukuran:",
                  "Jumlah:",
                ])
              )}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(whatsappButtonClass, "mt-8")}
            >
              <WhatsAppIcon className="size-5" />
              Kirim file lewat WhatsApp
            </a>
          </div>

          <FileTipsCard />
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
            eyebrow="Hasil kerja"
            title="Foto pekerjaan kami, bukan foto katalog"
            description="Dari stiker rambu untuk pabrik sampai huruf timbul LED yang kami pasang sendiri."
            dark
          />
          {/* Mulai `lg`: foto pertama 2 × 2, sisanya mengisi kolom kanan,
              dan satu kotak tautan katalog menutup grid. */}
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
            {WORKS.map((work, index) => (
              <li
                key={work.title}
                className={cn(
                  "group relative overflow-hidden rounded-3xl border border-white/10",
                  index === 0
                    ? "aspect-video sm:col-span-2 lg:row-span-2 lg:aspect-auto"
                    : "aspect-[4/3]"
                )}
              >
                <Image
                  src={getProduct(work.product).image}
                  alt={work.alt}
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
                  href={work.href}
                  className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-black/85 via-black/30 to-transparent p-5 outline-none focus-visible:ring-3 focus-visible:ring-white/60 focus-visible:ring-inset"
                >
                  <span className="font-heading text-lg font-bold text-white">
                    {work.title}
                  </span>
                  <span className="text-sm text-white/75">{work.detail}</span>
                </Link>
              </li>
            ))}
            <li className="flex flex-col justify-between gap-6 rounded-3xl border border-white/10 bg-white/5 p-6">
              <p className="font-heading text-lg font-bold text-pretty">
                {PRODUCTS.length} jenis produk dari empat lini layanan.
              </p>
              <Link
                href="/produk"
                className="inline-flex items-center gap-1.5 self-start rounded-sm font-semibold underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-white/50"
              >
                Lihat katalog
                <ArrowRight aria-hidden className="size-4" />
              </Link>
            </li>
          </ul>
        </div>
      </section>

      {/* 8. Siap jadi rekanan (dari Konsep B). */}
      <PartnerSection />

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
                eyebrow="Ulasan"
                title="Kata pelanggan kami"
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
                      {googleRating.value.toLocaleString("id-ID")}
                    </span>
                    <Star
                      aria-hidden
                      className="size-6 fill-yellow-400 text-yellow-400"
                    />
                  </span>
                  <span className="mt-1 block text-sm text-neutral-600">
                    dari {googleRating.count.toLocaleString("id-ID")} ulasan di
                    Google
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
                    <blockquote className="mt-4 flex-1 text-pretty text-neutral-800">
                      “{item.quote}”
                    </blockquote>
                    <p className="mt-6 text-sm">
                      <span className="font-semibold">{item.name}</span>
                      <span className="block text-neutral-500">
                        {[item.role, item.product].filter(Boolean).join(" · ")}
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
            eyebrow="Tanya jawab"
            title="Sebelum Anda bertanya"
            description="Belum terjawab? Tanyakan langsung lewat WhatsApp, bertanya dulu tidak mengikat."
          />
          <div className="divide-y divide-neutral-200 rounded-3xl border border-neutral-200 bg-white px-6">
            {FAQ.map(({ question, answer }, index) => (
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
        id="lokasi"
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
            eyebrow="Lokasi"
            title="Mampir ke toko, atau cukup chat"
            description={`${CONTACT.name} di ${CONTACT.area ?? "Tangerang"}. Lihat contoh bahan, serahkan file, atau ambil pesanan langsung di toko.`}
            dark
          />
          <div className="mt-10 grid gap-4 lg:grid-cols-[1.5fr_1fr]">
            <MapCard />
            <div className="flex flex-col gap-4">
              <article className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-md">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-heading text-xl font-bold">Jam buka</h3>
                  <OpenStatus compact />
                </div>
                <OpeningHoursTable className="mt-2" />
              </article>
              <article className="flex flex-1 flex-col rounded-3xl border border-[#25D366]/25 bg-[#25D366]/5 p-6">
                <h3 className="font-heading text-xl font-bold">Siap cetak?</h3>
                <p className="mt-2 text-pretty text-muted-foreground">
                  Ceritakan kebutuhan Anda. Admin membantu memilih bahan,
                  ukuran, dan cara cetak yang paling hemat.
                </p>
                <div className="mt-auto flex flex-wrap gap-2 pt-6">
                  <a
                    href={whatsappHref(
                      whatsappMessage("saya mau bertanya soal cetak.", [
                        "Kebutuhan saya:",
                      ])
                    )}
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
              </article>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

/**
 * Contoh pengecekan file untuk pesanan spanduk 3 × 1 m: menggambarkan saran
 * di sebelahnya, bukan data pesanan nyata.
 */
function FileTipsCard() {
  const rows: { ok: boolean; label: string; text: ReactNode }[] = [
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
  ]

  return (
    <figure className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-xl shadow-neutral-900/5 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-dashed border-neutral-300 pb-5">
        <div>
          <p className="font-mono text-xs tracking-widest text-neutral-500 uppercase">
            Contoh pengecekan
          </p>
          <p className="mt-1 font-heading text-lg font-bold">
            spanduk-promo.pdf
          </p>
        </div>
        <span className="rounded-full bg-neutral-100 px-3 py-1 text-sm font-medium text-neutral-700">
          Spanduk 3 × 1 m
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
              <span className="sr-only">
                {row.ok ? "Sesuai: " : "Perlu diperbaiki: "}
              </span>
              <span className="font-semibold">{row.label}</span>
              <span className="block text-pretty text-neutral-600">
                {row.text}
              </span>
            </span>
          </li>
        ))}
      </ul>
      <figcaption className="mt-2 rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-pretty text-emerald-900">
        Ragu dengan file Anda? Kirim saja, admin kami bantu cek sebelum
        dicetak.
      </figcaption>
    </figure>
  )
}

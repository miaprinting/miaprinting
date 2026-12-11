/**
 * Halaman Produk (`/produk` dan `/en/products`).
 *
 * Katalog produk cetak Mia Printing, dibagi per lini layanan (digital
 * printing, offset, sablon, reklame). Halaman ini menggantikan halaman
 * Portofolio dan Layanan; alamat lamanya dialihkan ke sini lewat
 * `redirects()` di `next.config.ts`.
 */
import type { Metadata } from "next"
import Link from "next/link"

import { ProductGallery } from "@/components/product-gallery"
import { localized, type Locale } from "@/lib/i18n"
import { PAGES } from "@/lib/navigation"
import { SERVICE_LINES } from "@/lib/service-lines"
import { pageMetadata } from "@/lib/site"

const TEXT = localized(
  {
    // Judul memuat nama produk yang paling sering dicari, bukan hanya "Produk".
    metaTitle: "Cetak Spanduk, Brosur, Kartu Nama & Sablon Kaos",
    metaDescription:
      "Produk cetak Mia Printing di Tangerang: spanduk, stiker, brosur, kartu nama, kalender, kemasan, sablon kaos, hingga neon box dan papan nama.",
    eyebrow: "Produk",
    title: "Apa yang Bisa Kami Cetak?",
    lead: "Dari selembar spanduk sampai ribuan brosur, dikerjakan oleh empat lini layanan kami. Belum menemukan yang Anda cari?",
    ask: "Tanyakan ke admin kami",
    lines: "Lini layanan",
  },
  {
    metaTitle: "Banner, Brochure, Business Card & T-shirt Printing",
    metaDescription:
      "Mia Printing products in Tangerang: banners, stickers, brochures, business cards, calendars, packaging, printed T-shirts, neon boxes and signboards.",
    eyebrow: "Products",
    title: "What Can We Print?",
    lead: "From a single banner to thousands of brochures, handled by our four service lines. Cannot find what you are looking for?",
    ask: "Ask our admin",
    lines: "Service lines",
  }
)

/** Metadata halaman Produk dalam satu bahasa. */
export function productsMetadata(locale: Locale): Metadata {
  return pageMetadata({
    locale,
    title: TEXT[locale].metaTitle,
    description: TEXT[locale].metaDescription,
    paths: PAGES.products,
  })
}

export function ProductsPage({ locale }: { locale: Locale }) {
  const text = TEXT[locale]

  return (
    // Class `dark` mengaktifkan token warna mode gelap (lihat `.dark` di
    // globals.css) khusus untuk halaman ini. Latar gelap membuat foto lebih
    // menonjol dan menjaga teks putih Navbar kaca tetap terbaca.
    <main className="dark flex flex-1 flex-col bg-background text-foreground">
      {/* `pt-32` memberi ruang untuk Navbar yang mengambang (fixed). */}
      <div className="mx-auto w-full max-w-6xl px-4 pt-32 pb-24 sm:px-6">
        <header className="max-w-2xl">
          <p className="text-sm font-medium tracking-widest text-muted-foreground uppercase">
            {text.eyebrow}
          </p>
          <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-balance sm:text-5xl">
            {text.title}
          </h1>
          <p className="mt-5 text-lg text-pretty text-muted-foreground">
            {text.lead}{" "}
            <Link
              href={PAGES.contact[locale]}
              className="rounded-sm font-medium text-foreground underline decoration-white/30 underline-offset-4 transition-colors outline-none hover:decoration-white focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {text.ask}
            </Link>
            .
          </p>

          {/* Pintasan ke bagian tiap lini di bawah. */}
          <nav aria-label={text.lines} className="mt-8">
            <ul className="flex flex-wrap gap-2">
              {SERVICE_LINES.map((line) => (
                <li key={line.id}>
                  <a
                    href={`#${line.anchor[locale]}`}
                    className="inline-flex h-10 items-center rounded-full border border-white/15 bg-white/5 px-4 text-sm font-medium text-foreground/90 transition-colors outline-none hover:bg-white/10 focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    {line.name[locale]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </header>

        <div className="mt-16 flex flex-col gap-16 sm:gap-20">
          {SERVICE_LINES.map((line) => (
            // `scroll-mt-28` agar judul bagian tidak tertutup Navbar saat
            // dibuka lewat link seperti `/produk#offset` (dari Footer atau
            // pintasan di atas).
            <section
              key={line.id}
              id={line.anchor[locale]}
              aria-labelledby={`${line.id}-judul`}
              className="grid scroll-mt-28 gap-6 border-t border-white/10 pt-10 lg:grid-cols-3 lg:gap-8"
            >
              {/* Mulai `lg`: judul lini di kolom kiri dan tetap terlihat
                  (sticky) selama produknya di-scroll. */}
              <div className="lg:sticky lg:top-28 lg:self-start">
                <h2
                  id={`${line.id}-judul`}
                  className="font-heading text-2xl font-bold tracking-tight text-balance sm:text-3xl"
                >
                  {line.name[locale]}
                </h2>
                <p className="mt-3 text-pretty text-muted-foreground">
                  {line.description[locale]}
                </p>
              </div>

              <ProductGallery
                locale={locale}
                line={line.id}
                className="lg:col-span-2"
              />
            </section>
          ))}
        </div>
      </div>
    </main>
  )
}

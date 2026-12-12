/**
 * Kerangka dokumen HTML untuk root layout setiap bahasa:
 * `app/(id)/layout.tsx` (situs Indonesia), `app/(en)/layout.tsx` (situs
 * Inggris di bawah `/en`), dan seterusnya untuk `/ms`, `/zh`, `/ja`, `/ko`.
 *
 * Satu root layout per bahasa dipakai supaya atribut `<html lang>` selalu
 * benar sejak HTML server. Akibatnya, pindah bahasa memuat ulang halaman
 * penuh, sedangkan pindah halaman di dalam satu bahasa tetap cepat.
 *
 * Apa pun yang dirender di sini (font, Navbar, Footer, tombol WhatsApp,
 * analytics) muncul di semua halaman.
 */
import type { ReactNode } from "react"
import { Comfortaa, Geist } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"

import "@/app/globals.css"
import { Footer } from "@/components/footer"
import { JsonLd } from "@/components/json-ld"
import { LocaleProvider } from "@/components/locale-provider"
import { Navbar } from "@/components/navbar"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { ARTICLES } from "@/lib/articles"
import { HTML_LANG, type Locale } from "@/lib/i18n"
import { getLanguageLinks } from "@/lib/language-links"
import { getSiteJsonLd } from "@/lib/structured-data"

// Font dimuat lewat `next/font/google` agar di-host sendiri oleh Next.js
// (tanpa request ke Google saat runtime). Opsi `variable` mendaftarkan font
// sebagai CSS variable yang kemudian dipetakan ke utility Tailwind di
// `globals.css` (`font-sans`, `font-heading`). Font di root layout di-preload
// di SEMUA halaman, jadi daftarkan hanya font yang benar-benar dipakai.

/** Font utama untuk teks isi → `--font-geist-sans` → class `font-sans`. */
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

/** Font judul/heading → `--font-comfortaa` → class `font-heading`. */
const comfortaa = Comfortaa({
  variable: "--font-comfortaa",
  subsets: ["latin"],
})

/**
 * @param locale - Bahasa semua halaman di bawah root layout ini.
 * @param children - Isi halaman aktif.
 */
export function RootDocument({
  locale,
  children,
}: {
  locale: Locale
  children: ReactNode
}) {
  return (
    <html
      // Bahasa halaman: membantu mesin pencari & screen reader membaca konten dengan benar.
      lang={HTML_LANG[locale]}
      // Daftarkan kedua CSS variable font di elemen <html> supaya bisa
      // dipakai di seluruh dokumen.
      className={`${geistSans.variable} ${comfortaa.variable} h-full antialiased`}
    >
      {/* `flex flex-col` + `min-h-full` agar <main> di halaman bisa memakai
          `flex-1` untuk mengisi sisa tinggi layar. */}
      <body className="min-h-full flex flex-col">
        {/* Bahasa halaman untuk Client Component (`useLocale()`). */}
        <LocaleProvider locale={locale}>
          {/* Navbar kaca mengambang, tampil di semua halaman. */}
          <Navbar locale={locale} languageLinks={getLanguageLinks()} />
          {children}
          {/* Footer, tampil di bawah isi setiap halaman. */}
          <Footer locale={locale} />
          {/* Tombol chat WhatsApp mengambang, tampil di semua halaman. */}
          <WhatsAppButton
            articleSlugs={ARTICLES[locale].map(({ slug }) => slug)}
          />
        </LocaleProvider>
        {/* Vercel Web Analytics: mencatat kunjungan halaman saat di-deploy ke Vercel. */}
        <Analytics />
        {/* Vercel Speed Insights: mengukur kecepatan halaman (Core Web Vitals)
            dari browser pengunjung asli. */}
        <SpeedInsights />
        {/* Data terstruktur situs & toko (schema.org) untuk SEO lokal, di
            semua halaman. Lihat `lib/structured-data.ts`. */}
        <JsonLd data={getSiteJsonLd(locale)} />
      </body>
    </html>
  )
}

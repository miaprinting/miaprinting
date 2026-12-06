/**
 * Root layout aplikasi Mia Printing.
 *
 * Layout ini membungkus SELURUH halaman di dalam folder `app/`, sehingga apa
 * pun yang dirender di sini (font, tombol WhatsApp, analytics) akan muncul di
 * semua halaman. Next.js mewajibkan root layout memiliki tag `<html>` dan
 * `<body>`.
 */
import type { Metadata } from "next";
import { Comfortaa, Geist } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { Footer } from "@/components/footer"
import { JsonLd } from "@/components/json-ld"
import { Navbar } from "@/components/navbar"
import { WhatsAppButton } from "@/components/whatsapp-button"
import {
  BASE_OPEN_GRAPH,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
} from "@/lib/site"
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
});

/** Font judul/heading → `--font-comfortaa` → class `font-heading`. */
const comfortaa = Comfortaa({
  variable: "--font-comfortaa",
  subsets: ["latin"],
});

/**
 * Metadata default situs. Halaman turunan menimpanya lewat `pageMetadata()`
 * dari `lib/site.ts`.
 *
 * URL canonical sengaja TIDAK diisi di sini: nilai di layout diwarisi semua
 * halaman yang tidak menimpanya, sehingga semuanya akan menunjuk ke beranda.
 * Gambar Open Graph berasal dari file `app/opengraph-image.jpg`.
 */
export const metadata: Metadata = {
  // Awalan untuk semua URL relatif di metadata (canonical, Open Graph).
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    // Judul halaman lain menjadi mis. "Kontak & Lokasi ... | Mia Printing".
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    ...BASE_OPEN_GRAPH,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  // Pratinjau gambar besar saat link dibagikan di X/Twitter.
  twitter: { card: "summary_large_image" },
  // Kode verifikasi Google Search Console (metode "Tag HTML"), diisi lewat
  // environment variable di Vercel. Tidak perlu bila situs diverifikasi
  // lewat DNS (properti "Domain").
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
    : {}),
};

/**
 * Komponen root layout.
 *
 * `LayoutProps<"/">` adalah helper tipe global dari Next.js (dibuat otomatis
 * saat `next dev`/`next build`), jadi tidak perlu di-import.
 *
 * @param children - Isi halaman aktif (misalnya `app/page.tsx`).
 */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      // Bahasa Indonesia: membantu mesin pencari & screen reader membaca konten dengan benar.
      lang="id"
      // Daftarkan kedua CSS variable font di elemen <html> supaya bisa
      // dipakai di seluruh dokumen.
      className={`${geistSans.variable} ${comfortaa.variable} h-full antialiased`}
    >
      {/* `flex flex-col` + `min-h-full` agar <main> di halaman bisa memakai
          `flex-1` untuk mengisi sisa tinggi layar. */}
      <body className="min-h-full flex flex-col">
        {/* Navbar kaca mengambang, tampil di semua halaman. */}
        <Navbar />
        {children}
        {/* Footer, tampil di bawah isi setiap halaman. */}
        <Footer />
        {/* Tombol chat WhatsApp mengambang, tampil di semua halaman. */}
        <WhatsAppButton />
        {/* Vercel Web Analytics: mencatat kunjungan halaman saat di-deploy ke Vercel. */}
        <Analytics />
        {/* Vercel Speed Insights: mengukur kecepatan halaman (Core Web Vitals)
            dari browser pengunjung asli. */}
        <SpeedInsights />
        {/* Data terstruktur situs & toko (schema.org) untuk SEO lokal, di
            semua halaman. Lihat `lib/structured-data.ts`. */}
        <JsonLd data={getSiteJsonLd()} />
      </body>
    </html>
  );
}

/**
 * Footer — bagian paling bawah di setiap halaman.
 *
 * Berlatar gelap dengan dua cahaya warna samar di belakang kartu kaca
 * (glassmorphism), senada dengan Navbar. Isinya: brand, navigasi, lini
 * layanan, kontak, dan hak cipta.
 */
import type { ComponentProps } from "react"
import Image, { type StaticImageData } from "next/image"
import Link from "next/link"
import { Clock, Mail, MapPin, Phone } from "lucide-react"

import { CONTACT, formatAddress } from "@/lib/contact"
import { NAV_ITEMS } from "@/lib/navigation"
import { summarizeOpeningHours } from "@/lib/opening-hours"
import { SERVICE_LINES } from "@/lib/service-lines"
import { cn } from "@/lib/utils"
import logoLatarGelap from "@/public/logo-mia-printing-latar-gelap.svg"

/**
 * Logo lengkap (dengan tagline) untuk latar gelap. Impor `.svg` bertipe
 * `any` di Next.js, jadi tipenya ditegaskan di sini.
 */
const LOGO: StaticImageData = logoLatarGelap

/**
 * Data kontak yang tampil di kolom Kontak.
 *
 * Diambil dari `lib/contact.ts`, sumber yang sama dengan halaman Kontak,
 * agar alamat, nomor, dan jam buka selalu identik di seluruh situs. Data
 * yang belum diisi di sana tampil sebagai "... belum diisi".
 */
const CONTACTS = [
  {
    icon: MapPin,
    label: "Alamat",
    value: CONTACT.address
      ? formatAddress(CONTACT.address)
      : "Alamat belum diisi",
  },
  {
    icon: Phone,
    label: "WhatsApp",
    value: CONTACT.whatsapp?.display ?? "Nomor WhatsApp belum diisi",
  },
  { icon: Mail, label: "Email", value: CONTACT.email ?? "Email belum diisi" },
  {
    icon: Clock,
    label: "Jam buka",
    value: CONTACT.openingHours
      ? summarizeOpeningHours(CONTACT.openingHours.days)
      : "Jam buka belum diisi",
  },
]

/** Gaya link di footer: abu-abu, menjadi putih saat di-hover. */
const linkClass =
  "rounded-sm text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"

/**
 * Komponen Footer.
 *
 * Menerima semua props bawaan elemen `<footer>`; `className` dari luar
 * digabung dengan class default melalui `cn()`.
 */
export function Footer({ className, ...props }: ComponentProps<"footer">) {
  // Dihitung saat halaman dirender (saat build untuk halaman statis).
  const year = new Date().getFullYear()

  return (
    <footer
      className={cn(
        // `dark`: memakai token warna mode gelap, sehingga footer tampil
        // sama di halaman terang maupun gelap. `isolate` + `overflow-hidden`
        // menahan cahaya dekoratif tetap di dalam footer.
        "dark relative isolate overflow-hidden bg-background text-foreground",
        className
      )}
      {...props}
    >
      {/* Cahaya dekoratif (cyan & magenta, warna tinta cetak) yang tampak
          samar di balik kartu kaca. */}
      <div
        aria-hidden
        className="absolute -top-32 left-[10%] -z-10 size-96 rounded-full bg-cyan-500/15 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute right-[10%] -bottom-40 -z-10 size-96 rounded-full bg-fuchsia-500/15 blur-3xl"
      />

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        {/* Kartu kaca. */}
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-md sm:p-10">
          {/* Di bawah `lg`: brand & kontak selebar penuh, navigasi & layanan
              berdampingan. Mulai `lg`: 4 kolom sejajar (kolom brand & kontak
              sedikit lebih lebar). */}
          <div className="grid grid-cols-2 gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
            <div className="col-span-2 max-w-xs lg:col-span-1">
              <Link
                href="/"
                className="inline-block rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <Image src={LOGO} alt="Mia Printing" className="h-20 w-auto" />
              </Link>
              <p className="mt-4 text-sm text-pretty text-muted-foreground">
                Satu tempat untuk semua kebutuhan cetak Anda, untuk perusahaan
                maupun personal.
              </p>
            </div>

            <nav aria-label="Navigasi footer">
              <h2 className="text-sm font-semibold">Navigasi</h2>
              <ul className="mt-4 flex flex-col gap-3 text-sm">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={linkClass}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h2 className="text-sm font-semibold">Layanan</h2>
              <ul className="mt-4 flex flex-col gap-3 text-sm">
                {/* Tiap lini membuka bagiannya di halaman Produk. */}
                {SERVICE_LINES.map((line) => (
                  <li key={line.id}>
                    <Link href={`/produk#${line.id}`} className={linkClass}>
                      {line.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 lg:col-span-1">
              <h2 className="text-sm font-semibold">Kontak</h2>
              <ul className="mt-4 flex flex-col gap-3 text-sm text-muted-foreground">
                {CONTACTS.map(({ icon: Icon, label, value }) => (
                  <li key={label} className="flex items-start gap-3">
                    <Icon aria-hidden className="mt-0.5 size-4 shrink-0" />
                    <span>
                      {/* Label hanya untuk screen reader; ikon sudah
                          mewakilinya secara visual. */}
                      <span className="sr-only">{label}: </span>
                      {value}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 border-t border-white/10 pt-6 text-sm text-muted-foreground">
            <p>© {year} Mia Printing. Hak cipta dilindungi.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

/**
 * Halaman 404 ("halaman tidak ditemukan").
 *
 * File `not-found.tsx` di root folder `app/` dipakai Next.js untuk SEMUA
 * alamat yang tidak cocok dengan halaman mana pun, dan juga saat fungsi
 * `notFound()` dipanggil. Halaman ini dirender di dalam root layout (Navbar,
 * Footer, dan tombol WhatsApp tetap tampil), dan Next.js otomatis menambahkan
 * `<meta name="robots" content="noindex">` agar tidak diindeks mesin pencari.
 *
 * Menggantikan halaman 404 bawaan Next.js yang berbahasa Inggris dan
 * mengikuti mode terang/gelap sistem operasi: di mode terang latarnya putih,
 * sehingga teks putih Navbar kaca tidak terlihat.
 */
import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

/**
 * Judul tab sendiri, agar tidak sama dengan judul beranda (diwarisi dari
 * root layout). Menjadi "Halaman Tidak Ditemukan | Mia Printing".
 */
export const metadata: Metadata = {
  title: "Halaman Tidak Ditemukan",
}

export default function NotFound() {
  return (
    // Latar gelap (class `dark`) seperti halaman Produk & Kontak, agar teks
    // putih Navbar kaca tetap terbaca.
    <main className="dark flex flex-1 flex-col bg-background text-foreground">
      {/* `flex-1` + `justify-center`: isi berada di tengah layar secara
          vertikal. `py-32` memberi ruang untuk Navbar yang mengambang. */}
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-4 py-32 sm:px-6">
        <p className="text-sm font-medium tracking-widest text-muted-foreground uppercase">
          Error 404
        </p>
        <h1 className="mt-3 max-w-2xl font-heading text-4xl font-bold tracking-tight text-balance sm:text-5xl">
          Halaman Tidak Ditemukan
        </h1>
        <p className="mt-5 max-w-xl text-lg text-pretty text-muted-foreground">
          Alamat yang Anda buka tidak ada atau sudah dipindahkan. Kembali ke
          beranda, atau lihat apa saja yang bisa kami cetak.
        </p>

        {/* Tombol: bertumpuk di mobile, sejajar mulai breakpoint `sm`.
            Gaya kaca + ghost senada dengan `glassButtonClass` &
            `ghostButtonClass` di `components/kontak/button-styles.ts`. */}
        <div className="mt-10 flex flex-col items-start gap-3 sm:flex-row sm:gap-4">
          <Link
            href="/"
            className={cn(
              buttonVariants({
                className:
                  "h-12 rounded-full border-white/15 bg-white/10 px-6 text-base text-white backdrop-blur-sm hover:bg-white/20",
              })
            )}
          >
            Kembali ke Beranda
          </Link>
          <Link
            href="/produk"
            className={cn(
              buttonVariants({
                variant: "ghost",
                className:
                  "h-12 rounded-full px-6 text-base text-white hover:bg-white/10 hover:text-white has-data-[icon=inline-end]:pr-5 dark:hover:bg-white/10",
              })
            )}
          >
            Lihat Produk
            <ArrowRight
              data-icon="inline-end"
              className="transition-transform group-hover/button:translate-x-0.5"
            />
          </Link>
        </div>
      </div>
    </main>
  )
}

/**
 * Hero Beranda: foto mesin cetak dengan judul, status toko, dan pemesan
 * cepat WhatsApp (dari Konsep A "Chat & Cetak").
 *
 * Di layar lebar, judul di kiri dan kartu pemesan cepat di kanan; di HP
 * keduanya bertumpuk dengan kartu tepat di bawah judul.
 */
import type { ComponentProps } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Star } from "lucide-react"

import { QuickOrder } from "@/components/beranda/quick-order"
import { ghostButtonClass } from "@/components/kontak/button-styles"
import { OpenStatus } from "@/components/kontak/open-status"
import { CONTACT } from "@/lib/contact"
import { FEATURED_PRODUCTS, getProduct } from "@/lib/products"
import { cn } from "@/lib/utils"
// Import statis: Next.js otomatis membaca ukuran gambar dan membuat
// placeholder blur, sehingga `width`/`height` tidak perlu ditulis manual.
import heroBackground from "@/public/hero-background.webp"

/** Pilihan di pemesan cepat: produk pilihan Beranda beserta contoh isiannya. */
const ORDER_OPTIONS = FEATURED_PRODUCTS.map(({ id, example }) => ({
  title: getProduct(id).title,
  example,
}))

/**
 * Menerima semua props bawaan elemen `<section>`; `className` dari luar
 * digabung dengan class default melalui `cn()`.
 */
export function Hero({ className, ...props }: ComponentProps<"section">) {
  const { area, googleRating } = CONTACT

  return (
    <section
      aria-labelledby="beranda-judul"
      className={cn(
        // `dark`: token warna gelap (mis. untuk `OpenStatus`). `isolate`
        // membuat stacking context baru, jadi gambar & overlay ber-z-index
        // negatif tetap di dalam section ini.
        "dark relative isolate overflow-hidden bg-neutral-950 text-foreground",
        className
      )}
      {...props}
    >
      {/* Gambar latar dekoratif (`alt=""`). `preload` memasang <link
          rel="preload"> agar gambar terbesar di layar pertama (LCP) dimuat
          lebih cepat. */}
      <Image
        src={heroBackground}
        alt=""
        fill
        preload
        placeholder="blur"
        sizes="100vw"
        className="-z-20 object-cover"
      />
      {/* Overlay gelap agar teks terbaca; di layar lebar lebih pekat di kiri
          (tempat judul) dan lebih tipis di kanan. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-black/70 lg:bg-linear-to-r lg:from-black/85 lg:via-black/70 lg:to-black/40"
      />

      {/* `pt-28`+ memberi ruang untuk Navbar yang mengambang (fixed). */}
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 pt-28 pb-14 sm:px-6 sm:pt-32 lg:grid-cols-[minmax(0,1fr)_minmax(0,29rem)] lg:gap-14 lg:pt-36 lg:pb-24">
        <div className="flex flex-col items-start gap-6">
          <p className="flex items-center gap-3 text-sm font-medium tracking-widest text-white/75 uppercase">
            <CmykDots />
            Percetakan di {area ?? "Tangerang"}
          </p>
          <h1
            id="beranda-judul"
            className="font-heading text-4xl font-bold tracking-tight text-balance text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]"
          >
            Cetak spanduk, stiker, sampai kaos. Cukup chat dari HP.
          </h1>
          <p className="max-w-xl text-base text-pretty text-white/80 sm:text-xl">
            Kirim file atau ide Anda lewat WhatsApp. Admin kami bantu memilih
            bahan dan ukuran, lalu mengirim harga. Pesanan siap diambil di
            toko.
          </p>
          <div className="flex flex-wrap items-center gap-2.5">
            <OpenStatus />
            {googleRating && (
              <a
                href={googleRating.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-sm text-white/90 transition-colors outline-none hover:bg-white/10 focus-visible:ring-3 focus-visible:ring-white/50"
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
          {/* Di HP disembunyikan agar kartu pemesan cepat naik ke layar
              pertama; tautan yang sama ada di bagian produk. */}
          <Link
            href="/produk"
            className={cn(
              ghostButtonClass,
              "-ml-4 hidden h-12 text-base sm:inline-flex"
            )}
          >
            Lihat semua produk
            <ArrowRight
              aria-hidden
              className="transition-transform group-hover/button:translate-x-0.5"
            />
          </Link>
        </div>

        <QuickOrder options={ORDER_OPTIONS} />
      </div>
    </section>
  )
}

/** Empat titik warna tinta cetak (cyan, magenta, kuning, putih). */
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

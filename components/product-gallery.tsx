/**
 * Galeri produk satu lini layanan, dengan layout masonry.
 *
 * Gambar disusun dalam kolom-kolom (1 kolom di mobile, 2 mulai `sm`) dan
 * setiap gambar tampil dengan tinggi aslinya, sehingga gambar berbeda rasio
 * saling mengisi celah seperti susunan batu bata.
 *
 * Masonry dibuat dengan CSS multi-column (`columns-*`): tanpa JavaScript dan
 * tanpa library tambahan. Konsekuensinya, urutan item mengalir dari atas ke
 * bawah per kolom (bukan kiri ke kanan per baris).
 */
import type { ComponentProps } from "react"
import Image, { type StaticImageData } from "next/image"

import type { ServiceLineId } from "@/lib/service-lines"
import { cn } from "@/lib/utils"

// Sebagian gambar di `public/produk/` masih placeholder (bertuliskan
// "CONTOH · rasio"); `neon-box.webp` sudah foto asli. Untuk mengganti
// placeholder dengan foto asli, cukup timpa file dengan nama yang sama
// (lebar 1200px). Rasio di placeholder adalah saran rasio foto pengganti
// agar susunan masonry tetap seimbang.
import brosurFlyer from "@/public/produk/brosur-flyer.webp"
import bukuCompanyProfile from "@/public/produk/buku-company-profile.webp"
import kalender from "@/public/produk/kalender.webp"
import kaosSeragam from "@/public/produk/kaos-seragam.webp"
import kartuNama from "@/public/produk/kartu-nama.webp"
import kemasan from "@/public/produk/kemasan.webp"
import neonBox from "@/public/produk/neon-box.webp"
import papanNama from "@/public/produk/papan-nama.webp"
import spandukBaliho from "@/public/produk/spanduk-baliho.webp"
import stikerLabel from "@/public/produk/stiker-label.webp"
import totebag from "@/public/produk/totebag.webp"
import xBanner from "@/public/produk/x-banner.webp"

/** Satu produk di katalog. */
type Product = {
  /** Gambar hasil import statis (ukuran & blur placeholder dibaca otomatis). */
  image: StaticImageData
  /** Lini layanan yang mengerjakannya; menentukan bagiannya di halaman Produk. */
  line: ServiceLineId
  /** Nama produk; juga dipakai sebagai teks `alt` gambar. */
  title: string
  /** Deskripsi singkat satu kalimat. */
  description: string
}

/**
 * Daftar produk, dikelompokkan per lini. Di dalam satu lini, urutannya
 * mengikuti aliran kolom masonry (atas ke bawah, lalu pindah kolom) dan
 * rasio gambarnya diatur agar tinggi kedua kolom kurang lebih seimbang.
 */
const PRODUCTS: Product[] = [
  {
    image: spandukBaliho,
    line: "digital-printing",
    title: "Spanduk & Baliho",
    description: "Promosi acara, toko, dan kampanye dalam ukuran besar.",
  },
  {
    image: stikerLabel,
    line: "digital-printing",
    title: "Stiker & Label",
    description: "Stiker vinyl dan label produk, dipotong sesuai bentuk.",
  },
  {
    image: xBanner,
    line: "digital-printing",
    title: "X-Banner & Roll Up",
    description: "Media promosi portabel untuk pameran dan depan toko.",
  },
  {
    image: brosurFlyer,
    line: "offset",
    title: "Brosur & Flyer",
    description: "Materi promosi cetak dalam jumlah besar.",
  },
  {
    image: kemasan,
    line: "offset",
    title: "Kemasan & Paper Bag",
    description: "Box produk dan tas kertas dengan logo brand.",
  },
  {
    image: kartuNama,
    line: "offset",
    title: "Kartu Nama",
    description: "Pilihan kertas dan finishing untuk kartu nama karyawan.",
  },
  {
    image: kalender,
    line: "offset",
    title: "Kalender",
    description: "Kalender dinding dan meja untuk hadiah klien.",
  },
  {
    image: bukuCompanyProfile,
    line: "offset",
    title: "Buku & Company Profile",
    description: "Buku, katalog, dan company profile perusahaan.",
  },
  {
    image: kaosSeragam,
    line: "sablon",
    title: "Kaos & Seragam",
    description: "Sablon kaos komunitas, acara, dan seragam kantor.",
  },
  {
    image: totebag,
    line: "sablon",
    title: "Totebag & Merchandise",
    description: "Totebag dan merchandise untuk souvenir acara.",
  },
  {
    image: neonBox,
    line: "reklame",
    title: "Neon Box & Huruf Timbul",
    description: "Signage menyala untuk fasad toko dan kantor.",
  },
  {
    image: papanNama,
    line: "reklame",
    title: "Papan Nama & Billboard",
    description: "Papan nama usaha hingga reklame luar ruang.",
  },
]

/**
 * Komponen galeri produk untuk satu lini layanan.
 *
 * Menerima semua props bawaan elemen `<div>`; `className` dari luar digabung
 * dengan class default melalui `cn()`.
 *
 * @param line - Lini layanan yang produknya ditampilkan.
 *
 * @example
 * <ProductGallery line="offset" className="mt-8" />
 */
export function ProductGallery({
  line,
  className,
  ...props
}: ComponentProps<"div"> & { line: ServiceLineId }) {
  const products = PRODUCTS.filter((product) => product.line === line)

  return (
    <div
      // `gap-4` di sini mengatur jarak antar-kolom; jarak vertikal antar-item
      // diatur oleh `mb-4` pada tiap <figure>.
      className={cn("columns-1 gap-4 sm:columns-2", className)}
      {...props}
    >
      {products.map((product) => (
        <figure
          key={product.title}
          // `break-inside-avoid` mencegah satu kartu terpotong ke dua kolom.
          // `group` dipakai untuk efek hover pada gambar di dalamnya.
          className="group relative mb-4 break-inside-avoid overflow-hidden rounded-2xl border border-white/10 bg-card"
        >
          <Image
            src={product.image}
            alt={product.title}
            placeholder="blur"
            // Lebar tampil tiap kolom: ±360px di `lg` (galeri mengisi 2/3
            // kontainer), setengah layar di `sm`, dan selebar layar di mobile.
            sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
            // `h-auto` menjaga rasio asli gambar, kunci tampilan masonry.
            className="h-auto w-full transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
          />

          {/* Keterangan di bawah gambar. Gradasi hitam agar teks putih
              tetap terbaca di atas foto apa pun. */}
          <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/85 via-black/50 to-transparent p-5 pt-16">
            <h3 className="font-heading text-lg font-bold text-white">
              {product.title}
            </h3>
            <p className="mt-1 text-sm text-pretty text-white/75">
              {product.description}
            </p>
          </figcaption>
        </figure>
      ))}
    </div>
  )
}

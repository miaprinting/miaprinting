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
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { articlePath, getArticle } from "@/lib/articles"
import type { ServiceLineId } from "@/lib/service-lines"
import { cn } from "@/lib/utils"

// Satu file gambar per produk. Sebagian besar masih placeholder (bertuliskan
// "CONTOH · rasio"); `kaos.webp`, `stiker.webp`, `neon-box.webp`, dan
// `huruf-timbul.webp` sudah foto asli. Untuk mengganti placeholder dengan
// foto asli, cukup timpa file dengan nama yang sama (lebar 1200px). Rasio di
// placeholder adalah saran rasio foto pengganti agar susunan masonry tetap
// seimbang; foto yang rasionya berbeda bisa diimbangi dengan mengubah urutan
// produk di bawah.
import baliho from "@/public/produk/baliho.webp"
import billboard from "@/public/produk/billboard.webp"
import brosur from "@/public/produk/brosur.webp"
import buku from "@/public/produk/buku.webp"
import companyProfile from "@/public/produk/company-profile.webp"
import flyer from "@/public/produk/flyer.webp"
import hurufTimbul from "@/public/produk/huruf-timbul.webp"
import kalender from "@/public/produk/kalender.webp"
import kaos from "@/public/produk/kaos.webp"
import kartuNama from "@/public/produk/kartu-nama.webp"
import kemasan from "@/public/produk/kemasan.webp"
import label from "@/public/produk/label.webp"
import merchandise from "@/public/produk/merchandise.webp"
import neonBox from "@/public/produk/neon-box.webp"
import papanNama from "@/public/produk/papan-nama.webp"
import paperBag from "@/public/produk/paper-bag.webp"
import rollUpBanner from "@/public/produk/roll-up-banner.webp"
import seragam from "@/public/produk/seragam.webp"
import spanduk from "@/public/produk/spanduk.webp"
import stiker from "@/public/produk/stiker.webp"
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
  /**
   * Slug artikel tentang produk ini di `lib/articles.ts` (opsional). Bila
   * ada, kartu menampilkan link ke artikelnya.
   */
  article?: string
}

/**
 * Daftar produk, dikelompokkan per lini. Di dalam satu lini, urutannya
 * mengikuti aliran kolom masonry (atas ke bawah, lalu pindah kolom) dan
 * diatur agar tinggi kedua kolom sedekat mungkin. Rasio foto asli tidak
 * dipotong, jadi selisih tinggi kecil di ujung kolom masih wajar.
 */
const PRODUCTS: Product[] = [
  // Digital printing. Kolom kiri: 4:3 + 4:5 + 2:3; kanan: 2:3 + foto Stiker
  // (±4:3) + 1:1.
  {
    image: spanduk,
    line: "digital-printing",
    title: "Spanduk",
    description: "Promosi acara, toko, dan kampanye dalam ukuran besar.",
  },
  {
    image: baliho,
    line: "digital-printing",
    title: "Baliho",
    description: "Cetak ukuran besar untuk kampanye dan reklame di jalan.",
  },
  {
    image: xBanner,
    line: "digital-printing",
    title: "X-Banner",
    description: "Banner portabel berangka X untuk pameran dan depan toko.",
  },
  {
    image: rollUpBanner,
    line: "digital-printing",
    title: "Roll Up Banner",
    description: "Banner gulung yang praktis dibawa dan cepat dipasang.",
  },
  {
    image: stiker,
    line: "digital-printing",
    title: "Stiker",
    description: "Stiker vinyl yang dipotong sesuai bentuk desain.",
  },
  {
    image: label,
    line: "digital-printing",
    title: "Label",
    description: "Label produk untuk kemasan, botol, dan toples.",
  },
  // Offset. Kolom kiri: 3:4 + 4:5 + 3:2 + 4:5; kanan: 1:1 + 2:3 + 3:2 + 3:4.
  {
    image: brosur,
    line: "offset",
    title: "Brosur",
    description: "Brosur lipat untuk memperkenalkan produk dan layanan.",
  },
  {
    image: flyer,
    line: "offset",
    title: "Flyer",
    description: "Selebaran promosi untuk dibagikan dalam jumlah besar.",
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
    image: kemasan,
    line: "offset",
    title: "Kemasan",
    description: "Box produk dengan logo dan desain brand Anda.",
  },
  {
    image: paperBag,
    line: "offset",
    title: "Paper Bag",
    description: "Tas kertas berlogo untuk toko dan acara.",
  },
  {
    image: buku,
    line: "offset",
    title: "Buku",
    description: "Buku dan katalog dengan hasil cetak yang rapi.",
  },
  {
    image: companyProfile,
    line: "offset",
    title: "Company Profile",
    description: "Company profile untuk memperkenalkan perusahaan Anda.",
  },
  // Sablon. Kolom kiri: foto Kaos (±1:1) + 1:1; kanan: 4:3 + 2:3.
  {
    image: kaos,
    line: "sablon",
    title: "Kaos",
    description: "Sablon kaos untuk komunitas dan acara.",
  },
  {
    image: seragam,
    line: "sablon",
    title: "Seragam",
    description: "Seragam kantor dan komunitas dengan logo Anda.",
  },
  {
    image: totebag,
    line: "sablon",
    title: "Totebag",
    description: "Totebag kain dengan sablon desain Anda sendiri.",
  },
  {
    image: merchandise,
    line: "sablon",
    title: "Merchandise",
    description: "Souvenir berlogo untuk acara dan hadiah klien.",
  },
  // Reklame. Kolom kiri: foto Neon Box (±11:8) + 4:3; kanan: foto Huruf
  // Timbul (16:9) + 4:5. Billboard sengaja di atas Huruf Timbul: kedua foto
  // landscape dipisah ke kolom berbeda agar tinggi kolom seimbang.
  {
    image: neonBox,
    line: "reklame",
    title: "Neon Box",
    description: "Papan nama menyala yang tetap terlihat di malam hari.",
  },
  {
    image: billboard,
    line: "reklame",
    title: "Billboard",
    description: "Reklame luar ruang berukuran besar di pinggir jalan.",
  },
  {
    image: hurufTimbul,
    line: "reklame",
    title: "Huruf Timbul",
    description: "Huruf tiga dimensi untuk nama usaha di fasad dan lobi.",
    article: "jasa-huruf-timbul-led-tangerang",
  },
  {
    image: papanNama,
    line: "reklame",
    title: "Papan Nama",
    description: "Papan nama usaha untuk depan toko dan kantor.",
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
      {products.map((product) => {
        // Artikel terkait (bila ada), ditampilkan sebagai link di pojok foto.
        const article = product.article
          ? getArticle(product.article)
          : undefined

        return (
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

            {/* Link ke artikel terkait, sebagai pil kaca di pojok kanan
                atas agar foto (yang bisa pendek, mis. 16:9) tidak makin
                tertutup keterangan. */}
            {article && (
              <Link
                href={articlePath(article.slug)}
                aria-label={`Selengkapnya tentang ${product.title}: ${article.title}`}
                className="absolute top-3 right-3 z-10 inline-flex h-9 items-center gap-1.5 rounded-full border border-white/20 bg-black/45 px-3.5 text-sm font-medium text-white backdrop-blur-md transition-colors outline-none hover:bg-black/65 focus-visible:ring-3 focus-visible:ring-white/50"
              >
                Selengkapnya
                <ArrowRight aria-hidden className="size-4" />
              </Link>
            )}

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
        )
      })}
    </div>
  )
}

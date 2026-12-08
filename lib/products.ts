/**
 * Katalog produk Mia Printing — satu-satunya sumber daftar produk situs.
 *
 * Dipakai halaman Produk (galeri masonry per lini, lewat `ProductGallery`)
 * dan Beranda (produk pilihan + pemesan cepat), sehingga nama, deskripsi,
 * dan foto produk selalu sama di kedua halaman.
 */
import type { StaticImageData } from "next/image"

import type { ServiceLineId } from "@/lib/service-lines"
// Satu file gambar per produk. Sebagian besar masih placeholder (bertuliskan
// "CONTOH · rasio"); yang sudah foto asli: `kaos.webp`, `stiker.webp`, dan
// semua produk Reklame kecuali `billboard.webp`. Untuk mengganti placeholder
// dengan foto asli, cukup timpa file dengan nama yang sama (lebar 1200px).
// Rasio di placeholder adalah saran rasio foto pengganti agar susunan masonry
// di halaman Produk tetap seimbang; foto yang rasionya berbeda bisa
// diimbangi dengan mengubah urutan produk di bawah.
import baliho from "@/public/produk/baliho.webp"
import billboard from "@/public/produk/billboard.webp"
import brosur from "@/public/produk/brosur.webp"
import buku from "@/public/produk/buku.webp"
import companyProfile from "@/public/produk/company-profile.webp"
import flyer from "@/public/produk/flyer.webp"
import hurufTimbul from "@/public/produk/huruf-timbul.webp"
import hurufTimbulToko from "@/public/produk/huruf-timbul-toko.webp"
import kalender from "@/public/produk/kalender.webp"
import kaos from "@/public/produk/kaos.webp"
import kartuNama from "@/public/produk/kartu-nama.webp"
import kemasan from "@/public/produk/kemasan.webp"
import label from "@/public/produk/label.webp"
import merchandise from "@/public/produk/merchandise.webp"
import neonBox from "@/public/produk/neon-box.webp"
import papanNama from "@/public/produk/papan-nama.webp"
import paperBag from "@/public/produk/paper-bag.webp"
import poleSign from "@/public/produk/pole-sign.webp"
import rollUpBanner from "@/public/produk/roll-up-banner.webp"
import seragam from "@/public/produk/seragam.webp"
import spanduk from "@/public/produk/spanduk.webp"
import stiker from "@/public/produk/stiker.webp"
import totebag from "@/public/produk/totebag.webp"
import xBanner from "@/public/produk/x-banner.webp"

/** Satu produk di katalog. */
export type Product = {
  /** Kunci unik produk, sama dengan nama file fotonya di `public/produk/`. */
  id: string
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
   * ada, kartunya di halaman Produk menampilkan link ke artikelnya.
   */
  article?: string
  /**
   * Harga mulai dari untuk ukuran & bahan standar, mis.
   * `{ amount: "Rp25.000", unit: "/m²" }`. Selama kosong, Beranda hanya
   * menampilkan tombol "Tanya harga". Isi hanya dengan harga yang berlaku.
   */
  priceFrom?: { amount: string; unit: string }
  /** Perkiraan waktu pengerjaan, mis. "1–2 hari kerja". Kosong = tidak tampil. */
  leadTime?: string
}

/**
 * Daftar produk, dikelompokkan per lini. Di dalam satu lini, urutannya
 * mengikuti aliran kolom masonry halaman Produk (atas ke bawah, lalu pindah
 * kolom) dan diatur agar tinggi kedua kolom sedekat mungkin. Rasio foto asli
 * tidak dipotong, jadi selisih tinggi kecil di ujung kolom masih wajar.
 */
export const PRODUCTS: Product[] = [
  // Digital printing. Kolom kiri: 4:3 + 4:5 + 2:3; kanan: 2:3 + foto Cutting
  // Sticker (±4:3) + 1:1.
  {
    id: "spanduk",
    image: spanduk,
    line: "digital-printing",
    title: "Spanduk",
    description: "Promosi acara, toko, dan kampanye dalam ukuran besar.",
  },
  {
    id: "baliho",
    image: baliho,
    line: "digital-printing",
    title: "Baliho",
    description: "Cetak ukuran besar untuk kampanye dan reklame di jalan.",
  },
  {
    id: "x-banner",
    image: xBanner,
    line: "digital-printing",
    title: "X-Banner",
    description: "Banner portabel berangka X untuk pameran dan depan toko.",
  },
  {
    id: "roll-up-banner",
    image: rollUpBanner,
    line: "digital-printing",
    title: "Roll Up Banner",
    description: "Banner gulung yang praktis dibawa dan cepat dipasang.",
  },
  {
    id: "stiker",
    image: stiker,
    line: "digital-printing",
    title: "Cutting Sticker",
    description:
      "Stiker warna yang dipotong mesin untuk rambu K3, kaca, dan kendaraan.",
    article: "jasa-cutting-sticker-tangerang",
  },
  {
    id: "label",
    image: label,
    line: "digital-printing",
    title: "Label",
    description: "Label produk untuk kemasan, botol, dan toples.",
  },
  // Offset. Kolom kiri: 3:4 + 4:5 + 3:2 + 4:5; kanan: 1:1 + 2:3 + 3:2 + 3:4.
  {
    id: "brosur",
    image: brosur,
    line: "offset",
    title: "Brosur",
    description: "Brosur lipat untuk memperkenalkan produk dan layanan.",
  },
  {
    id: "flyer",
    image: flyer,
    line: "offset",
    title: "Flyer",
    description: "Selebaran promosi untuk dibagikan dalam jumlah besar.",
  },
  {
    id: "kartu-nama",
    image: kartuNama,
    line: "offset",
    title: "Kartu Nama",
    description: "Pilihan kertas dan finishing untuk kartu nama karyawan.",
  },
  {
    id: "kalender",
    image: kalender,
    line: "offset",
    title: "Kalender",
    description: "Kalender dinding dan meja untuk hadiah klien.",
  },
  {
    id: "kemasan",
    image: kemasan,
    line: "offset",
    title: "Kemasan",
    description: "Box produk dengan logo dan desain brand Anda.",
  },
  {
    id: "paper-bag",
    image: paperBag,
    line: "offset",
    title: "Paper Bag",
    description: "Tas kertas berlogo untuk toko dan acara.",
  },
  {
    id: "buku",
    image: buku,
    line: "offset",
    title: "Buku",
    description: "Buku dan katalog dengan hasil cetak yang rapi.",
  },
  {
    id: "company-profile",
    image: companyProfile,
    line: "offset",
    title: "Company Profile",
    description: "Company profile untuk memperkenalkan perusahaan Anda.",
  },
  // Sablon. Kolom kiri: foto Kaos (±1:1) + 1:1; kanan: 4:3 + 2:3.
  {
    id: "kaos",
    image: kaos,
    line: "sablon",
    title: "Kaos",
    description: "Sablon kaos untuk komunitas dan acara.",
  },
  {
    id: "seragam",
    image: seragam,
    line: "sablon",
    title: "Seragam",
    description: "Seragam kantor dan komunitas dengan logo Anda.",
  },
  {
    id: "totebag",
    image: totebag,
    line: "sablon",
    title: "Totebag",
    description: "Totebag kain dengan sablon desain Anda sendiri.",
  },
  {
    id: "merchandise",
    image: merchandise,
    line: "sablon",
    title: "Merchandise",
    description: "Souvenir berlogo untuk acara dan hadiah klien.",
  },
  // Reklame. Kolom kiri: foto Neon Box (±11:8) + Huruf Timbul (16:9) + Huruf
  // Timbul Toko (9:16); kanan: foto Papan Nama (4:3) + Pole Sign (3:4) +
  // 4:3. Billboard sengaja terakhir karena masih placeholder.
  {
    id: "neon-box",
    image: neonBox,
    line: "reklame",
    title: "Neon Box",
    description: "Papan nama menyala yang tetap terlihat di malam hari.",
  },
  {
    id: "huruf-timbul",
    image: hurufTimbul,
    line: "reklame",
    title: "Huruf Timbul",
    description: "Huruf akrilik berlampu LED untuk logo di dalam kantor.",
    article: "jasa-huruf-timbul-led-tangerang",
  },
  {
    id: "huruf-timbul-toko",
    image: hurufTimbulToko,
    line: "reklame",
    title: "Huruf Timbul Toko",
    description: "Huruf akrilik dan galvanis berlampu LED untuk fasad toko.",
    article: "jasa-papan-nama-toko-tangerang",
  },
  {
    id: "papan-nama",
    image: papanNama,
    line: "reklame",
    title: "Papan Nama",
    description: "Papan nama usaha untuk depan toko dan kantor.",
    article: "jasa-papan-nama-toko-tangerang",
  },
  {
    id: "pole-sign",
    image: poleSign,
    line: "reklame",
    title: "Pole Sign",
    description: "Papan nama di atas tiang. Huruf, papan, dan tiangnya kami buat.",
    article: "jasa-papan-nama-toko-tangerang",
  },
  {
    id: "billboard",
    image: billboard,
    line: "reklame",
    title: "Billboard",
    description: "Reklame luar ruang berukuran besar di pinggir jalan.",
  },
]

/**
 * Produk dengan `id` tertentu. Melempar error bila tidak ada, jadi salah
 * ketik `id` langsung ketahuan saat build (halaman dirender statis).
 */
export function getProduct(id: string): Product {
  const product = PRODUCTS.find((item) => item.id === id)
  if (!product) {
    throw new Error(`Produk "${id}" tidak ada di PRODUCTS (lib/products.ts).`)
  }
  return product
}

/**
 * Produk pilihan di Beranda, urut tampil: kartu "Produk pilihan" dan pilihan
 * di pemesan cepat. `example` adalah contoh isian jumlah & ukuran (placeholder
 * kolom isian), bukan penawaran.
 */
export const FEATURED_PRODUCTS: { id: string; example: string }[] = [
  { id: "spanduk", example: "1 lembar, 3 × 1 m, bahan flexi" },
  { id: "stiker", example: "10 rambu K3, 30 × 20 cm, tiga warna" },
  { id: "kartu-nama", example: "2 box (2 nama), kertas art carton" },
  { id: "brosur", example: "1.000 lembar A4, lipat 3" },
  { id: "x-banner", example: "2 set, 60 × 160 cm, dengan rangka" },
  { id: "kaos", example: "24 pcs (S 6, M 10, L 8), sablon depan" },
  { id: "kemasan", example: "500 box, 15 × 10 × 5 cm" },
  { id: "neon-box", example: "1 unit 2 × 1 m untuk depan toko" },
]

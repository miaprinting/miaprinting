/**
 * Katalog produk Mia Printing — satu-satunya sumber daftar produk situs.
 *
 * Dipakai halaman Produk (galeri masonry per lini, lewat `ProductGallery`)
 * dan Beranda (produk pilihan + pemesan cepat), sehingga nama, deskripsi,
 * dan foto produk selalu sama di kedua halaman. Nama dan deskripsi ditulis
 * dalam bahasa Indonesia dan Inggris (`{ id, en }`).
 */
import type { StaticImageData } from "next/image"

import type { Localized } from "@/lib/i18n"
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
  title: Localized
  /** Deskripsi singkat satu kalimat. */
  description: Localized
  /**
   * Slug artikel (bahasa Indonesia) tentang produk ini di `lib/articles.ts`
   * (opsional). Bila ada, kartunya di halaman Produk menampilkan link ke
   * artikelnya, dalam bahasa halaman bila terjemahannya sudah ada.
   */
  article?: string
  /**
   * Harga mulai dari untuk ukuran & bahan standar, mis.
   * `{ amount: "Rp25.000", unit: { id: "/m²", en: "/m²" } }`. Selama kosong,
   * Beranda hanya menampilkan tombol "Tanya harga". Isi hanya dengan harga
   * yang berlaku.
   */
  priceFrom?: { amount: string; unit: Localized }
  /**
   * Perkiraan waktu pengerjaan, mis.
   * `{ id: "1–2 hari kerja", en: "1–2 working days" }`. Kosong = tidak tampil.
   */
  leadTime?: Localized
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
    title: { id: "Spanduk", en: "Banners" },
    description: {
      id: "Promosi acara, toko, dan kampanye dalam ukuran besar.",
      en: "Large-format promotion for events, shops and campaigns.",
    },
  },
  {
    id: "baliho",
    image: baliho,
    line: "digital-printing",
    title: { id: "Baliho", en: "Roadside banners" },
    description: {
      id: "Cetak ukuran besar untuk kampanye dan reklame di jalan.",
      en: "Large prints for campaigns and advertising by the road.",
    },
  },
  {
    id: "x-banner",
    image: xBanner,
    line: "digital-printing",
    title: { id: "X-Banner", en: "X-banners" },
    description: {
      id: "Banner portabel berangka X untuk pameran dan depan toko.",
      en: "Portable banners on an X-shaped stand, for exhibitions and shopfronts.",
    },
  },
  {
    id: "roll-up-banner",
    image: rollUpBanner,
    line: "digital-printing",
    title: { id: "Roll Up Banner", en: "Roll-up banners" },
    description: {
      id: "Banner gulung yang praktis dibawa dan cepat dipasang.",
      en: "Banners that roll up, easy to carry and quick to set up.",
    },
  },
  {
    id: "stiker",
    image: stiker,
    line: "digital-printing",
    title: { id: "Cutting Sticker", en: "Cutting stickers" },
    description: {
      id: "Stiker warna yang dipotong mesin untuk rambu K3, kaca, dan kendaraan.",
      en: "Colour stickers cut by machine, for K3 safety signs, glass and vehicles.",
    },
    article: "jasa-cutting-sticker-tangerang",
  },
  {
    id: "label",
    image: label,
    line: "digital-printing",
    title: { id: "Label", en: "Labels" },
    description: {
      id: "Label produk untuk kemasan, botol, dan toples.",
      en: "Product labels for packaging, bottles and jars.",
    },
  },
  // Offset. Kolom kiri: 3:4 + 4:5 + 3:2 + 4:5; kanan: 1:1 + 2:3 + 3:2 + 3:4.
  {
    id: "brosur",
    image: brosur,
    line: "offset",
    title: { id: "Brosur", en: "Brochures" },
    description: {
      id: "Brosur lipat untuk memperkenalkan produk dan layanan.",
      en: "Folded brochures to introduce your products and services.",
    },
  },
  {
    id: "flyer",
    image: flyer,
    line: "offset",
    title: { id: "Flyer", en: "Flyers" },
    description: {
      id: "Selebaran promosi untuk dibagikan dalam jumlah besar.",
      en: "Promotional leaflets to hand out in large numbers.",
    },
  },
  {
    id: "kartu-nama",
    image: kartuNama,
    line: "offset",
    title: { id: "Kartu Nama", en: "Business cards" },
    description: {
      id: "Pilihan kertas dan finishing untuk kartu nama karyawan.",
      en: "A choice of paper and finishes for staff business cards.",
    },
  },
  {
    id: "kalender",
    image: kalender,
    line: "offset",
    title: { id: "Kalender", en: "Calendars" },
    description: {
      id: "Kalender dinding dan meja untuk hadiah klien.",
      en: "Wall and desk calendars as gifts for clients.",
    },
  },
  {
    id: "kemasan",
    image: kemasan,
    line: "offset",
    title: { id: "Kemasan", en: "Packaging" },
    description: {
      id: "Box produk dengan logo dan desain brand Anda.",
      en: "Product boxes with your logo and brand design.",
    },
  },
  {
    id: "paper-bag",
    image: paperBag,
    line: "offset",
    title: { id: "Paper Bag", en: "Paper bags" },
    description: {
      id: "Tas kertas berlogo untuk toko dan acara.",
      en: "Paper bags with your logo, for shops and events.",
    },
  },
  {
    id: "buku",
    image: buku,
    line: "offset",
    title: { id: "Buku", en: "Books" },
    description: {
      id: "Buku dan katalog dengan hasil cetak yang rapi.",
      en: "Books and catalogues, neatly printed.",
    },
  },
  {
    id: "company-profile",
    image: companyProfile,
    line: "offset",
    title: { id: "Company Profile", en: "Company profiles" },
    description: {
      id: "Company profile untuk memperkenalkan perusahaan Anda.",
      en: "Company profiles to introduce your business.",
    },
  },
  // Sablon. Kolom kiri: foto Kaos (±1:1) + 1:1; kanan: 4:3 + 2:3.
  {
    id: "kaos",
    image: kaos,
    line: "sablon",
    title: { id: "Kaos", en: "T-shirts" },
    description: {
      id: "Sablon kaos untuk komunitas dan acara.",
      en: "Screen-printed T-shirts for communities and events.",
    },
  },
  {
    id: "seragam",
    image: seragam,
    line: "sablon",
    title: { id: "Seragam", en: "Uniforms" },
    description: {
      id: "Seragam kantor dan komunitas dengan logo Anda.",
      en: "Office and community uniforms with your logo.",
    },
  },
  {
    id: "totebag",
    image: totebag,
    line: "sablon",
    title: { id: "Totebag", en: "Tote bags" },
    description: {
      id: "Totebag kain dengan sablon desain Anda sendiri.",
      en: "Fabric tote bags, screen-printed with your own design.",
    },
  },
  {
    id: "merchandise",
    image: merchandise,
    line: "sablon",
    title: { id: "Merchandise", en: "Merchandise" },
    description: {
      id: "Souvenir berlogo untuk acara dan hadiah klien.",
      en: "Souvenirs with your logo, for events and client gifts.",
    },
  },
  // Reklame. Kolom kiri: foto Neon Box (±11:8) + Huruf Timbul (16:9) + Huruf
  // Timbul Toko (9:16); kanan: foto Papan Nama (4:3) + Pole Sign (3:4) +
  // 4:3. Billboard sengaja terakhir karena masih placeholder.
  {
    id: "neon-box",
    image: neonBox,
    line: "reklame",
    title: { id: "Neon Box", en: "Neon box" },
    description: {
      id: "Papan nama menyala yang tetap terlihat di malam hari.",
      en: "A lit signboard that stays visible at night.",
    },
  },
  {
    id: "huruf-timbul",
    image: hurufTimbul,
    line: "reklame",
    title: { id: "Huruf Timbul", en: "3D letters" },
    description: {
      id: "Huruf akrilik berlampu LED untuk logo di dalam kantor.",
      en: "Acrylic letters with LED lights, for logos inside offices.",
    },
    article: "jasa-huruf-timbul-led-tangerang",
  },
  {
    id: "huruf-timbul-toko",
    image: hurufTimbulToko,
    line: "reklame",
    title: { id: "Huruf Timbul Toko", en: "Shopfront 3D letters" },
    description: {
      id: "Huruf akrilik dan galvanis berlampu LED untuk fasad toko.",
      en: "Acrylic and galvanised letters with LED lights, for shop facades.",
    },
    article: "jasa-papan-nama-toko-tangerang",
  },
  {
    id: "papan-nama",
    image: papanNama,
    line: "reklame",
    title: { id: "Papan Nama", en: "Signboards" },
    description: {
      id: "Papan nama usaha untuk depan toko dan kantor.",
      en: "Business signboards for shopfronts and offices.",
    },
    article: "jasa-papan-nama-toko-tangerang",
  },
  {
    id: "pole-sign",
    image: poleSign,
    line: "reklame",
    title: { id: "Pole Sign", en: "Pole signs" },
    description: {
      id: "Papan nama di atas tiang. Huruf, papan, dan tiangnya kami buat.",
      en: "A signboard on top of a pole. We make the letters, the board and the pole.",
    },
    article: "jasa-papan-nama-toko-tangerang",
  },
  {
    id: "billboard",
    image: billboard,
    line: "reklame",
    title: { id: "Billboard", en: "Billboards" },
    description: {
      id: "Reklame luar ruang berukuran besar di pinggir jalan.",
      en: "Large outdoor advertising by the roadside.",
    },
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
export const FEATURED_PRODUCTS: { id: string; example: Localized }[] = [
  {
    id: "spanduk",
    example: {
      id: "1 lembar, 3 × 1 m, bahan flexi",
      en: "1 piece, 3 × 1 m, flexi material",
    },
  },
  {
    id: "stiker",
    example: {
      id: "10 rambu K3, 30 × 20 cm, tiga warna",
      en: "10 K3 signs, 30 × 20 cm, three colours",
    },
  },
  {
    id: "kartu-nama",
    example: {
      id: "2 box (2 nama), kertas art carton",
      en: "2 boxes (2 names), art carton paper",
    },
  },
  {
    id: "brosur",
    example: {
      id: "1.000 lembar A4, lipat 3",
      en: "1,000 A4 sheets, folded in three",
    },
  },
  {
    id: "x-banner",
    example: {
      id: "2 set, 60 × 160 cm, dengan rangka",
      en: "2 sets, 60 × 160 cm, with stand",
    },
  },
  {
    id: "kaos",
    example: {
      id: "24 pcs (S 6, M 10, L 8), sablon depan",
      en: "24 pcs (S 6, M 10, L 8), printed on the front",
    },
  },
  {
    id: "kemasan",
    example: { id: "500 box, 15 × 10 × 5 cm", en: "500 boxes, 15 × 10 × 5 cm" },
  },
  {
    id: "neon-box",
    example: {
      id: "1 unit 2 × 1 m untuk depan toko",
      en: "1 unit, 2 × 1 m, for a shopfront",
    },
  },
]

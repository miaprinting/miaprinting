/**
 * Hero Beranda: foto mesin cetak dengan judul, status toko, dan pemesan
 * cepat WhatsApp (dari Konsep A "Chat & Cetak").
 *
 * Di layar lebar, judul di kiri dan kartu pemesan cepat di kanan; di HP
 * keduanya bertumpuk dengan kartu tepat di bawah judul.
 */
import type { ComponentProps, ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Star } from "lucide-react"

import { QuickOrder } from "@/components/beranda/quick-order"
import { ghostButtonClass } from "@/components/kontak/button-styles"
import { OpenStatus } from "@/components/kontak/open-status"
import { CONTACT } from "@/lib/contact"
import { INTL_LOCALE, localized, type Locale } from "@/lib/i18n"
import { PAGES } from "@/lib/navigation"
import { FEATURED_PRODUCTS, getProduct } from "@/lib/products"
import { cn } from "@/lib/utils"
// Import statis: Next.js otomatis membaca ukuran gambar dan membuat
// placeholder blur, sehingga `width`/`height` tidak perlu ditulis manual.
import heroBackground from "@/public/hero-background.webp"

const TEXT = localized({
  // Judul memuat "percetakan" dan lokasi (kata yang dicari orang di Google)
  // serta menyebut reklame, bukan hanya barang cetakan. Kalimat lokasi
  // dibuat `block` agar kalimat produk selalu mulai di baris baru.
  id: {
    eyebrow: "Pesan lewat WhatsApp",
    title: (area: ReactNode) => (
      <>
        <span className="block">Percetakan di {area}.</span> Spanduk, stiker, kaos, sampai papan nama toko.
      </>
    ),
    lead: "Digital printing, offset, sablon, dan reklame di satu tempat. Kirim file atau ide Anda lewat WhatsApp, admin kami bantu memilih bahan dan ukuran, lalu mengirim harga.",
    rating: (value: string, count: string) =>
      `${value} di Google · ${count} ulasan`,
    products: "Lihat semua produk",
  },
  en: {
    eyebrow: "Order on WhatsApp",
    // "T-shirts" tidak boleh terpenggal di tanda hubungnya.
    title: (area: ReactNode) => (
      <>
        <span className="block">Print shop in {area}.</span> Banners, stickers,{" "}
        <span className="whitespace-nowrap">T-shirts</span>, even shop signs.
      </>
    ),
    lead: "Digital printing, offset, screen printing and signage in one place. Send your file or idea on WhatsApp; our admin helps you choose the material and size, then sends you a price.",
    rating: (value: string, count: string) =>
      `${value} on Google · ${count} reviews`,
    products: "See all products",
  },
  ms: {
    eyebrow: "Tempah melalui WhatsApp",
    title: (area: ReactNode) => (
      <>
        <span className="block">Kedai percetakan di {area}.</span> Kain rentang, pelekat,{" "}
        <span className="whitespace-nowrap">baju-T</span>, hingga papan tanda
        kedai.
      </>
    ),
    lead: "Cetakan digital, offset, cetakan skrin dan papan tanda di satu tempat. Hantar fail atau idea anda melalui WhatsApp, admin kami membantu memilih bahan dan saiz, kemudian menghantar harga.",
    rating: (value: string, count: string) =>
      `${value} di Google · ${count} ulasan`,
    products: "Lihat semua produk",
  },
  zh: {
    eyebrow: "通过 WhatsApp 下单",
    title: (area: ReactNode) => (
      <>
        <span className="block">{area} 的印刷店。</span>横幅、贴纸、T 恤，还有店铺招牌。
      </>
    ),
    lead: "数码印刷、胶印、丝网印刷和招牌制作，一站完成。通过 WhatsApp 发送文件或想法，客服会帮您选择材料和尺寸，然后报价。",
    rating: (value: string, count: string) =>
      `Google 评分 ${value} · ${count} 条评价`,
    products: "查看全部产品",
  },
  ja: {
    eyebrow: "WhatsAppで注文",
    title: (area: ReactNode) => (
      <>
        <span className="block">{area}の印刷店。</span>横断幕、ステッカー、Tシャツから店舗看板まで。
      </>
    ),
    lead: "デジタル印刷、オフセット印刷、シルクスクリーン、看板制作をまとめてお任せください。ファイルやアイデアをWhatsAppで送っていただければ、担当者が素材とサイズ選びをお手伝いし、見積もりをお送りします。",
    rating: (value: string, count: string) =>
      `Google評価 ${value} · ${count}件のレビュー`,
    products: "すべての製品を見る",
  },
  ko: {
    eyebrow: "WhatsApp으로 주문",
    title: (area: ReactNode) => (
      <>
        <span className="block">{area}의 인쇄소.</span> 현수막, 스티커, 티셔츠부터 매장 간판까지.
      </>
    ),
    lead: "디지털 인쇄, 오프셋 인쇄, 실크스크린, 간판 제작을 한곳에서. WhatsApp으로 파일이나 아이디어를 보내 주시면 담당자가 재료와 크기 선택을 도와드리고 견적을 보내 드립니다.",
    rating: (value: string, count: string) =>
      `Google 평점 ${value} · 리뷰 ${count}개`,
    products: "모든 제품 보기",
  },
})

/**
 * Menerima semua props bawaan elemen `<section>`; `className` dari luar
 * digabung dengan class default melalui `cn()`.
 *
 * @param locale - Bahasa halaman.
 */
export function Hero({
  locale,
  className,
  ...props
}: ComponentProps<"section"> & { locale: Locale }) {
  const { area, googleRating } = CONTACT
  const text = TEXT[locale]
  const number = (value: number) => value.toLocaleString(INTL_LOCALE[locale])
  // Pilihan di pemesan cepat: produk pilihan Beranda beserta contoh isiannya.
  const orderOptions = FEATURED_PRODUCTS.map(({ id, example }) => ({
    title: getProduct(id).title[locale],
    example: example[locale],
    indonesian: getProduct(id).title.id,
  }))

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
            {text.eyebrow}
          </p>
          <h1
            id="beranda-judul"
            className="font-heading text-4xl font-bold tracking-tight text-balance text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]"
          >
            {text.title(<Place name={area ?? "Tangerang"} />)}
          </h1>
          <p className="max-w-xl text-base text-pretty text-white/80 sm:text-xl">
            {text.lead}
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
                {text.rating(
                  number(googleRating.value),
                  number(googleRating.count)
                )}
              </a>
            )}
          </div>
          {/* Di HP disembunyikan agar kartu pemesan cepat naik ke layar
              pertama; tautan yang sama ada di bagian produk. */}
          <Link
            href={PAGES.products[locale]}
            className={cn(
              ghostButtonClass,
              "-ml-4 hidden h-12 text-base sm:inline-flex"
            )}
          >
            {text.products}
            <ArrowRight
              aria-hidden
              className="transition-transform group-hover/button:translate-x-0.5"
            />
          </Link>
        </div>

        <QuickOrder options={orderOptions} />
      </div>
    </section>
  )
}

/**
 * Nama lokasi di judul: tiap bagian yang dipisah koma tidak terpenggal,
 * jadi "Pasar Kemis" tidak terbelah di dua baris.
 */
function Place({ name }: { name: string }) {
  return name.split(", ").map((part, index) => (
    <span key={part}>
      {index > 0 && ", "}
      <span className="whitespace-nowrap">{part}</span>
    </span>
  ))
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

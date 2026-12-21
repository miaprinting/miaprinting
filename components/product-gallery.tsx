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
 *
 * Daftar produk dan fotonya ada di `lib/products.ts`; urutan di sana sudah
 * diatur agar tinggi kedua kolom masonry seimbang.
 */
import type { ComponentProps } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "@/components/icons"

import { AiBadge } from "@/components/ai-badge"
import { articleFromIdSlug, articlePath } from "@/lib/articles"
import { localized, type Locale } from "@/lib/i18n"
import { PRODUCTS } from "@/lib/products"
import type { ServiceLineId } from "@/lib/service-lines"
import { cn } from "@/lib/utils"

const TEXT = localized({
  id: {
    more: "Selengkapnya",
    moreLabel: (product: string, article: string) =>
      `Selengkapnya tentang ${product}: ${article}`,
  },
  en: {
    more: "Read more",
    moreLabel: (product: string, article: string) =>
      `More about ${product}: ${article}`,
  },
  ms: {
    more: "Selanjutnya",
    moreLabel: (product: string, article: string) =>
      `Lebih lanjut tentang ${product}: ${article}`,
  },
  zh: {
    more: "了解更多",
    moreLabel: (product: string, article: string) =>
      `了解更多关于${product}的信息：${article}`,
  },
  ja: {
    more: "詳しく見る",
    moreLabel: (product: string, article: string) =>
      `${product}について詳しく：${article}`,
  },
  ko: {
    more: "자세히 보기",
    moreLabel: (product: string, article: string) =>
      `${product} 자세히 보기: ${article}`,
  },
})

/**
 * Komponen galeri produk untuk satu lini layanan.
 *
 * Menerima semua props bawaan elemen `<div>`; `className` dari luar digabung
 * dengan class default melalui `cn()`.
 *
 * @param locale - Bahasa halaman.
 * @param line - Lini layanan yang produknya ditampilkan.
 *
 * @example
 * <ProductGallery locale="id" line="offset" className="mt-8" />
 */
export function ProductGallery({
  locale,
  line,
  className,
  ...props
}: ComponentProps<"div"> & { locale: Locale; line: ServiceLineId }) {
  const text = TEXT[locale]
  const products = PRODUCTS.filter((product) => product.line === line)

  return (
    <div
      // `gap-4` di sini mengatur jarak antar-kolom; jarak vertikal antar-item
      // diatur oleh `mb-4` pada tiap <figure>.
      className={cn("columns-1 gap-4 sm:columns-2", className)}
      {...props}
    >
      {products.map((product) => {
        // Artikel terkait dalam bahasa halaman (bila ada), ditampilkan
        // sebagai link di pojok foto.
        const article = product.article
          ? articleFromIdSlug(product.article, locale)
          : undefined
        const title = product.title[locale]

        return (
          <figure
            key={product.id}
            // `break-inside-avoid` mencegah satu kartu terpotong ke dua kolom.
            // `group` dipakai untuk efek hover pada gambar di dalamnya.
            className="group relative mb-4 break-inside-avoid overflow-hidden rounded-2xl border border-white/10 bg-card"
          >
            <Image
              src={product.image}
              alt={title}
              placeholder="blur"
              // Lebar tampil tiap kolom: ±360px di `lg` (galeri mengisi 2/3
              // kontainer), setengah layar di `sm`, dan selebar layar di mobile.
              sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
              // `h-auto` menjaga rasio asli gambar, kunci tampilan masonry.
              className="h-auto w-full transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
            />

            {product.ai && <AiBadge />}

            {/* Link ke artikel terkait, sebagai pil kaca di pojok kanan
                atas agar foto (yang bisa pendek, mis. 16:9) tidak makin
                tertutup keterangan. */}
            {article && (
              <Link
                href={articlePath(article)}
                aria-label={text.moreLabel(title, article.title)}
                className="absolute top-3 right-3 z-10 inline-flex h-9 items-center gap-1.5 rounded-full border border-white/20 bg-black/45 px-3.5 text-sm font-medium text-white backdrop-blur-md transition-colors outline-none hover:bg-black/65 focus-visible:ring-3 focus-visible:ring-white/50"
              >
                {text.more}
                <ArrowRight aria-hidden className="size-4" />
              </Link>
            )}

            {/* Keterangan di bawah gambar. Gradasi hitam agar teks putih
                tetap terbaca di atas foto apa pun. */}
            <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/85 via-black/50 to-transparent p-5 pt-16">
              <h3 className="font-heading text-lg font-bold text-white">
                {title}
              </h3>
              <p className="mt-1 text-sm text-pretty text-white/75">
                {product.description[locale]}
              </p>
            </figcaption>
          </figure>
        )
      })}
    </div>
  )
}

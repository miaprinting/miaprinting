/**
 * Isi sementara untuk halaman yang kontennya belum dibuat ("segera hadir").
 *
 * Saat ini dipakai halaman Tentang di setiap bahasa (`components/about-page.tsx`)
 * agar link di Navbar tidak berujung ke halaman 404. Saat konten halaman sudah siap, ganti pemakaian
 * komponen ini di `page.tsx` halaman tersebut.
 */
import Link from "next/link"
import { ArrowRight } from "@/components/icons"

import { buttonVariants } from "@/components/ui/button"
import { localized, type Locale } from "@/lib/i18n"
import { PAGES } from "@/lib/navigation"
import { cn } from "@/lib/utils"

const TEXT = localized({
  id: {
    text: "Halaman ini sedang kami siapkan. Sementara itu, lihat apa saja yang bisa kami cetak di halaman Produk.",
    products: "Lihat Produk",
  },
  en: {
    text: "We are still preparing this page. In the meantime, see what we can print on the Products page.",
    products: "See Products",
  },
  ms: {
    text: "Halaman ini sedang kami sediakan. Sementara itu, lihat apa yang boleh kami cetak di halaman Produk.",
    products: "Lihat Produk",
  },
  zh: {
    text: "本页面正在准备中。您可以先到产品页面，看看我们能印刷哪些产品。",
    products: "查看产品",
  },
  ja: {
    text: "このページは現在準備中です。それまでの間、製品ページで当店が印刷できるものをご覧ください。",
    products: "製品を見る",
  },
  ko: {
    text: "이 페이지는 준비 중입니다. 그동안 제품 페이지에서 저희가 인쇄할 수 있는 제품을 둘러보세요.",
    products: "제품 보기",
  },
})

/**
 * Komponen halaman "segera hadir".
 *
 * @param eyebrow - Label kecil di atas judul (nama halaman).
 * @param title - Judul utama halaman.
 *
 * @example
 * <ComingSoon locale="id" eyebrow="Kontak" title="Hubungi Kami" />
 */
export function ComingSoon({
  locale,
  eyebrow,
  title,
}: {
  locale: Locale
  eyebrow: string
  title: string
}) {
  return (
    // Latar gelap (class `dark`) seperti halaman Produk, agar teks putih
    // Navbar kaca tetap terbaca.
    <main className="dark flex flex-1 flex-col bg-background text-foreground">
      {/* `flex-1` + `justify-center`: isi berada di tengah layar secara
          vertikal. `py-32` memberi ruang untuk Navbar yang mengambang. */}
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-4 py-32 sm:px-6">
        <p className="text-sm font-medium tracking-widest text-muted-foreground uppercase">
          {eyebrow}
        </p>
        <h1 className="mt-3 max-w-2xl font-heading text-4xl font-bold tracking-tight text-balance sm:text-5xl">
          {title}
        </h1>
        <p className="mt-5 max-w-xl text-lg text-pretty text-muted-foreground">
          {TEXT[locale].text}
        </p>
        {/* Tombol kaca, senada dengan `glassButtonClass` di
            `components/kontak/button-styles.ts`.
            `cn()` diperlukan agar class di sini menimpa class bawaan
            `buttonVariants` yang bentrok (mis. `rounded-lg`, `text-sm`). */}
        <Link
          href={PAGES.products[locale]}
          className={cn(
            buttonVariants({
              className:
                "mt-10 h-12 self-start rounded-full border-white/15 bg-white/10 px-6 text-base text-white backdrop-blur-sm hover:bg-white/20 has-data-[icon=inline-end]:pr-5",
            })
          )}
        >
          {TEXT[locale].products}
          <ArrowRight
            data-icon="inline-end"
            className="transition-transform group-hover/button:translate-x-0.5"
          />
        </Link>
      </div>
    </main>
  )
}

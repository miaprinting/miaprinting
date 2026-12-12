/**
 * Isi halaman 404 ("halaman tidak ditemukan") untuk setiap bahasa.
 *
 * Dipakai `not-found.tsx` di root layout setiap bahasa, mis.
 * `app/(id)/not-found.tsx` dan `app/(en)/en/not-found.tsx`. Halaman
 * ini dirender di dalam root layout bahasanya (Navbar, Footer, dan tombol
 * WhatsApp tetap tampil), dan Next.js otomatis menambahkan
 * `<meta name="robots" content="noindex">` agar tidak diindeks mesin pencari.
 *
 * Menggantikan halaman 404 bawaan Next.js yang berbahasa Inggris dan
 * mengikuti mode terang/gelap sistem operasi: di mode terang latarnya putih,
 * sehingga teks putih Navbar kaca tidak terlihat.
 */
import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "@/components/icons"

import { buttonVariants } from "@/components/ui/button"
import { localized, type Locale } from "@/lib/i18n"
import { PAGES } from "@/lib/navigation"
import { cn } from "@/lib/utils"

const TEXT = localized({
  id: {
    title: "Halaman Tidak Ditemukan",
    text: "Alamat yang Anda buka tidak ada atau sudah dipindahkan. Kembali ke beranda, atau lihat apa saja yang bisa kami cetak.",
    home: "Kembali ke Beranda",
    products: "Lihat Produk",
  },
  en: {
    title: "Page Not Found",
    text: "The address you opened does not exist or has moved. Go back to the home page, or see what we can print.",
    home: "Back to Home",
    products: "See Products",
  },
  ms: {
    title: "Halaman Tidak Ditemui",
    text: "Alamat yang anda buka tidak wujud atau telah dipindahkan. Kembali ke halaman utama, atau lihat apa yang boleh kami cetak.",
    home: "Kembali ke Halaman Utama",
    products: "Lihat Produk",
  },
  zh: {
    title: "页面不存在",
    text: "您打开的地址不存在或已移动。请返回首页，或看看我们能印刷哪些产品。",
    home: "返回首页",
    products: "查看产品",
  },
  ja: {
    title: "ページが見つかりません",
    text: "お探しのページは存在しないか、移動した可能性があります。ホームに戻るか、当店で印刷できる製品をご覧ください。",
    home: "ホームに戻る",
    products: "製品を見る",
  },
  ko: {
    title: "페이지를 찾을 수 없습니다",
    text: "열려고 한 주소가 없거나 다른 곳으로 옮겨졌습니다. 홈으로 돌아가거나 저희가 인쇄할 수 있는 제품을 둘러보세요.",
    home: "홈으로 돌아가기",
    products: "제품 보기",
  },
})

/**
 * Judul tab sendiri, agar tidak sama dengan judul beranda (diwarisi dari
 * root layout). Menjadi mis. "Halaman Tidak Ditemukan | Mia Printing".
 */
export function notFoundMetadata(locale: Locale): Metadata {
  return { title: TEXT[locale].title }
}

export function NotFoundPage({ locale }: { locale: Locale }) {
  const text = TEXT[locale]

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
          {text.title}
        </h1>
        <p className="mt-5 max-w-xl text-lg text-pretty text-muted-foreground">
          {text.text}
        </p>

        {/* Tombol: bertumpuk di mobile, sejajar mulai breakpoint `sm`.
            Gaya kaca + ghost senada dengan `glassButtonClass` &
            `ghostButtonClass` di `components/kontak/button-styles.ts`. */}
        <div className="mt-10 flex flex-col items-start gap-3 sm:flex-row sm:gap-4">
          <Link
            href={PAGES.home[locale]}
            className={cn(
              buttonVariants({
                className:
                  "h-12 rounded-full border-white/15 bg-white/10 px-6 text-base text-white backdrop-blur-sm hover:bg-white/20",
              })
            )}
          >
            {text.home}
          </Link>
          <Link
            href={PAGES.products[locale]}
            className={cn(
              buttonVariants({
                variant: "ghost",
                className:
                  "h-12 rounded-full px-6 text-base text-white hover:bg-white/10 hover:text-white has-data-[icon=inline-end]:pr-5 dark:hover:bg-white/10",
              })
            )}
          >
            {text.products}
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

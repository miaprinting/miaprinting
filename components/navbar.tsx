"use client"

/**
 * Navbar — bilah navigasi mengambang di bagian atas setiap halaman.
 *
 * Tampil sebagai "pil" kaca gelap (glassmorphism): latar hitam transparan +
 * `backdrop-blur`, sehingga isi halaman di belakangnya terlihat samar dan
 * teks putihnya tetap terbaca di atas bagian berlatar gelap maupun terang
 * (Beranda punya keduanya). Di layar kecil (< `md`), daftar menu
 * disembunyikan di balik tombol hamburger, tetapi tombol pilihan bahasa tetap
 * kelihatan di bilahnya.
 *
 * Komponen ini adalah Client Component (`"use client"`) karena menyimpan
 * state buka/tutup menu mobile dan membaca alamat halaman yang sedang tampil.
 */
import { useState, type ComponentProps } from "react"
import Image, { type StaticImageData } from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu as LanguageMenuParts } from "@base-ui/react/menu"
import { Check, ChevronDown, Globe, Menu, X } from "@/components/icons"

import { Button, buttonVariants } from "@/components/ui/button"
import {
  HTML_LANG,
  LANGUAGE_NAME,
  LOCALES,
  localized,
  type Locale,
  type Localized,
} from "@/lib/i18n"
import {
  languageHrefs,
  NAV_ITEMS,
  PAGES,
  type LanguageGroup,
} from "@/lib/navigation"
import { cn } from "@/lib/utils"
import logoLatarGelap from "@/public/logo-mia-printing-latar-gelap.svg"

/**
 * Logo lengkap (dengan tagline) untuk latar gelap, sama dengan di Footer.
 * Impor `.svg` bertipe `any` di Next.js, jadi tipenya ditegaskan di sini.
 */
const LOGO: StaticImageData = logoLatarGelap

const TEXT = localized({
  id: {
    nav: "Navigasi utama",
    open: "Buka menu",
    close: "Tutup menu",
    language: "Pilih bahasa",
  },
  en: {
    nav: "Main navigation",
    open: "Open menu",
    close: "Close menu",
    language: "Choose language",
  },
  ms: {
    nav: "Navigasi utama",
    open: "Buka menu",
    close: "Tutup menu",
    language: "Pilih bahasa",
  },
  zh: {
    nav: "主导航",
    open: "打开菜单",
    close: "关闭菜单",
    language: "选择语言",
  },
  ja: {
    nav: "メインナビゲーション",
    open: "メニューを開く",
    close: "メニューを閉じる",
    language: "言語を選択",
  },
  ko: {
    nav: "주 메뉴",
    open: "메뉴 열기",
    close: "메뉴 닫기",
    language: "언어 선택",
  },
})

/**
 * Efek kaca yang dipakai bersama oleh bilah utama dan panel menu mobile.
 * Latarnya gelap (bukan putih transparan) agar teks putih tetap kontras saat
 * bilah melintas di atas bagian terang.
 */
const glass =
  "border border-white/10 bg-neutral-950/70 shadow-lg shadow-black/20 backdrop-blur-md"

/**
 * Warna tombol menu di atas kaca. Menimpa warna hover bawaan varian `ghost`
 * (abu-abu muda) agar tetap transparan dan teksnya tetap putih.
 */
const itemColors =
  "text-white/80 hover:bg-white/10 hover:text-white dark:hover:bg-white/10"

/**
 * Satu item menu: `<Link>` ke halaman tujuan dengan tampilan tombol `ghost`
 * dari `buttonVariants`.
 *
 * @param onNavigate - Dipanggil saat link berpindah halaman (dipakai menu
 *   mobile untuk menutup panelnya).
 */
function NavItem({
  label,
  href,
  className,
  onNavigate,
}: {
  label: string
  href: string
  className?: string
  onNavigate?: () => void
}) {
  return (
    <Link
      href={href}
      onNavigate={onNavigate}
      className={cn(buttonVariants({ variant: "ghost", className }))}
    >
      {label}
    </Link>
  )
}

/**
 * Pilihan bahasa: tombol berisi nama bahasa halaman ini, yang membuka daftar
 * semua bahasa situs. Setiap nama ditulis dalam bahasanya sendiri ("日本語",
 * bukan "Jepang"), supaya pengunjung mengenali bahasanya walau belum bisa
 * membaca bahasa halaman yang sedang tampil.
 *
 * Isinya tautan `<a>` biasa (`Menu.LinkItem`) karena setiap bahasa punya
 * root layout sendiri, jadi halamannya dimuat ulang penuh.
 *
 * @param hrefs - Alamat halaman ini di setiap bahasa, dari `languageHrefs()`.
 */
function LanguageMenu({
  locale,
  hrefs,
}: {
  locale: Locale
  hrefs: Localized
}) {
  const text = TEXT[locale]

  return (
    // `modal={false}`: halaman tetap bisa digulir selama daftarnya terbuka.
    <LanguageMenuParts.Root modal={false}>
      <LanguageMenuParts.Trigger
        aria-label={`${text.language}: ${LANGUAGE_NAME[locale]}`}
        className={cn(
          buttonVariants({ variant: "ghost" }),
          "h-10 gap-1.5 rounded-full border border-white/15 px-3.5 text-sm data-popup-open:bg-white/10 data-popup-open:text-white",
          itemColors
        )}
      >
        <Globe aria-hidden className="size-4" />
        {LANGUAGE_NAME[locale]}
        <ChevronDown aria-hidden className="-mr-1 size-3.5 opacity-70" />
      </LanguageMenuParts.Trigger>
      <LanguageMenuParts.Portal>
        {/* `z-50`: di atas Navbar (`z-40`), sejajar tombol WhatsApp. */}
        <LanguageMenuParts.Positioner
          side="bottom"
          align="end"
          sideOffset={8}
          className="z-50 outline-none"
        >
          <LanguageMenuParts.Popup
            className={cn(
              glass,
              "min-w-44 origin-(--transform-origin) rounded-2xl p-1.5 text-white outline-none transition-[scale,opacity] duration-150 data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:transition-none"
            )}
          >
            {LOCALES.map((target) => (
              <LanguageMenuParts.LinkItem
                key={target}
                href={hrefs[target]}
                hrefLang={HTML_LANG[target]}
                lang={HTML_LANG[target]}
                aria-current={target === locale ? "page" : undefined}
                className="flex h-10 items-center justify-between gap-6 rounded-xl px-3 text-sm text-white/80 outline-none select-none data-highlighted:bg-white/10 data-highlighted:text-white aria-[current=page]:text-white"
              >
                {LANGUAGE_NAME[target]}
                {target === locale && (
                  <Check aria-hidden className="size-4 text-cyan-300" />
                )}
              </LanguageMenuParts.LinkItem>
            ))}
          </LanguageMenuParts.Popup>
        </LanguageMenuParts.Positioner>
      </LanguageMenuParts.Portal>
    </LanguageMenuParts.Root>
  )
}

/**
 * Komponen Navbar.
 *
 * Menerima semua props bawaan elemen `<header>`; `className` dari luar
 * digabung dengan class default melalui `cn()`.
 *
 * @param locale - Bahasa halaman.
 * @param languageLinks - Setiap halaman dalam semua bahasanya
 *   (`getLanguageLinks()`), untuk pilihan bahasa.
 */
export function Navbar({
  locale,
  languageLinks,
  className,
  ...props
}: ComponentProps<"header"> & {
  locale: Locale
  languageLinks: LanguageGroup[]
}) {
  /** `true` saat panel menu mobile sedang terbuka. */
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const text = TEXT[locale]
  const items = NAV_ITEMS.map(({ page, label }) => ({
    label: label[locale],
    href: PAGES[page][locale],
  }))
  const hrefs = languageHrefs(languageLinks, pathname)

  return (
    <header
      className={cn(
        // `fixed` + `z-40`: menempel di atas saat di-scroll, tetapi masih di
        // bawah tombol WhatsApp (`z-50`). `pointer-events-none` agar area
        // kosong di sekitar pil tidak menghalangi klik ke konten di bawahnya;
        // bilah & panel mengaktifkannya kembali dengan `pointer-events-auto`.
        "pointer-events-none fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6",
        // Di halaman artikel, Navbar minggir selama pembaca menggulir ke
        // bawah (`data-reading` dari `ReadingBar`), kecuali menunya sedang
        // terbuka atau ada isinya yang sedang difokus.
        "transition-transform duration-300 motion-reduce:transition-none in-data-[reading=down]:not-focus-within:not-has-aria-expanded:-translate-y-24",
        className
      )}
      {...props}
    >
      <nav aria-label={text.nav} className="mx-auto max-w-5xl">
        <div
          className={cn(
            glass,
            "pointer-events-auto flex h-14 items-center justify-between rounded-full pr-2 pl-5"
          )}
        >
          {/* Logo: kembali ke beranda. Ikut menutup menu mobile bila sedang
              terbuka. Teks `alt` menjadi nama link bagi screen reader. SVG
              disajikan apa adanya (Next.js otomatis memakai `unoptimized`);
              `loading="eager"` karena logo selalu tampil di layar pertama. */}
          <Link
            href={PAGES.home[locale]}
            onNavigate={() => setOpen(false)}
            className="rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-white/50"
          >
            {/* `h-11` (44px) menyisakan ±6px di atas & bawah dalam bilah
                setinggi `h-14`. */}
            <Image
              src={LOGO}
              alt="Mia Printing"
              loading="eager"
              className="h-11 w-auto"
            />
          </Link>

          {/* Menu desktop: tampil sejajar mulai breakpoint `md`, ditutup
              pilihan bahasa. */}
          <ul className="hidden items-center gap-1 md:flex">
            {items.map((item) => (
              <li key={item.href}>
                <NavItem
                  {...item}
                  className={cn("h-10 rounded-full px-4 text-sm", itemColors)}
                />
              </li>
            ))}
            <li className="ml-1">
              <LanguageMenu locale={locale} hrefs={hrefs} />
            </li>
          </ul>

          {/* Di mobile: pilihan bahasa selalu kelihatan, lalu tombol
              hamburger. `aria-expanded:*` menimpa warna bawaan varian `ghost`
              saat menu terbuka. */}
          <div className="flex items-center gap-1.5 md:hidden">
            <LanguageMenu locale={locale} hrefs={hrefs} />
            <Button
              variant="ghost"
              size="icon-lg"
              aria-label={open ? text.close : text.open}
              aria-expanded={open}
              aria-controls="menu-mobile"
              onClick={() => setOpen((value) => !value)}
              className="size-10 rounded-full text-white hover:bg-white/10 hover:text-white aria-expanded:bg-white/10 aria-expanded:text-white dark:hover:bg-white/10"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </Button>
          </div>
        </div>

        {/* Panel menu mobile: muncul di bawah bilah saat hamburger ditekan,
            dengan animasi fade + geser dari tw-animate-css. */}
        <ul
          id="menu-mobile"
          className={cn(
            glass,
            "pointer-events-auto mt-2 flex-col gap-1 rounded-3xl p-2 animate-in duration-200 fade-in slide-in-from-top-2 motion-reduce:animate-none md:hidden",
            open ? "flex" : "hidden"
          )}
        >
          {items.map((item) => (
            <li key={item.href}>
              <NavItem
                {...item}
                className={cn(
                  "h-11 w-full justify-start rounded-2xl px-4 text-base",
                  itemColors
                )}
                // Navbar ada di root layout sehingga state-nya bertahan
                // antarhalaman; tutup panel setelah pindah halaman.
                onNavigate={() => setOpen(false)}
              />
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

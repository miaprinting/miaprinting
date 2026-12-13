"use client"

/**
 * Tombol WhatsApp mengambang (floating action button).
 *
 * Dirender sekali di root layout setiap bahasa (`RootDocument`), sehingga
 * tampil di pojok kanan bawah pada setiap halaman. Membuka chat ke nomor
 * WhatsApp di `lib/contact.ts` dengan pesan pembuka yang sudah terisi, dalam
 * bahasa halaman.
 *
 * Halaman artikel punya bar sendiri di dasar layar berisi tombol chat
 * (`ReadingBar`, dan bar di daftar artikel), jadi di sana tombol bulat ini
 * digantikan ruang kosong setinggi bar itu, supaya kaki halaman tidak
 * tertutup.
 *
 * Client Component karena perlu tahu halaman mana yang tampil.
 */
import type { ComponentProps } from "react"
import { useSelectedLayoutSegments } from "next/navigation"

import { useLocale } from "@/components/locale-provider"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { whatsappHref, whatsappMessage } from "@/lib/contact"
import { localized } from "@/lib/i18n"
import { PAGES } from "@/lib/navigation"
import { cn } from "@/lib/utils"

const TEXT = localized({
  id: { message: "saya mau bertanya.", label: "Chat via WhatsApp" },
  en: { message: "I have a question.", label: "Chat on WhatsApp" },
  ms: { message: "saya ingin bertanya.", label: "Sembang di WhatsApp" },
  zh: { message: "我想咨询一下。", label: "通过 WhatsApp 聊天" },
  ja: { message: "質問があります。", label: "WhatsAppでチャット" },
  ko: { message: "문의드립니다.", label: "WhatsApp으로 채팅하기" },
})

/**
 * Komponen tombol chat WhatsApp.
 *
 * Berupa link (`<a>`) ke wa.me yang dibuka di tab baru. Menerima semua props
 * bawaan elemen `<a>`, dan `className` dari luar digabung dengan class
 * default melalui `cn()`.
 *
 * @param articleSlugs - Slug semua artikel bahasa ini. Alamat artikel yang
 *   tidak ada (halaman 404) tetap mendapat tombol ini.
 */
export function WhatsAppButton({
  articleSlugs,
  className,
  ...props
}: ComponentProps<"a"> & { articleSlugs: string[] }) {
  const locale = useLocale()
  const text = TEXT[locale]
  // Bagian rute yang tampil, mis. ["artikel", "<slug>"] atau
  // ["en", "articles", "<slug>"] (bahasa selain Indonesia punya awalan).
  const segments = useSelectedLayoutSegments()
  const [section, slug] = locale === "id" ? segments : segments.slice(1)
  // Nama folder daftar artikel, mis. "artikel" dari "/artikel".
  const articleSection = PAGES.articles[locale].split("/").pop()
  const inArticles = section === articleSection
  const isArticleList = inArticles && !slug

  if (inArticles && slug && articleSlugs.includes(slug)) {
    return <BarSpace className="lg:hidden" />
  }

  return (
    <>
      {isArticleList && <BarSpace className="sm:hidden" />}
      <a
        href={whatsappHref(
          whatsappMessage(locale, (lang) => TEXT[lang].message)
        )}
        target="_blank"
        rel="noopener noreferrer"
        // Tombol hanya berisi ikon, jadi label ini yang dibacakan screen reader.
        aria-label={text.label}
        className={cn(
          // `fixed` + `z-50`: menempel di pojok kanan bawah, di atas konten lain.
          "group fixed right-4 bottom-4 z-50 flex items-center rounded-full outline-none sm:right-6 sm:bottom-6",
          isArticleList && "max-sm:hidden",
          className
        )}
        {...props}
      >
        {/* Label kaca di kiri tombol, hanya di layar lebar. */}
        <span
          aria-hidden
          className="-mr-4 hidden items-center rounded-l-full border border-r-0 border-white/70 bg-white/80 py-2 pr-7 pl-4 text-sm font-semibold text-[#128C4B] shadow-lg shadow-black/10 backdrop-blur-xl transition-all duration-300 group-hover:pr-9 md:flex"
        >
          {text.label}
        </span>
        {/* `#25D366` adalah warna hijau resmi WhatsApp. */}
        <span className="relative flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/25 transition-transform group-hover:scale-105 group-focus-visible:ring-4 group-focus-visible:ring-[#25D366]/50 group-active:scale-95">
          {/* Gelombang berdenyut; mati bila pengguna memilih kurangi animasi. */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366] opacity-40 motion-safe:animate-ping motion-safe:[animation-duration:2s]"
          />
          <WhatsAppIcon className="relative size-7" />
        </span>
      </a>
    </>
  )
}

/** Ruang setinggi bar bawah, sewarna Footer di atasnya. */
function BarSpace({ className }: { className: string }) {
  return <div aria-hidden className={cn("dark h-17 bg-background", className)} />
}

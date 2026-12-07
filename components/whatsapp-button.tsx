"use client"

/**
 * Tombol WhatsApp mengambang (floating action button).
 *
 * Dirender sekali di `app/layout.tsx`, sehingga tampil di pojok kanan bawah
 * pada setiap halaman. Membuka chat ke nomor WhatsApp di `lib/contact.ts`
 * dengan pesan pembuka yang sudah terisi.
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

import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { CONTACT, whatsappHref } from "@/lib/contact"
import { cn } from "@/lib/utils"

/**
 * Komponen tombol chat WhatsApp.
 *
 * Berupa link (`<a>`) ke wa.me yang dibuka di tab baru. Menerima semua props
 * bawaan elemen `<a>`, dan `className` dari luar digabung dengan class
 * default melalui `cn()`.
 */
export function WhatsAppButton({ className, ...props }: ComponentProps<"a">) {
  // Bagian rute yang tampil, mis. ["artikel", "<slug>"]. Bukan alamatnya,
  // supaya halaman 404 di bawah `/artikel/` tetap punya tombol ini.
  const [section, slug] = useSelectedLayoutSegments()
  const isArticleList = section === "artikel" && !slug

  if (section === "artikel" && slug) {
    return <BarSpace className="lg:hidden" />
  }

  return (
    <>
      {isArticleList && <BarSpace className="sm:hidden" />}
      <a
        href={whatsappHref(`Halo ${CONTACT.name}, saya mau bertanya.`)}
        target="_blank"
        rel="noopener noreferrer"
        // Tombol hanya berisi ikon, jadi label ini yang dibacakan screen reader.
        aria-label="Chat via WhatsApp"
        className={cn(
          // `fixed` + `z-50`: menempel di pojok kanan bawah, di atas konten lain.
          // `#25D366` adalah warna hijau resmi WhatsApp.
          "fixed right-4 bottom-4 z-50 flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/25 transition-transform outline-none hover:scale-105 focus-visible:ring-4 focus-visible:ring-[#25D366]/50 active:scale-95 sm:right-6 sm:bottom-6",
          isArticleList && "max-sm:hidden",
          className
        )}
        {...props}
      >
        <WhatsAppIcon className="size-7" />
      </a>
    </>
  )
}

/** Ruang setinggi bar bawah, sewarna Footer di atasnya. */
function BarSpace({ className }: { className: string }) {
  return <div aria-hidden className={cn("dark h-17 bg-background", className)} />
}

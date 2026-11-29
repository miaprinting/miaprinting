/**
 * Tombol WhatsApp mengambang (floating action button).
 *
 * Dirender sekali di `app/layout.tsx`, sehingga selalu tampil di pojok kanan
 * bawah pada setiap halaman. Membuka chat ke nomor WhatsApp di
 * `lib/contact.ts` dengan pesan pembuka yang sudah terisi.
 */
import type { ComponentProps } from "react"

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
  return (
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
        className
      )}
      {...props}
    >
      <WhatsAppIcon className="size-7" />
    </a>
  )
}

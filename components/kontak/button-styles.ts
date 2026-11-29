/**
 * Gaya tombol yang dipakai bersama oleh bagian-bagian halaman Kontak.
 *
 * Dibangun dari `buttonVariants` (shadcn) supaya tetap mewarisi gaya fokus,
 * ukuran ikon, dan efek tekan bawaan; `cn()` membuat class di sini menimpa
 * class bawaan yang bentrok (mis. `rounded-lg`, `text-sm`). Bisa dipakai
 * pada `<a>` maupun `<button>`.
 */
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

/** Tombol kaca (sekunder), senada dengan tombol "Pesan Sekarang" di Hero beranda. */
export const glassButtonClass = cn(
  buttonVariants({
    className:
      "h-11 gap-2 rounded-full border-white/15 bg-white/10 px-4 text-[0.9375rem] text-white backdrop-blur-sm hover:bg-white/20",
  })
)

/** Tombol transparan untuk tautan pendamping (latar baru muncul saat hover). */
export const ghostButtonClass = cn(
  buttonVariants({
    variant: "ghost",
    className:
      "h-11 gap-2 rounded-full px-4 text-[0.9375rem] text-white/85 hover:bg-white/10 hover:text-white dark:hover:bg-white/10",
  })
)

/**
 * Tombol utama hijau WhatsApp. Teksnya gelap (bukan putih) agar kontras di
 * atas hijau `#25D366` tetap terbaca (± 10:1).
 */
export const whatsappButtonClass = cn(
  buttonVariants({
    className:
      "h-12 gap-2.5 rounded-full bg-[#25D366] px-6 text-base font-semibold text-[#03200d] hover:bg-[#45e285] focus-visible:border-[#25D366] focus-visible:ring-[#25D366]/40",
  })
)

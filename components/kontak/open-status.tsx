"use client"

/**
 * Lencana status toko, mis. "Buka sekarang · tutup pukul 20.00".
 *
 * Status dihitung di browser dari `CONTACT.openingHours` menurut zona waktu
 * toko, lalu diperbarui otomatis setiap pergantian menit. Di server (dan saat
 * hydration) lencana belum dirender karena jam pengunjung belum diketahui;
 * setelah itu lencana muncul dengan animasi fade. Bila jam buka belum diisi,
 * komponen tidak menampilkan apa pun.
 */
import { useLocale } from "@/components/locale-provider"
import { useCurrentMinute } from "@/hooks/use-current-minute"
import { CONTACT } from "@/lib/contact"
import { localized } from "@/lib/i18n"
import { getOpenStatus } from "@/lib/opening-hours"
import { cn } from "@/lib/utils"

/** Versi singkat status, untuk judul kartu Jam buka. */
const COMPACT = localized({
  id: { open: "Buka", closed: "Tutup" },
  en: { open: "Open", closed: "Closed" },
  ms: { open: "Buka", closed: "Tutup" },
  zh: { open: "营业中", closed: "休息中" },
  ja: { open: "営業中", closed: "営業時間外" },
  ko: { open: "영업 중", closed: "영업 종료" },
})

/**
 * @param compact - Versi singkat ("Buka" / "Tutup") untuk judul kartu Jam buka.
 *   Bahasanya mengikuti halaman (`useLocale()`).
 * @param className - Class tambahan untuk lencana.
 */
export function OpenStatus({
  compact = false,
  className,
}: {
  compact?: boolean
  className?: string
}) {
  const locale = useLocale()
  const now = useCurrentMinute()
  const opening = CONTACT.openingHours
  if (!opening || !now) return null

  const status = getOpenStatus(opening, now, locale)
  const compactText = COMPACT[locale]

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-sm text-foreground/90 animate-in duration-300 fade-in motion-reduce:animate-none",
        compact && "px-3 py-1 text-[0.8125rem]",
        className
      )}
    >
      {/* Titik hijau saat buka, kuning saat tutup. */}
      <span
        aria-hidden
        className={cn(
          "size-2 rounded-full ring-4",
          status.isOpen
            ? "bg-green-400 ring-green-400/20"
            : "bg-amber-400 ring-amber-400/20"
        )}
      />
      {compact
        ? status.isOpen
          ? compactText.open
          : compactText.closed
        : status.text}
    </span>
  )
}

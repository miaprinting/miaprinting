"use client"

/**
 * Tabel jam buka mingguan, dengan penanda "Hari ini".
 *
 * Baris tabel sudah ikut dirender di server. Penanda "Hari ini" baru muncul
 * di browser karena bergantung pada tanggal saat ini (lihat
 * `useCurrentMinute`). Bila jam buka belum diisi, tampil "Jam buka belum diisi".
 */
import { useCurrentMinute } from "@/hooks/use-current-minute"
import { CONTACT } from "@/lib/contact"
import { getShopTime, groupOpeningHours } from "@/lib/opening-hours"
import { cn } from "@/lib/utils"

/**
 * @param className - Class tambahan untuk daftar jam buka.
 */
export function OpeningHoursTable({ className }: { className?: string }) {
  const now = useCurrentMinute()
  const opening = CONTACT.openingHours

  if (!opening) {
    return (
      <p className={cn("py-3 text-sm text-muted-foreground", className)}>
        Jam buka belum diisi
      </p>
    )
  }

  const today = now ? getShopTime(now, opening.timeZone).day : null

  return (
    <dl className={cn("divide-y divide-white/10 text-[0.9375rem]", className)}>
      {groupOpeningHours(opening.days).map((group) => {
        const isToday = today !== null && group.days.includes(today)

        return (
          <div
            key={group.label}
            className="flex items-center justify-between gap-4 py-3"
          >
            <dt
              className={cn(
                "flex items-center gap-2",
                isToday ? "font-semibold text-foreground" : "text-muted-foreground"
              )}
            >
              {group.label}
              {isToday && (
                <span className="rounded-full bg-cyan-400/15 px-2 py-0.5 text-xs font-medium text-cyan-300">
                  Hari ini
                </span>
              )}
            </dt>
            <dd className={cn("tabular-nums", isToday && "font-semibold")}>
              {group.text}
            </dd>
          </div>
        )
      })}
    </dl>
  )
}

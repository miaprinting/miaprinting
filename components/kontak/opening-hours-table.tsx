"use client"

/**
 * Tabel jam buka mingguan, dengan penanda "Hari ini".
 *
 * Baris tabel sudah ikut dirender di server. Penanda "Hari ini" baru muncul
 * di browser karena bergantung pada tanggal saat ini (lihat
 * `useCurrentMinute`). Bila jam buka belum diisi, tampil "Jam buka belum diisi".
 */
import { useLocale } from "@/components/locale-provider"
import { useCurrentMinute } from "@/hooks/use-current-minute"
import { CONTACT } from "@/lib/contact"
import { localized } from "@/lib/i18n"
import { getShopTime, groupOpeningHours } from "@/lib/opening-hours"
import { cn } from "@/lib/utils"

const TEXT = localized({
  id: { empty: "Jam buka belum diisi", today: "Hari ini" },
  en: { empty: "Opening hours not yet added", today: "Today" },
  ms: { empty: "Waktu operasi belum diisi", today: "Hari ini" },
  zh: { empty: "营业时间尚未填写", today: "今天" },
  ja: { empty: "営業時間は未登録です", today: "本日" },
  ko: { empty: "영업시간이 아직 등록되지 않았습니다", today: "오늘" },
})

/**
 * @param className - Class tambahan untuk daftar jam buka.
 */
export function OpeningHoursTable({ className }: { className?: string }) {
  const locale = useLocale()
  const text = TEXT[locale]
  const now = useCurrentMinute()
  const opening = CONTACT.openingHours

  if (!opening) {
    return (
      <p className={cn("py-3 text-sm text-muted-foreground", className)}>
        {text.empty}
      </p>
    )
  }

  const today = now ? getShopTime(now, opening.timeZone).day : null

  return (
    <dl className={cn("divide-y divide-white/10 text-[0.9375rem]", className)}>
      {groupOpeningHours(opening.days, locale).map((group) => {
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
                  {text.today}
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

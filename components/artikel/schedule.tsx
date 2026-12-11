"use client"

/**
 * Jadwal mundur: dari tanggal tokonya buka (atau kantornya harus siap) ke
 * tanggal paling lambat harga disetujui.
 *
 * Tanggal yang dipilih sama dengan isian tanggal di `OrderForm`, jadi ikut
 * masuk ke pesan WhatsApp.
 *
 * Contoh tanggalnya dihitung dari hari ini, jadi baru terisi setelah halaman
 * aktif di browser (lihat `useCurrentMinute`). Di HTML server tempatnya sudah
 * disiapkan, sehingga tidak ada yang bergeser.
 */
import { useId } from "react"

import { useOrder } from "@/components/artikel/order-context"
import { inputClass, labelClass } from "@/components/artikel/styles"
import { useLocale } from "@/components/locale-provider"
import { useCurrentMinute } from "@/hooks/use-current-minute"
import {
  addDays,
  daysBetween,
  formatLongDate,
  oneMonthBefore,
  parseDateInput,
  toDateInput,
} from "@/lib/dates"
import { localized } from "@/lib/i18n"
import { cn } from "@/lib/utils"

const TEXT = localized(
  {
    chat: "Chat kami paling lambat",
    approve: "Harga disetujui paling lambat",
    weeks: (fastest: number, slowest: number) =>
      `${fastest} sampai ${slowest} minggu`,
    work: "Dibuat dan dipasang",
    tooSoon: (fastest: number) =>
      `Waktunya kurang dari ${fastest} minggu. Chat dulu dan tanyakan jadwalnya.`,
    basis: (fastest: number, slowest: number) =>
      `Dihitung dari perkiraan ${fastest} sampai ${slowest} minggu sejak harga disetujui.`,
  },
  {
    chat: "Chat with us by",
    approve: "Approve the price by",
    weeks: (fastest: number, slowest: number) =>
      `${fastest} to ${slowest} weeks`,
    work: "Made and installed",
    tooSoon: (fastest: number) =>
      `That is less than ${fastest} ${fastest === 1 ? "week" : "weeks"} away. Chat with us first and ask about the schedule.`,
    basis: (fastest: number, slowest: number) =>
      `Based on an estimate of ${fastest} to ${slowest} weeks from price approval.`,
  }
)

/** Contoh tanggal yang tampil pertama: sekian minggu setelah waktu terlama. */
const EXAMPLE_MARGIN_WEEKS = 4

/** Jeda paling sedikit (hari) dari chat pertama sampai harga disetujui. */
const QUOTE_DAYS = 3

/**
 * @param question - Label isian tanggalnya.
 * @param done - Nama titik terakhir, mis. "Toko buka".
 * @param weeks - Lama pengerjaan tercepat dan terlama, dalam minggu.
 * @param chatMonthBefore - Tampilkan juga kapan sebaiknya mulai chat: sebulan
 *   sebelum tanggalnya, atau beberapa hari lebih awal di bulan yang pendek.
 */
export function Schedule({
  question,
  done,
  weeks: [fastest, slowest],
  chatMonthBefore = false,
}: {
  question: string
  done: string
  weeks: [number, number]
  chatMonthBefore?: boolean
}) {
  const id = useId()
  const locale = useLocale()
  const text = TEXT[locale]
  const now = useCurrentMinute()
  const { values, setValue } = useOrder()
  const picked = values.date ?? ""

  const example = now && addDays(now, (slowest + EXAMPLE_MARGIN_WEEKS) * 7)
  const date = parseDateInput(picked) ?? example
  const approval = date && addDays(date, -slowest * 7)
  const chat =
    date &&
    approval &&
    new Date(
      Math.min(
        oneMonthBefore(date).getTime(),
        addDays(approval, -QUOTE_DAYS).getTime()
      )
    )
  const tooSoon =
    now !== null && date !== null && daysBetween(now, date) < fastest * 7

  const steps = [
    ...(chatMonthBefore
      ? [
          {
            title: chat && formatLongDate(chat, locale),
            text: text.chat,
          },
        ]
      : []),
    {
      title: approval && formatLongDate(approval, locale),
      text: text.approve,
    },
    {
      title: text.weeks(fastest, slowest),
      text: text.work,
      work: true,
    },
    { title: date && formatLongDate(date, locale), text: done },
  ]

  return (
    <div className="wide glass mt-9 rounded-3xl p-5 sm:p-7">
      <div className="max-w-80">
        <label htmlFor={id} className={labelClass}>
          {question}
        </label>
        <input
          id={id}
          type="date"
          min={now ? toDateInput(now) : undefined}
          value={picked || (example ? toDateInput(example) : "")}
          onChange={(event) => setValue("date", event.target.value)}
          className={cn(inputClass, "mt-2")}
        />
      </div>

      <ol className="mt-8 flex list-none flex-col gap-5 md:flex-row md:gap-0">
        {steps.map(({ title, text: label, work }, index) => (
          <li
            key={label}
            className={cn(
              "relative pl-9 leading-snug md:pt-7 md:pr-4 md:pl-0",
              work ? "md:flex-[1.5]" : "md:flex-1"
            )}
          >
            {/* Titik, atau pita selama masa pengerjaan. */}
            <span
              aria-hidden
              className={cn(
                "absolute top-1 left-0 rounded-full md:top-0",
                work
                  ? "h-[calc(100%+0.25rem)] w-4 bg-(--band) dark:shadow-[0_0_18px_rgb(var(--glow)/0.45)] md:h-4 md:w-[calc(100%-0.75rem)]"
                  : "size-4 bg-foreground"
              )}
            />
            {!work && index < steps.length - 1 && (
              <span
                aria-hidden
                className="absolute top-7 left-[0.4375rem] h-[calc(100%-0.25rem)] w-0.5 bg-(--line) md:top-[0.4375rem] md:left-6 md:h-0.5 md:w-[calc(100%-2rem)]"
              />
            )}
            {/* Sebelum tanggalnya diketahui, barisnya tetap setinggi ini. */}
            <p className="min-h-[1.375em] font-heading text-lg font-bold tracking-tight">
              {title}
            </p>
            <p className="text-[0.9375rem] text-muted-foreground">{label}</p>
          </li>
        ))}
      </ol>

      <p
        role="status"
        className="mt-6 text-[0.9375rem] leading-snug text-pretty text-muted-foreground"
      >
        {tooSoon ? text.tooSoon(fastest) : text.basis(fastest, slowest)}
      </p>
    </div>
  )
}

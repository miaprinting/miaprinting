/**
 * Fungsi bantu jam buka: mengelompokkan jadwal untuk ditampilkan dan
 * menghitung status "Buka sekarang" menurut zona waktu toko.
 *
 * Semua fungsi di sini murni: tidak membaca jam sistem sendiri. Waktu
 * "sekarang" selalu dikirim lewat argumen, jadi aman dipakai di server
 * maupun di browser.
 */
import { DAYS, type Day, type DayHours, type OpeningHours } from "@/lib/contact"
import { localized, type Locale, type Localized } from "@/lib/i18n"

/** Nama hari untuk ditampilkan. */
export const DAY_LABELS: Localized<Record<Day, string>> = {
  id: {
    senin: "Senin",
    selasa: "Selasa",
    rabu: "Rabu",
    kamis: "Kamis",
    jumat: "Jumat",
    sabtu: "Sabtu",
    minggu: "Minggu",
  },
  en: {
    senin: "Monday",
    selasa: "Tuesday",
    rabu: "Wednesday",
    kamis: "Thursday",
    jumat: "Friday",
    sabtu: "Saturday",
    minggu: "Sunday",
  },
}

/** Nama hari versi schema.org, untuk data terstruktur (JSON-LD). */
export const SCHEMA_ORG_DAYS: Record<Day, string> = DAY_LABELS.en

/** Teks status jam buka. */
const TEXT = localized(
  {
    closed: "Tutup",
    openNow: (close: string) => `Buka sekarang · tutup pukul ${close}`,
    opensToday: (open: string) => `Tutup · buka hari ini pukul ${open}`,
    opensOn: (when: string, open: string) => `Tutup · buka ${when} pukul ${open}`,
    tomorrow: "besok",
  },
  {
    closed: "Closed",
    openNow: (close: string) => `Open now · closes at ${close}`,
    opensToday: (open: string) => `Closed · opens today at ${open}`,
    opensOn: (when: string, open: string) => `Closed · opens ${when} at ${open}`,
    tomorrow: "tomorrow",
  }
)

/**
 * Jam untuk ditampilkan: "08.00" (penulisan yang lazim di Indonesia) atau
 * "08:00" di halaman Inggris.
 */
export function formatTime(time: string, locale: Locale): string {
  return locale === "id" ? time.replace(":", ".") : time
}

/** "HH:MM" → jumlah menit sejak tengah malam. */
function toMinutes(time: string): number {
  const [hours, minutes] = time.split(":").map(Number)
  return hours * 60 + minutes
}

/** `true` bila dua jadwal harian sama persis (termasuk sama-sama tutup). */
function isSameHours(a: DayHours, b: DayHours): boolean {
  if (a === null || b === null) return a === b
  return a.open === b.open && a.close === b.close
}

/** Satu baris tabel jam buka: hari-hari berurutan yang jamnya sama. */
export type HoursGroup = {
  days: Day[]
  hours: DayHours
  /** Contoh: "Senin – Jumat" atau "Sabtu". */
  label: string
  /** Contoh: "08.00 – 20.00" atau "Tutup". */
  text: string
}

/**
 * Kelompokkan hari-hari berurutan yang jam bukanya sama, mis.
 * Senin–Jumat 08.00 – 20.00, Sabtu 08.00 – 17.00, Minggu Tutup.
 */
export function groupOpeningHours(
  days: Record<Day, DayHours>,
  locale: Locale
): HoursGroup[] {
  const groups: { days: Day[]; hours: DayHours }[] = []
  const labels = DAY_LABELS[locale]

  for (const day of DAYS) {
    const last = groups[groups.length - 1]
    if (last && isSameHours(last.hours, days[day])) {
      last.days.push(day)
    } else {
      groups.push({ days: [day], hours: days[day] })
    }
  }

  return groups.map(({ days: groupDays, hours }) => {
    const first = labels[groupDays[0]]
    const last = labels[groupDays[groupDays.length - 1]]

    return {
      days: groupDays,
      hours,
      label: groupDays.length > 1 ? `${first} – ${last}` : first,
      text: hours
        ? `${formatTime(hours.open, locale)} – ${formatTime(hours.close, locale)}`
        : TEXT[locale].closed,
    }
  })
}

/**
 * Ringkasan jam buka dalam satu baris (dipakai Footer). Contoh:
 * "Senin – Jumat 08.00 – 20.00, Sabtu 08.00 – 17.00, Minggu Tutup".
 */
export function summarizeOpeningHours(
  days: Record<Day, DayHours>,
  locale: Locale
): string {
  return groupOpeningHours(days, locale)
    .map((group) => `${group.label} ${group.text}`)
    .join(", ")
}

/** Singkatan hari dari `Intl.DateTimeFormat` (locale "en-US") → `Day`. */
const WEEKDAYS: Record<string, Day> = {
  Mon: "senin",
  Tue: "selasa",
  Wed: "rabu",
  Thu: "kamis",
  Fri: "jumat",
  Sat: "sabtu",
  Sun: "minggu",
}

/**
 * Hari dan menit (sejak tengah malam) dari `date` menurut zona waktu toko,
 * terlepas dari zona waktu perangkat pengunjung.
 */
export function getShopTime(
  date: Date,
  timeZone: string
): { day: Day; minutes: number } {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date)
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((item) => item.type === type)?.value ?? ""

  return {
    day: WEEKDAYS[part("weekday")] ?? "senin",
    minutes: Number(part("hour")) * 60 + Number(part("minute")),
  }
}

/** Status buka/tutup beserta teks yang siap ditampilkan. */
export type OpenStatus = {
  isOpen: boolean
  /** Contoh: "Buka sekarang · tutup pukul 20.00" atau "Tutup · buka besok pukul 08.00". */
  text: string
}

/** Hitung apakah toko sedang buka pada `date`, dan kapan buka/tutup berikutnya. */
export function getOpenStatus(
  opening: OpeningHours,
  date: Date,
  locale: Locale
): OpenStatus {
  const text = TEXT[locale]
  const time = (value: string) => formatTime(value, locale)
  const { day, minutes } = getShopTime(date, opening.timeZone)
  const today = opening.days[day]

  if (today) {
    if (minutes >= toMinutes(today.open) && minutes < toMinutes(today.close)) {
      return { isOpen: true, text: text.openNow(time(today.close)) }
    }
    if (minutes < toMinutes(today.open)) {
      return { isOpen: false, text: text.opensToday(time(today.open)) }
    }
  }

  // Cari hari buka berikutnya (maksimal satu minggu ke depan).
  const todayIndex = DAYS.indexOf(day)
  for (let offset = 1; offset <= 7; offset++) {
    const nextDay = DAYS[(todayIndex + offset) % DAYS.length]
    const hours = opening.days[nextDay]
    if (hours) {
      const when = offset === 1 ? text.tomorrow : DAY_LABELS[locale][nextDay]
      return { isOpen: false, text: text.opensOn(when, time(hours.open)) }
    }
  }

  return { isOpen: false, text: text.closed }
}

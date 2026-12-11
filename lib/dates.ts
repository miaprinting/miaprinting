/**
 * Fungsi tanggal untuk isian tanggal (`<input type="date">`) dan jadwal
 * mundur di halaman artikel. Semua tanggal dihitung menurut kalender
 * perangkat pengunjung, tanpa jam.
 */
import { INTL_LOCALE, type Locale } from "@/lib/i18n"

/** Nilai isian tanggal ("2027-02-08") → `Date`, atau `null` bila kosong. */
export function parseDateInput(value: string): Date | null {
  const [year, month, day] = value.split("-").map(Number)
  if (!year || !month || !day) return null
  return new Date(year, month - 1, day)
}

/** `Date` → nilai isian tanggal ("2027-02-08"). */
export function toDateInput(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")
  return `${date.getFullYear()}-${month}-${day}`
}

/** Tanggal sekian hari setelah `date` (atau sebelumnya, bila negatif). */
export function addDays(date: Date, days: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days)
}

/**
 * Tanggal yang sama sebulan sebelumnya. Bila bulannya lebih pendek, dipakai
 * hari terakhirnya, mis. 31 Maret → 28 Februari.
 */
export function oneMonthBefore(date: Date): Date {
  const lastDay = new Date(date.getFullYear(), date.getMonth(), 0).getDate()
  return new Date(
    date.getFullYear(),
    date.getMonth() - 1,
    Math.min(date.getDate(), lastDay)
  )
}

/** Selisih hari dari `from` sampai `to`. */
export function daysBetween(from: Date, to: Date): number {
  const start = Date.UTC(from.getFullYear(), from.getMonth(), from.getDate())
  const end = Date.UTC(to.getFullYear(), to.getMonth(), to.getDate())
  return Math.round((end - start) / 86_400_000)
}

/**
 * Tanggal untuk ditampilkan, mis. "8 Februari 2027", atau "8 February 2027"
 * di halaman Inggris.
 */
export function formatLongDate(date: Date, locale: Locale): string {
  return new Intl.DateTimeFormat(INTL_LOCALE[locale], {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date)
}

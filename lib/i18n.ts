/**
 * Bahasa situs: Indonesia (bawaan, di alamat tanpa awalan seperti `/produk`)
 * dan Inggris (di bawah `/en`, mis. `/en/products`).
 *
 * Setiap teks yang tampil ditulis dalam kedua bahasa, berdampingan, supaya
 * yang mengubah satu bahasa langsung melihat terjemahannya:
 *   - data bersama di `lib/` memakai tipe `Localized`, mis.
 *     `title: { id: "Kartu Nama", en: "Business cards" }`;
 *   - teks satu komponen disimpan di file komponennya lewat `localized()`.
 *
 * Bahasa halaman yang sedang tampil: Server Component menerimanya lewat prop
 * `locale`, Client Component membacanya dengan `useLocale()`
 * (`components/locale-provider.tsx`).
 */

/** Kode bahasa. "en" sekaligus awalan alamat versi Inggris. */
export type Locale = "id" | "en"

/** Semua bahasa situs, bahasa bawaan lebih dulu. */
export const LOCALES: readonly Locale[] = ["id", "en"]

/** Satu nilai dalam kedua bahasa, mis. `{ id: "Kontak", en: "Contact" }`. */
export type Localized<T = string> = Record<Locale, T>

/**
 * Teks satu komponen dalam kedua bahasa. Versi Inggris wajib punya kunci dan
 * tipe yang sama dengan versi Indonesia, jadi teks yang lupa diterjemahkan
 * langsung ketahuan saat build.
 *
 * @example
 * const TEXT = localized({ close: "Tutup" }, { close: "Close" })
 * TEXT[locale].close // "Close" di halaman Inggris
 */
export function localized<T>(id: T, en: NoInfer<T>): Localized<T> {
  return { id, en }
}

/** Bahasa yang satunya lagi, untuk tautan ganti bahasa. */
export function otherLocale(locale: Locale): Locale {
  return locale === "id" ? "en" : "id"
}

/** Nilai atribut `lang` dan `hreflang`. */
export const HTML_LANG: Localized = { id: "id", en: "en" }

/**
 * Locale untuk format tanggal dan angka (`Intl`). Versi Inggris memakai gaya
 * Inggris Britania, sama dengan ejaannya: "11 December 2026", "1.9 m".
 */
export const INTL_LOCALE: Localized = { id: "id-ID", en: "en-GB" }

/** Nilai `og:locale` untuk pratinjau link di media sosial. */
export const OG_LOCALE: Localized = { id: "id_ID", en: "en_GB" }

/** Nama bahasa dalam bahasanya sendiri, untuk tautan ganti bahasa. */
export const LANGUAGE_NAME: Localized = { id: "Indonesia", en: "English" }

/**
 * Bahasa situs: Indonesia (bawaan, di alamat tanpa awalan seperti `/produk`),
 * lalu Inggris, Melayu, Mandarin, Jepang, dan Korea, masing-masing di bawah
 * awalannya sendiri (`/en/products`, `/ms/produk`, `/zh/products`, ...).
 *
 * Bahasa tambahannya dipilih dari negara yang paling sering membeli produk
 * sejenis (cetakan, papan nama, kaos, kemasan) dari Indonesia: Malaysia,
 * Tiongkok, Jepang, dan Korea Selatan. Pembeli di Singapura, Amerika
 * Serikat, dan Filipina sudah terlayani versi Inggris.
 *
 * Setiap teks yang tampil ditulis dalam semua bahasa, berdampingan, supaya
 * yang mengubah satu bahasa langsung melihat terjemahannya:
 *   - data bersama di `lib/` memakai tipe `Localized`, mis.
 *     `title: { id: "Kartu Nama", en: "Business cards", ms: "Kad nama", ... }`;
 *   - teks satu komponen disimpan di file komponennya lewat `localized()`.
 *
 * Bahasa halaman yang sedang tampil: Server Component menerimanya lewat prop
 * `locale`, Client Component membacanya dengan `useLocale()`
 * (`components/locale-provider.tsx`).
 */

/**
 * Kode bahasa. Selain "id", kode ini sekaligus awalan alamat versinya, mis.
 * `/ja` untuk versi Jepang.
 */
export type Locale = "id" | "en" | "ms" | "zh" | "ja" | "ko"

/**
 * Semua bahasa situs, bahasa bawaan lebih dulu. Urutan ini juga urutan
 * pilihan bahasa di Navbar dan Footer.
 */
export const LOCALES: readonly Locale[] = ["id", "en", "ms", "zh", "ja", "ko"]

/** Satu nilai dalam setiap bahasa, mis. `{ id: "Kontak", en: "Contact", ... }`. */
export type Localized<T = string> = Record<Locale, T>

/**
 * Teks satu komponen dalam setiap bahasa. Versi Indonesia menentukan kunci
 * dan tipenya; bahasa lain wajib punya kunci dan tipe yang sama, jadi teks
 * yang lupa diterjemahkan langsung ketahuan saat build.
 *
 * @example
 * const TEXT = localized({
 *   id: { close: "Tutup" },
 *   en: { close: "Close" },
 *   ms: { close: "Tutup" },
 *   zh: { close: "关闭" },
 *   ja: { close: "閉じる" },
 *   ko: { close: "닫기" },
 * })
 * TEXT[locale].close // "Close" di halaman Inggris
 */
export function localized<T>(
  texts: { id: T } & Record<Exclude<Locale, "id">, NoInfer<T>>
): Localized<T> {
  return texts
}

/**
 * Nilai atribut `lang` dan `hreflang`. Mandarin ditandai `zh-Hans` (aksara
 * sederhana), yang dipakai di Tiongkok, Singapura, dan Malaysia. Kode yang
 * benar juga membuat browser memilih bentuk huruf Han yang sesuai untuk
 * Mandarin dan Jepang.
 */
export const HTML_LANG: Localized = {
  id: "id",
  en: "en",
  ms: "ms",
  zh: "zh-Hans",
  ja: "ja",
  ko: "ko",
}

/**
 * Locale untuk format tanggal dan angka (`Intl`). Versi Inggris memakai gaya
 * Inggris Britania, sama dengan ejaannya: "11 December 2026", "1.9 m".
 * Versi Melayu memakai gaya Malaysia: "11 Disember 2026".
 */
export const INTL_LOCALE: Localized = {
  id: "id-ID",
  en: "en-GB",
  ms: "ms-MY",
  zh: "zh-CN",
  ja: "ja-JP",
  ko: "ko-KR",
}

/** Nilai `og:locale` untuk pratinjau link di media sosial. */
export const OG_LOCALE: Localized = {
  id: "id_ID",
  en: "en_GB",
  ms: "ms_MY",
  zh: "zh_CN",
  ja: "ja_JP",
  ko: "ko_KR",
}

/** Nama bahasa dalam bahasanya sendiri, untuk pilihan bahasa. */
export const LANGUAGE_NAME: Localized = {
  id: "Indonesia",
  en: "English",
  ms: "Melayu",
  zh: "简体中文",
  ja: "日本語",
  ko: "한국어",
}

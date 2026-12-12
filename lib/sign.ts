/**
 * Pilihan tampilan dan hitungan papan nama untuk halaman artikel.
 *
 * Semua fungsi di sini murni (tidak membaca DOM atau jam), jadi hasilnya sama
 * di server dan di browser. Gambar alat bantu ikut dirender di server dan
 * tidak bergeser saat halaman aktif.
 */
import { INTL_LOCALE, type Locale, type Localized } from "@/lib/i18n"

/**
 * Dinding tempat huruf timbul dipasang, beserta namanya di alat "Coba nama".
 * Warnanya ada di `components/artikel/sign.css` (`[data-wall]`).
 */
export const WALLS = {
  cokelat: {
    id: "Cokelat",
    en: "Brown",
    ms: "Coklat",
    zh: "棕色",
    ja: "茶色",
    ko: "갈색",
  },
  merah: {
    id: "Merah",
    en: "Red",
    ms: "Merah",
    zh: "红色",
    ja: "赤",
    ko: "빨간색",
  },
  putih: {
    id: "Putih",
    en: "White",
    ms: "Putih",
    zh: "白色",
    ja: "白",
    ko: "흰색",
  },
  gelap: {
    id: "Gelap",
    en: "Dark",
    ms: "Gelap",
    zh: "深色",
    ja: "ダーク",
    ko: "어두운 색",
  },
} as const satisfies Record<string, Localized>

export type WallId = keyof typeof WALLS

/** Warna nyala huruf. Baru dua warna yang ada di foto hasil kerja. */
export const LIGHTS = {
  putih: {
    id: "Putih",
    en: "White",
    ms: "Putih",
    zh: "白色",
    ja: "白",
    ko: "흰색",
  },
  hijau: {
    id: "Hijau",
    en: "Green",
    ms: "Hijau",
    zh: "绿色",
    ja: "緑",
    ko: "초록색",
  },
} as const satisfies Record<string, Localized>

export type LightId = keyof typeof LIGHTS

/**
 * Tinggi huruf (cm) supaya terbaca jelas dari jarak tertentu. Patokannya sama
 * dengan di artikel: sekitar 8 cm tiap 10 meter, atau 25 cm untuk 30 meter.
 *
 * @example letterHeight(30) // 25
 */
export function letterHeight(meters: number): number {
  return Math.max(5, Math.round((meters * 25) / 30))
}

/** Tinggi huruf besar Comfortaa dibanding ukuran fontnya. */
export const CAP_HEIGHT = 0.78

/**
 * Lebar setiap huruf Comfortaa Bold, dalam seperseribu ukuran font (diukur di
 * browser). Dipakai untuk memperkirakan lebar tulisan tanpa perlu menunggu
 * font dimuat.
 */
const GLYPH_WIDTHS: Record<string, number> = {
  " ": 293, "!": 288, "&": 731, "'": 156, "(": 273, ")": 273, "+": 547,
  ",": 245, "-": 391, ".": 238, "/": 469, ":": 195, "?": 547, "@": 1094,
  "0": 578, "1": 393, "2": 588, "3": 599, "4": 653, "5": 629, "6": 581,
  "7": 547, "8": 581, "9": 581,
  A: 703, B: 723, C: 777, D: 783, E: 700, F: 625, G: 777, H: 871, I: 304,
  J: 626, K: 667, L: 642, M: 982, N: 830, O: 921, P: 623, Q: 921, R: 632,
  S: 688, T: 661, U: 845, V: 737, W: 938, X: 716, Y: 670, Z: 742,
  a: 675, b: 703, c: 601, d: 703, e: 621, f: 367, g: 675, h: 683, i: 302,
  j: 287, k: 569, l: 300, m: 938, n: 682, o: 675, p: 703, q: 703, r: 486,
  s: 543, t: 401, u: 682, v: 548, w: 728, x: 557, y: 539, z: 540,
}

/** Lebar rata-rata, untuk huruf yang tidak ada di tabel. */
const AVERAGE_WIDTH = 620

/**
 * Huruf lebar (Han, kana, Hangul, dan bentuk lebar penuh), yang lebarnya
 * selalu sekitar satu ukuran font. Comfortaa tidak punya huruf ini, jadi
 * browser memakai font sistem.
 */
const WIDE_CHAR = /[\u1100-\u11ff\u2e80-\u9fff\uac00-\ud7af\uf900-\ufaff\uff00-\uffef]/u

/** Perkiraan lebar tulisan dibanding ukuran fontnya (1 = selebar ukuran font). */
export function textWidth(text: string): number {
  let total = 0
  for (const char of text) {
    total += WIDE_CHAR.test(char) ? 1000 : (GLYPH_WIDTHS[char] ?? AVERAGE_WIDTH)
  }
  return total / 1000
}

/** Huruf dan angka di dalam sebuah nama, tanpa spasi dan tanda baca. */
export function lettersOf(text: string): string[] {
  return text.toUpperCase().match(/\p{L}|\p{N}/gu) ?? []
}

/**
 * Ukuran untuk ditampilkan.
 *
 * @example formatMeters(0.9, "id") // "90 cm"
 * @example formatMeters(1.85, "id") // "1,9 m"
 * @example formatMeters(1.85, "en") // "1.9 m"
 */
export function formatMeters(meters: number, locale: Locale): string {
  if (meters < 1) return `${Math.round(meters * 100)} cm`
  return `${meters.toLocaleString(INTL_LOCALE[locale], { maximumFractionDigits: 1 })} m`
}

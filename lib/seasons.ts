/**
 * Kalender musim cetak: momen yang membuat banyak orang mencetak, untuk
 * blok "Musim cetak" di Beranda.
 *
 * Tanggal hari raya mengikuti SKB libur nasional & cuti bersama 2027; awal
 * Ramadan masih prakiraan (menunggu sidang isbat). Perbarui daftar ini
 * setahun sekali, dan tambahkan musim baru di urutan yang benar. Teksnya
 * ditulis dalam bahasa Indonesia dan Inggris (`{ id, en }`).
 *
 * TODO: isi `deadline` (batas pesan yang disarankan) sesuai kapasitas
 * produksi. Selama `null`, batas pesan tidak ditampilkan.
 */
import { CONTACT } from "@/lib/contact"
import type { Localized } from "@/lib/i18n"

/** Satu momen di kalender musim cetak. */
export type Season = {
  id: string
  /** Awal masa pesan (YYYY-MM-DD); sejak tanggal ini momen dianggap "sedang musim". */
  start: string
  /** Hari H atau akhir momen (YYYY-MM-DD); sesudahnya momen tidak tampil lagi. */
  end: string
  /** Label tanggal untuk ditampilkan, mis. "12 Jan – 12 Feb 2027". */
  when: Localized
  title: Localized
  /** Produk yang biasa dicari pada momen ini (semuanya ada di katalog). */
  products: Localized
  /** Pembeli utama. */
  audience: Localized
  /**
   * Batas pesan yang disarankan, mis. `{ id: "18 Desember", en: "18 December" }`.
   * `null` = tidak tampil.
   */
  deadline: Localized | null
  /** Catatan tambahan, mis. libur panjang. */
  note?: Localized
}

export const SEASONS: Season[] = [
  {
    id: "akhir-tahun-2026",
    start: "2026-11-01",
    end: "2026-12-31",
    when: { id: "Desember 2026", en: "December 2026" },
    title: {
      id: "Kalender 2027 & akhir tahun",
      en: "2027 calendars & year end",
    },
    products: {
      id: "Kalender dinding & meja, kemasan hampers, spanduk promo",
      en: "Wall & desk calendars, hamper packaging, promo banners",
    },
    audience: {
      id: "Perusahaan, toko, UMKM",
      en: "Companies, shops, small businesses",
    },
    deadline: null,
  },
  {
    id: "bulan-k3-2027",
    start: "2026-12-14",
    end: "2027-02-12",
    when: { id: "12 Jan – 12 Feb 2027", en: "12 Jan – 12 Feb 2027" },
    title: { id: "Bulan K3 Nasional", en: "National K3 Month" },
    products: {
      id: "Stiker rambu K3, spanduk apel K3, banner safety talk",
      en: "K3 safety sign stickers, K3 assembly banners, safety talk banners",
    },
    audience: {
      id: "Pabrik & kawasan industri",
      en: "Factories & industrial estates",
    },
    deadline: null,
  },
  {
    id: "imlek-2027",
    start: "2027-01-11",
    end: "2027-02-06",
    when: { id: "6 Februari 2027", en: "6 February 2027" },
    title: { id: "Imlek", en: "Chinese New Year" },
    products: {
      id: "Spanduk promo, kemasan, stiker segel",
      en: "Promo banners, packaging, seal stickers",
    },
    audience: {
      id: "Toko & usaha kuliner",
      en: "Shops & food businesses",
    },
    deadline: null,
  },
  {
    id: "ramadan-lebaran-2027",
    start: "2027-01-18",
    end: "2027-03-11",
    when: { id: "±8 Feb – 11 Mar 2027", en: "±8 Feb – 11 Mar 2027" },
    title: { id: "Ramadan & Lebaran", en: "Ramadan & Eid" },
    products: {
      id: "Spanduk Ramadan, menu buka puasa, label takjil, paper bag & kemasan hampers",
      en: "Ramadan banners, iftar menus, labels for iftar snacks, paper bags & hamper packaging",
    },
    audience: {
      id: "Usaha kuliner, masjid, perusahaan",
      en: "Food businesses, mosques, companies",
    },
    deadline: null,
    note: {
      id: "Libur panjang Nyepi & Lebaran: 6–15 Maret",
      en: "Long holiday for Nyepi & Eid: 6–15 March",
    },
  },
  {
    id: "wisuda-2027",
    start: "2027-04-15",
    end: "2027-07-31",
    when: { id: "Mei – Juli 2027", en: "May – July 2027" },
    title: {
      id: "Wisuda & tahun ajaran baru",
      en: "Graduation & the new school year",
    },
    products: {
      id: "X-banner, buku, seragam, kaos angkatan",
      en: "X-banners, books, uniforms, class T-shirts",
    },
    audience: {
      id: "Sekolah, kampus, panitia",
      en: "Schools, universities, event committees",
    },
    deadline: null,
  },
  {
    id: "agustusan-2027",
    start: "2027-07-12",
    end: "2027-08-17",
    when: { id: "17 Agustus 2027", en: "17 August 2027" },
    title: { id: "HUT RI ke-82", en: "82nd Independence Day" },
    products: {
      id: "Spanduk, kaos lomba, baliho & X-banner acara",
      en: "Banners, T-shirts for competitions, roadside banners & X-banners for events",
    },
    audience: {
      id: "RT/RW, kantor, sekolah",
      en: "Neighbourhood associations (RT/RW), offices, schools",
    },
    deadline: null,
  },
]

/** Tanggal `date` dalam format YYYY-MM-DD menurut zona waktu toko. */
function toShopDate(date: Date): string {
  // Locale "en-CA" menghasilkan format YYYY-MM-DD.
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: CONTACT.openingHours?.timeZone ?? "Asia/Jakarta",
  }).format(date)
}

/**
 * Momen yang sedang berlangsung atau akan datang pada `date`, urut dari yang
 * paling dekat. `isNow` bernilai `true` bila masa pesannya sedang berjalan.
 *
 * @param count - Jumlah momen maksimal yang dikembalikan.
 */
export function upcomingSeasons(date: Date, count = SEASONS.length) {
  const today = toShopDate(date)
  return SEASONS.filter((season) => season.end >= today)
    .map((season) => ({ ...season, isNow: season.start <= today }))
    .slice(0, count)
}

/**
 * Kalender musim cetak: momen yang membuat banyak orang mencetak, untuk
 * blok "Musim cetak" di Beranda.
 *
 * Tanggal hari raya mengikuti SKB libur nasional & cuti bersama 2027; awal
 * Ramadan masih prakiraan (menunggu sidang isbat). Perbarui daftar ini
 * setahun sekali, dan tambahkan musim baru di urutan yang benar.
 *
 * TODO: isi `deadline` (batas pesan yang disarankan) sesuai kapasitas
 * produksi. Selama `null`, batas pesan tidak ditampilkan.
 */
import { CONTACT } from "@/lib/contact"

/** Satu momen di kalender musim cetak. */
export type Season = {
  id: string
  /** Awal masa pesan (YYYY-MM-DD); sejak tanggal ini momen dianggap "sedang musim". */
  start: string
  /** Hari H atau akhir momen (YYYY-MM-DD); sesudahnya momen tidak tampil lagi. */
  end: string
  /** Label tanggal untuk ditampilkan, mis. "12 Jan – 12 Feb 2027". */
  when: string
  title: string
  /** Produk yang biasa dicari pada momen ini (semuanya ada di katalog). */
  products: string
  /** Pembeli utama. */
  audience: string
  /** Batas pesan yang disarankan, mis. "18 Desember". `null` = tidak tampil. */
  deadline: string | null
  /** Catatan tambahan, mis. libur panjang. */
  note?: string
}

export const SEASONS: Season[] = [
  {
    id: "akhir-tahun-2026",
    start: "2026-11-01",
    end: "2026-12-31",
    when: "Desember 2026",
    title: "Kalender 2027 & akhir tahun",
    products: "Kalender dinding & meja, kemasan hampers, spanduk promo",
    audience: "Perusahaan, toko, UMKM",
    deadline: null,
  },
  {
    id: "bulan-k3-2027",
    start: "2026-12-14",
    end: "2027-02-12",
    when: "12 Jan – 12 Feb 2027",
    title: "Bulan K3 Nasional",
    products: "Stiker rambu K3, spanduk apel K3, banner safety talk",
    audience: "Pabrik & kawasan industri",
    deadline: null,
  },
  {
    id: "imlek-2027",
    start: "2027-01-11",
    end: "2027-02-06",
    when: "6 Februari 2027",
    title: "Imlek",
    products: "Spanduk promo, kemasan, stiker segel",
    audience: "Toko & usaha kuliner",
    deadline: null,
  },
  {
    id: "ramadan-lebaran-2027",
    start: "2027-01-18",
    end: "2027-03-11",
    when: "±8 Feb – 11 Mar 2027",
    title: "Ramadan & Lebaran",
    products:
      "Spanduk Ramadan, menu buka puasa, label takjil, paper bag & kemasan hampers",
    audience: "Usaha kuliner, masjid, perusahaan",
    deadline: null,
    note: "Libur panjang Nyepi & Lebaran: 6–15 Maret",
  },
  {
    id: "wisuda-2027",
    start: "2027-04-15",
    end: "2027-07-31",
    when: "Mei – Juli 2027",
    title: "Wisuda & tahun ajaran baru",
    products: "X-banner, buku, seragam, kaos angkatan",
    audience: "Sekolah, kampus, panitia",
    deadline: null,
  },
  {
    id: "agustusan-2027",
    start: "2027-07-12",
    end: "2027-08-17",
    when: "17 Agustus 2027",
    title: "HUT RI ke-82",
    products: "Spanduk, kaos lomba, baliho & X-banner acara",
    audience: "RT/RW, kantor, sekolah",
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

/**
 * Data kontak & lokasi Mia Printing — satu-satunya sumber data kontak situs.
 *
 * Halaman Kontak, Footer, dan tombol WhatsApp mengambang semuanya membaca
 * dari file ini, sehingga nama, alamat, nomor, dan jam buka selalu sama di
 * setiap halaman. Untuk SEO lokal, isi data ini PERSIS sama dengan profil
 * Google Business Mia Printing (penulisan alamat, nomor, dan jam buka).
 *
 * TODO: ganti setiap `null` di `CONTACT` dengan data asli. Selama masih
 * `null`, bagian halaman yang membutuhkannya otomatis disembunyikan atau
 * tampil "belum diisi", jadi situs tidak pernah menampilkan data karangan.
 */

/** Hari dalam seminggu, urut dari Senin (urutan yang lazim di Indonesia). */
export const DAYS = [
  "senin",
  "selasa",
  "rabu",
  "kamis",
  "jumat",
  "sabtu",
  "minggu",
] as const

export type Day = (typeof DAYS)[number]

/**
 * Jam buka satu hari dalam format 24 jam "HH:MM", atau `null` bila tutup.
 * Jam tutup harus lebih besar dari jam buka di hari yang sama; untuk buka
 * 24 jam pakai `{ open: "00:00", close: "24:00" }`.
 */
export type DayHours = { open: string; close: string } | null

/** Jadwal buka mingguan toko. */
export type OpeningHours = {
  /** Zona waktu toko (IANA): "Asia/Jakarta" (WIB), "Asia/Makassar" (WITA), "Asia/Jayapura" (WIT). */
  timeZone: string
  days: Record<Day, DayHours>
}

/** Alamat toko, dipecah supaya bisa dipakai juga di data terstruktur schema.org. */
export type Address = {
  /** Jalan, nomor, kelurahan, kecamatan. Contoh: "Jl. Nama Jalan No. 00, Kel. ..., Kec. ...". */
  street: string
  /** Kota/kabupaten. */
  city: string
  /** Provinsi. */
  region: string
  /** Kode pos. */
  postalCode: string
}

/** Nomor telepon dalam dua bentuk: untuk link dan untuk ditampilkan. */
export type PhoneNumber = {
  /** Format internasional tanpa "+", spasi, atau tanda hubung. Contoh: "62812xxxxxxxx". */
  number: string
  /** Format yang mudah dibaca. Contoh: "0812-xxxx-xxxx". */
  display: string
}

/** Seluruh data kontak yang dipakai situs. */
export type ContactInfo = {
  /** Nama usaha, sama persis dengan Google Business Profile. */
  name: string
  /** Nomor WhatsApp utama: tujuan semua tombol chat di situs. */
  whatsapp: PhoneNumber | null
  /** Nomor telepon untuk panggilan biasa (boleh sama dengan WhatsApp). */
  phone: PhoneNumber | null
  /** Email untuk pelanggan perusahaan: PO, penawaran resmi, invoice. */
  email: string | null
  /** Username Instagram tanpa "@". */
  instagram: string | null
  /** Alamat toko. */
  address: Address | null
  /** Patokan yang mudah dikenali. Contoh: "Seberang masjid besar, sebelah apotek". */
  landmark: string | null
  /** Info parkir. Contoh: "Parkir motor & mobil di depan toko". */
  parking: string | null
  maps: {
    /** Link "Bagikan" dari Google Maps / Google Business Profile, untuk tombol rute. */
    url: string | null
    /** Nilai `src` dari Google Maps "Bagikan → Sematkan peta", untuk peta interaktif. */
    embedUrl: string | null
    /** Koordinat toko, untuk data terstruktur (schema.org). */
    geo: { latitude: number; longitude: number } | null
  }
  /** Perkiraan waktu balas chat pada jam kerja. Contoh: "15 menit". */
  responseTime: string | null
  /** Rating Google Business Profile, beserta link ke halaman ulasannya. */
  googleRating: { value: number; count: number; url: string } | null
  /** Jadwal buka; dipakai untuk tabel jam buka dan status "Buka sekarang". */
  openingHours: OpeningHours | null
}

/**
 * Data kontak Mia Printing.
 *
 * TODO: yang masih kosong — Instagram, patokan, info parkir, link & embed
 * Google Maps, koordinat, perkiraan waktu balas, dan rating Google. Selama
 * `maps.url` kosong, tombol rute mencari alamat ini di Google Maps.
 */
export const CONTACT: ContactInfo = {
  name: "Mia Printing",
  whatsapp: { number: "6288212339446", display: "0882-1233-9446" },
  // Nomor yang sama juga menerima telepon biasa.
  phone: { number: "6288212339446", display: "0882-1233-9446" },
  email: "admin@miaprinting.com",
  instagram: null,
  address: {
    street:
      "Jl. Villa Tgr. Regensi Baru No.RT.1 Blok AB1 No.6, RW.005, Gelam Jaya, Kec. Ps. Kemis",
    city: "Kabupaten Tangerang",
    region: "Banten",
    postalCode: "15560",
  },
  landmark: null,
  parking: null,
  maps: { url: null, embedUrl: null, geo: null },
  responseTime: null,
  googleRating: null,
  // Senin–Sabtu 08.00–20.00 WIB, Minggu tutup.
  openingHours: {
    timeZone: "Asia/Jakarta",
    days: {
      senin: { open: "08:00", close: "20:00" },
      selasa: { open: "08:00", close: "20:00" },
      rabu: { open: "08:00", close: "20:00" },
      kamis: { open: "08:00", close: "20:00" },
      jumat: { open: "08:00", close: "20:00" },
      sabtu: { open: "08:00", close: "20:00" },
      minggu: null,
    },
  },
}

/** Alamat dalam satu baris. Contoh: "Jl. ..., Kota, Provinsi 12345". */
export function formatAddress(address: Address): string {
  return `${address.street}, ${address.city}, ${address.region} ${address.postalCode}`.trim()
}

/**
 * Link chat WhatsApp (wa.me), opsional dengan pesan yang sudah terisi.
 *
 * Selama `CONTACT.whatsapp` belum diisi, link hanya membuka WhatsApp dan
 * pengguna harus memilih kontak sendiri. Isi nomornya sebelum situs dirilis.
 *
 * @param message - Teks yang otomatis terisi di kolom chat (boleh berisi baris baru).
 */
export function whatsappHref(message?: string): string {
  const number = CONTACT.whatsapp?.number ?? ""
  const text = message ? `?text=${encodeURIComponent(message)}` : ""
  return `https://wa.me/${number}${text}`
}

/** Link `tel:` untuk menelepon langsung dari HP. */
export function phoneHref(phone: PhoneNumber): string {
  return `tel:+${phone.number}`
}

/** Link `mailto:` untuk membuka aplikasi email. */
export function emailHref(email: string): string {
  return `mailto:${email}`
}

/** Link ke profil Instagram. */
export function instagramHref(username: string): string {
  return `https://www.instagram.com/${username}/`
}

/**
 * Link rute di Google Maps.
 *
 * Memakai `maps.url` bila sudah diisi; bila belum, mencari berdasarkan nama
 * dan alamat toko. Bernilai `null` bila alamat pun belum diisi.
 */
export function mapsHref(): string | null {
  if (CONTACT.maps.url) return CONTACT.maps.url
  if (!CONTACT.address) return null

  const query = `${CONTACT.name}, ${formatAddress(CONTACT.address)}`
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
}

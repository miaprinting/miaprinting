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
import { type Locale, type Localized } from "@/lib/i18n"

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
  /**
   * Lokasi singkat yang mudah dikenali, untuk teks seperti "Mia Printing di
   * Pasar Kemis, Tangerang". Contoh: "Pasar Kemis, Tangerang". Nama tempat,
   * jadi sama di semua bahasa.
   */
  area: string | null
  /**
   * Patokan yang mudah dikenali, dalam setiap bahasa. Contoh:
   * `{ id: "Seberang masjid besar", en: "Opposite the big mosque", ... }`.
   */
  landmark: Localized | null
  /** Info parkir. Contoh: `{ id: "Parkir di depan toko", en: "Parking in front of the shop" }`. */
  parking: Localized | null
  maps: {
    /** Link profil Google toko (share.google / maps.app.goo.gl): tombol "Lihat lokasi di Google". */
    url: string | null
    /**
     * Nilai `src` dari Google Maps "Bagikan → Sematkan peta": peta interaktif
     * di halaman Kontak. Selama kosong, yang tampil ilustrasi peta.
     */
    embedUrl: string | null
    /** Koordinat toko: tombol "Rute di Google Maps" dan data terstruktur (schema.org). */
    geo: { latitude: number; longitude: number } | null
  }
  /** Perkiraan waktu balas chat pada jam kerja. Contoh: `{ id: "15 menit", en: "15 minutes" }`. */
  responseTime: Localized | null
  /** Rating Google Business Profile, beserta link ke halaman ulasannya. */
  googleRating: { value: number; count: number; url: string } | null
  /** Jadwal buka; dipakai untuk tabel jam buka dan status "Buka sekarang". */
  openingHours: OpeningHours | null
}

/**
 * Data kontak Mia Printing.
 *
 * TODO: yang masih kosong — Instagram, patokan, info parkir, perkiraan
 * waktu balas, dan rating Google.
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
  area: "Pasar Kemis, Tangerang",
  landmark: null,
  parking: null,
  maps: {
    // Profil bisnis Mia Printing di Google (dibagikan lewat share.google).
    url: "https://share.google/69lr2DJaUUt1S82oX",
    // Dari kode Google Maps "Bagikan → Sematkan peta". Kode aslinya dalam
    // mode rute (muncul formulir "dari – ke" tanpa penanda toko), jadi
    // diubah ke mode lokasi dengan ID tempat yang sama
    // (0x2e69ff9befde5293:0xe274137c9358dea3) agar penanda & kartu
    // Mia Printing tampil. `!5e1` = tampilan satelit, `!5e0` = peta biasa.
    embedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1983.1!2d106.5718121!3d-6.1736699!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69ff9befde5293%3A0xe274137c9358dea3!2sMia%20Printing!5e1!3m2!1sid!2sid!4v1795935095741!5m2!1sid!2sid",
    // Titik toko, diambil dari kode sematan peta di atas.
    geo: { latitude: -6.1736699, longitude: 106.5718121 },
  },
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

/** Salam pembuka pesan WhatsApp. */
const GREETING: Localized = {
  id: `Halo ${CONTACT.name},`,
  en: `Hello ${CONTACT.name},`,
  ms: `Helo ${CONTACT.name},`,
  zh: `${CONTACT.name}，您好！`,
  ja: `${CONTACT.name}様、こんにちは。`,
  ko: "안녕하세요.",
}

/** Pemisah salam dan kalimat pembuka: Mandarin dan Jepang tanpa spasi. */
const GREETING_GAP: Localized = {
  id: " ",
  en: " ",
  ms: " ",
  zh: "",
  ja: "",
  ko: " ",
}

/**
 * `true` untuk bahasa yang belum tentu dibaca admin. Pesan dari halaman
 * berbahasa ini disertai terjemahan Indonesia di dalam kurung siku, supaya
 * pengunjung tetap mengerti apa yang ia kirim dan admin bisa langsung
 * membacanya tanpa penerjemah.
 */
export const NEEDS_INDONESIAN: Localized<boolean> = {
  id: false,
  en: false,
  ms: true,
  zh: true,
  ja: true,
  ko: true,
}

/**
 * Isi pesan WhatsApp sesudah salam: kalimat pembuka, lalu baris isian untuk
 * pelanggan, mis. `{ opening: "saya mau tanya harga spanduk.", fields:
 * ["Ukuran:", "Jumlah:"] }`. Baris isian ditulis "Label:" atau
 * "Label: isi".
 */
export type MessageParts = { opening: string; fields?: string[] }

/** "Label: isi" → `["Label", "isi"]`. */
function splitField(field: string): [string, string] {
  const colon = field.indexOf(":")
  if (colon === -1) return [field.trim(), ""]
  return [field.slice(0, colon).trim(), field.slice(colon + 1).trim()]
}

/**
 * Satu baris isian dengan terjemahan Indonesia labelnya, mis.
 * "サイズ [Ukuran]:". Dengan `translateValue`, isinya ikut diterjemahkan,
 * mis. "設置場所 [Dipasang di]: 外壁 [Fasad]"; isi yang sama di kedua bahasa
 * (nama yang diketik pengunjung) tidak diulang.
 */
function withIndonesian(
  field: string,
  indonesian: string,
  translateValue: boolean
): string {
  const [label, value] = splitField(field)
  const [idLabel, idValue] = splitField(indonesian)
  const translation =
    translateValue && idValue && idValue !== value ? ` [${idValue}]` : ""
  return `${label} [${idLabel}]:${value ? ` ${value}${translation}` : ""}`
}

/**
 * Pesan WhatsApp jadi dari isinya. Bila `indonesian` diisi, kalimat pembuka
 * Indonesianya ditulis di baris kedua dan setiap label diberi terjemahannya.
 * Baris isian dipasangkan menurut urutannya, jadi kalau jumlahnya berbeda,
 * hanya kalimat pembukanya yang diterjemahkan.
 *
 * @param translateValues - `true` untuk pesan dari formulir yang sudah
 *   diisi, supaya pilihan dan tanggalnya ikut diterjemahkan. Di templat,
 *   isi sesudah titik dua hanyalah contoh atau pilihan yang akan dihapus
 *   pengunjung, jadi terjemahannya ditulis langsung di teks pilihannya,
 *   mis. "あり (sudah ada) / なし (belum)".
 */
export function formatMessage(
  locale: Locale,
  { opening, fields = [] }: MessageParts,
  indonesian?: MessageParts,
  translateValues = false
): string {
  let head = `${GREETING[locale]}${GREETING_GAP[locale]}${opening}`
  let lines = fields

  if (indonesian) {
    head += `\n[${GREETING.id} ${indonesian.opening}]`
    const idFields = indonesian.fields ?? []
    if (idFields.length === fields.length) {
      lines = fields.map((field, index) =>
        withIndonesian(field, idFields[index], translateValues)
      )
    }
  }

  return lines.length > 0 ? `${head}\n\n${lines.join("\n")}` : head
}

/**
 * Pesan WhatsApp berformat rapi dalam bahasa halaman: salam, kalimat
 * pembuka, lalu baris isian untuk pelanggan. Pakai bersama `whatsappHref()`.
 *
 * Pesan ditulis dalam bahasa halaman, supaya pengunjungnya mengerti apa yang
 * ia kirim. Untuk bahasa di `NEEDS_INDONESIAN`, `build` dipanggil sekali lagi
 * dengan "id" untuk terjemahan Indonesianya, jadi baris isiannya harus sama
 * jumlah dan urutannya dengan versi Indonesia.
 *
 * Setiap tombol sebaiknya memakai kalimat pembuka yang berbeda, sehingga
 * admin bisa mengenali dari bagian mana chat berasal.
 *
 * @param build - Isi pesan dalam bahasa yang diminta: `MessageParts`, atau
 *   teks kalimat pembuka saja.
 * @param options.translateValues - Untuk formulir yang sudah diisi pilihan
 *   atau tanggal; lihat `formatMessage()`.
 * @example
 * whatsappHref(whatsappMessage(locale, (lang) => TEXT[lang].message))
 */
export function whatsappMessage(
  locale: Locale,
  build: (locale: Locale) => MessageParts | string,
  { translateValues = false }: { translateValues?: boolean } = {}
): string {
  const parts = (lang: Locale): MessageParts => {
    const result = build(lang)
    return typeof result === "string" ? { opening: result } : result
  }
  return formatMessage(
    locale,
    parts(locale),
    NEEDS_INDONESIAN[locale] ? parts("id") : undefined,
    translateValues
  )
}

/** Kode bahasa peta Google untuk setiap bahasa situs. */
const MAP_LANGUAGE: Localized = {
  id: "id",
  en: "en",
  ms: "ms",
  zh: "zh-CN",
  ja: "ja",
  ko: "ko",
}

/**
 * Alamat peta sematan Google Maps. Tulisan dan tombol petanya mengikuti
 * bahasa halaman: kode bahasa `!1sid` di alamat sematan diganti, mis. `!1sja`
 * di halaman Jepang (kode wilayahnya tetap Indonesia).
 */
export function mapEmbedUrl(locale: Locale): string | null {
  const { embedUrl } = CONTACT.maps
  if (!embedUrl || locale === "id") return embedUrl
  return embedUrl.replaceAll("!1sid!2sid", `!1s${MAP_LANGUAGE[locale]}!2sid`)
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
 * Link petunjuk arah Google Maps menuju koordinat toko (di HP langsung
 * membuka aplikasi Google Maps).
 *
 * Sengaja hanya memakai koordinat (`maps.geo`), bukan nama/alamat:
 * pencarian "Mia Printing + alamat" di Google Maps terbukti bisa menunjuk
 * usaha lain di dekatnya. Bernilai `null` selama koordinat belum diisi.
 */
export function directionsHref(): string | null {
  const { geo } = CONTACT.maps
  if (!geo) return null
  return `https://www.google.com/maps/dir/?api=1&destination=${geo.latitude},${geo.longitude}`
}

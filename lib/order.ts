/**
 * Isian pesan WhatsApp di halaman artikel.
 *
 * Setiap artikel punya daftar isian sendiri (`Article.order`). Dari daftar
 * itu dibuat dua hal: pesan kosong untuk tombol "Tanya harga", dan formulir
 * di bagian "Cara pesan" yang menyusun pesannya sambil diisi.
 *
 * `opening` sebaiknya berbeda di setiap artikel, supaya admin bisa mengenali
 * dan menghitung chat dari artikel mana. Isian ditulis dalam bahasa
 * artikelnya, dan salam pembukanya mengikuti `locale`.
 *
 * Untuk bahasa yang belum tentu dibaca admin (`NEEDS_INDONESIAN` di
 * `lib/contact.ts`), label dan pilihannya diberi terjemahan dari artikel
 * Indonesianya (`Order.indonesian`). Isian kedua artikel dipasangkan
 * menurut `id`, dan pilihannya menurut urutan, jadi keduanya harus sama.
 */
import { formatMessage, NEEDS_INDONESIAN, type MessageParts } from "@/lib/contact"
import { formatLongDate, parseDateInput } from "@/lib/dates"
import type { Locale, Localized } from "@/lib/i18n"
import { lowerFirst } from "@/lib/typography"

/** Satu isian: teks bebas, pilihan, atau tanggal. */
export type OrderField = {
  /**
   * Nama isian. Alat bantu di artikel mengisi nama-nama ini: `name` (Coba
   * nama, kalkulator), `size` (cek lebar dinding), dan `date` (jadwal).
   */
  id: string
  /** Label di formulir, mis. "Tanggal buka toko, kalau ada". */
  label: string
  /** Awal barisnya di pesan, mis. "Tanggal buka". */
  line: string
} & (
  | { type: "text"; placeholder: string }
  | { type: "choice"; options: readonly string[] }
  /** Barisnya baru ikut di pesan setelah diisi. */
  | { type: "date" }
)

export type Order = {
  opening: string
  fields: OrderField[]
  /**
   * Yang dikirim menyusul di chat. Bawaannya "Foto dan logonya" (artikel
   * Indonesia) atau padanannya di bahasa artikel.
   */
  files?: string
  /**
   * Isian artikel Indonesianya, untuk terjemahan pesan. Diisi otomatis oleh
   * `lib/articles.ts`; jangan ditulis di file artikel.
   */
  indonesian?: Order
}

/**
 * Satu baris tambahan dari alat bantu dalam bahasa tertentu, mis.
 * `{ line: "Dibaca dari", value: "30 meter, tinggi huruf kira-kira 25 cm" }`.
 * Alat bantu menyimpannya sebagai fungsi bahasa, supaya terjemahan
 * Indonesianya bisa ikut dibuat.
 */
export type OrderExtra = (locale: Locale) => { line: string; value: string }

/**
 * `id` judul bagian "Cara pesan" di isi artikel. Alat bantu menautkan ke
 * sini setelah hasilnya dimasukkan ke pesan, jadi setiap artikel harus
 * memakai id ini untuk `<H2>` bagian itu.
 */
export const ORDER_SECTION_ID: Localized = {
  id: "cara-pesan",
  en: "how-to-order",
  ms: "cara-tempah",
  zh: "how-to-order",
  ja: "how-to-order",
  ko: "how-to-order",
}

/**
 * Jawaban untuk pilihan yang belum diketahui pelanggan. Pakai `UNKNOWN.id`
 * di artikel Indonesia, `UNKNOWN.en` di artikel Inggris, dan seterusnya.
 */
export const UNKNOWN: Localized = {
  id: "Belum tahu",
  en: "Not sure yet",
  ms: "Belum pasti",
  zh: "还不确定",
  ja: "まだ決めていない",
  ko: "아직 모름",
}

const UNKNOWN_VALUES: readonly string[] = Object.values(UNKNOWN)

/** Isian `labels` yang `id`-nya sama dengan `field`, atau `field` sendiri. */
function counterpart(labels: Order, field: OrderField): OrderField {
  return labels.fields.find((item) => item.id === field.id) ?? field
}

/** Isian Indonesia pesanan ini, bila pesannya perlu diterjemahkan. */
function indonesianOf(order: Order, locale: Locale): Order | undefined {
  return NEEDS_INDONESIAN[locale] ? order.indonesian : undefined
}

/** Isi pesan kosong, dengan kata-kata dari `labels`. */
function templateParts(order: Order, labels: Order): MessageParts {
  return {
    opening: labels.opening,
    fields: order.fields.flatMap((field) => {
      const label = counterpart(labels, field)
      if (label.type === "date") return []
      if (label.type === "text") return [`${label.line}:`]
      const options = label.options
        .filter((option) => !UNKNOWN_VALUES.includes(option))
        .map(lowerFirst)
      return [`${label.line} (${options.join(" / ")}):`]
    }),
  }
}

/**
 * Pesan yang belum diisi, untuk tombol "Tanya harga". Pilihannya ditulis di
 * dalam kurung, mis. "Dipasang di (fasad / tiang):".
 */
export function orderTemplate(order: Order, locale: Locale): string {
  const indonesian = indonesianOf(order, locale)
  return formatMessage(
    locale,
    templateParts(order, order),
    indonesian && templateParts(order, indonesian)
  )
}

/** Nilai awal formulir: pilihan pertama untuk isian pilihan, sisanya kosong. */
export function initialValues({ fields }: Order): Record<string, string> {
  return Object.fromEntries(
    fields.map((field) => [
      field.id,
      field.type === "choice" ? field.options[0] : "",
    ])
  )
}

/**
 * Isi pesan dari formulir, dengan kata-kata dari `labels` dalam bahasa
 * `locale`. Pilihan diambil dari `labels` menurut urutannya, jadi versi
 * Indonesianya memakai pilihan Indonesia.
 */
function filledParts(
  order: Order,
  labels: Order,
  values: Record<string, string>,
  extras: Record<string, OrderExtra>,
  locale: Locale
): MessageParts {
  const lines = order.fields.flatMap((field) => {
    const label = counterpart(labels, field)
    const value = (values[field.id] ?? "").trim()
    if (field.type === "date") {
      const date = parseDateInput(value)
      return date ? [`${label.line}: ${formatLongDate(date, locale)}`] : []
    }
    if (field.type === "choice" && label.type === "choice") {
      const option = label.options[field.options.indexOf(value)] ?? value
      return [`${label.line}: ${option}`.trim()]
    }
    return [`${label.line}: ${value}`.trim()]
  })
  const extraLines = Object.values(extras).map((extra) => {
    const { line, value } = extra(locale)
    return `${line}: ${value}`
  })
  return { opening: labels.opening, fields: [...lines, ...extraLines] }
}

/**
 * Pesan dari formulir yang sudah diisi.
 *
 * @param values - Isi setiap isian, menurut `id`.
 * @param extras - Baris tambahan dari alat bantu, menurut kuncinya, mis.
 *   `{ distance: (locale) => ({ line: "Dibaca dari", value: "30 meter" }) }`.
 */
export function orderMessage(
  order: Order,
  values: Record<string, string>,
  extras: Record<string, OrderExtra>,
  locale: Locale
): string {
  const indonesian = indonesianOf(order, locale)
  return formatMessage(
    locale,
    filledParts(order, order, values, extras, locale),
    indonesian && filledParts(order, indonesian, values, extras, "id"),
    true
  )
}

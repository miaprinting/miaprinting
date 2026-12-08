/**
 * Isian pesan WhatsApp di halaman artikel.
 *
 * Setiap artikel punya daftar isian sendiri (`Article.order`). Dari daftar
 * itu dibuat dua hal: pesan kosong untuk tombol "Tanya harga", dan formulir
 * di bagian "Cara pesan" yang menyusun pesannya sambil diisi.
 *
 * `opening` sebaiknya berbeda di setiap artikel, supaya admin bisa mengenali
 * dan menghitung chat dari artikel mana.
 */
import { whatsappMessage } from "@/lib/contact"
import { formatLongDate, parseDateInput } from "@/lib/dates"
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
  /** Yang dikirim menyusul di chat. Bawaannya "Foto dan logonya". */
  files?: string
}

/** Jawaban untuk pilihan yang belum diketahui pelanggan. */
export const UNKNOWN = "Belum tahu"

/**
 * Pesan yang belum diisi, untuk tombol "Tanya harga". Pilihannya ditulis di
 * dalam kurung, mis. "Dipasang di (fasad / tiang):".
 */
export function orderTemplate({ opening, fields }: Order): string {
  return whatsappMessage(
    opening,
    fields.flatMap((field) => {
      if (field.type === "date") return []
      if (field.type === "text") return [`${field.line}:`]
      const options = field.options
        .filter((option) => option !== UNKNOWN)
        .map(lowerFirst)
      return [`${field.line} (${options.join(" / ")}):`]
    })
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
 * Pesan dari formulir yang sudah diisi.
 *
 * @param values - Isi setiap isian, menurut `id`.
 * @param extras - Baris tambahan dari alat bantu, mis.
 *   `{ "Dibaca dari": "30 meter, tinggi huruf kira-kira 25 cm" }`.
 */
export function orderMessage(
  { opening, fields }: Order,
  values: Record<string, string>,
  extras: Record<string, string>
): string {
  const lines = fields.flatMap((field) => {
    const value = (values[field.id] ?? "").trim()
    if (field.type !== "date") return [`${field.line}: ${value}`.trim()]
    const date = parseDateInput(value)
    return date ? [`${field.line}: ${formatLongDate(date)}`] : []
  })
  const extraLines = Object.entries(extras).map(
    ([line, value]) => `${line}: ${value}`
  )
  return whatsappMessage(opening, [...lines, ...extraLines])
}

/**
 * Empat lini layanan Mia Printing, urut sesuai tampilan di situs.
 *
 * Dipakai bersama oleh halaman Produk (satu bagian per lini) dan Footer
 * (link ke bagian tersebut). `anchor` menjadi id elemen bagian itu di halaman
 * Produk, sehingga link seperti `/produk#offset` atau
 * `/en/products#screen-printing` langsung menggulir ke lininya.
 *
 * TODO: sesuaikan deskripsi dengan keunggulan tiap lini Mia Printing.
 */
import type { Locale } from "@/lib/i18n"
import { PAGES } from "@/lib/navigation"

export const SERVICE_LINES = [
  {
    id: "digital-printing",
    anchor: { id: "digital-printing", en: "digital-printing" },
    name: { id: "Digital Printing", en: "Digital Printing" },
    description: {
      id: "Cetak langsung dari file tanpa pelat, cocok untuk jumlah sedikit hingga media besar seperti spanduk dan baliho.",
      en: "Printed straight from the file without plates, suitable for small quantities and for large media such as banners and roadside banners.",
    },
  },
  {
    id: "offset",
    anchor: { id: "offset", en: "offset" },
    name: { id: "Offset", en: "Offset Printing" },
    description: {
      id: "Lebih hemat untuk cetakan dalam jumlah banyak, dengan warna yang konsisten dari lembar pertama sampai terakhir.",
      en: "Cheaper for large print runs, with consistent colour from the first sheet to the last.",
    },
  },
  {
    id: "sablon",
    anchor: { id: "sablon", en: "screen-printing" },
    name: { id: "Sablon", en: "Screen Printing" },
    description: {
      id: "Sablon kaos, seragam, totebag, dan merchandise dengan desain Anda sendiri.",
      en: "Screen printing on T-shirts, uniforms, tote bags and merchandise, with your own design.",
    },
  },
  {
    id: "reklame",
    anchor: { id: "reklame", en: "signage" },
    name: { id: "Reklame", en: "Signage" },
    description: {
      id: "Papan nama, neon box, dan reklame luar ruang agar usaha Anda mudah dikenali dari kejauhan.",
      en: "Signboards, neon boxes and outdoor signs, so your business is easy to spot from a distance.",
    },
  },
] as const

/** Id salah satu lini layanan, mis. `"offset"`. */
export type ServiceLineId = (typeof SERVICE_LINES)[number]["id"]

/** Satu lini layanan menurut `id`-nya. */
export function getServiceLine(id: ServiceLineId) {
  const line = SERVICE_LINES.find((item) => item.id === id)
  if (!line) throw new Error(`Lini layanan "${id}" tidak ada.`)
  return line
}

/** Link ke bagian satu lini di halaman Produk, mis. `/produk#offset`. */
export function serviceLineHref(id: ServiceLineId, locale: Locale): string {
  return `${PAGES.products[locale]}#${getServiceLine(id).anchor[locale]}`
}

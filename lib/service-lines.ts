/**
 * Empat lini layanan Mia Printing, urut sesuai tampilan di situs.
 *
 * Dipakai bersama oleh halaman Produk (satu bagian per lini) dan Footer
 * (link ke bagian tersebut). `anchor` menjadi id elemen bagian itu di halaman
 * Produk, sehingga link seperti `/produk#offset` atau
 * `/en/products#screen-printing` langsung menggulir ke lininya. Anchor
 * versi Mandarin, Jepang, dan Korea memakai kata Inggris.
 *
 * TODO: sesuaikan deskripsi dengan keunggulan tiap lini Mia Printing.
 */
import type { Locale } from "@/lib/i18n"
import { PAGES } from "@/lib/navigation"

export const SERVICE_LINES = [
  {
    id: "digital-printing",
    anchor: {
      id: "digital-printing",
      en: "digital-printing",
      ms: "cetakan-digital",
      zh: "digital-printing",
      ja: "digital-printing",
      ko: "digital-printing",
    },
    name: {
      id: "Digital Printing",
      en: "Digital Printing",
      ms: "Cetakan Digital",
      zh: "数码印刷",
      ja: "デジタル印刷",
      ko: "디지털 인쇄",
    },
    description: {
      id: "Cetak langsung dari file tanpa pelat, cocok untuk jumlah sedikit hingga media besar seperti spanduk dan baliho.",
      en: "Printed straight from the file without plates, suitable for small quantities and for large media such as banners and roadside banners.",
      ms: "Dicetak terus daripada fail tanpa plat, sesuai untuk kuantiti kecil dan media besar seperti kain rentang dan papan iklan tepi jalan.",
      zh: "直接从文件印刷，无需制版，适合小批量以及横幅、大型户外广告等大幅面材料。",
      ja: "版を作らずデータから直接印刷します。少部数や、横断幕・大型看板などの大判に向いています。",
      ko: "판 없이 파일에서 바로 인쇄해, 소량 인쇄와 현수막 같은 대형 출력물에 적합합니다.",
    },
  },
  {
    id: "offset",
    anchor: {
      id: "offset",
      en: "offset",
      ms: "offset",
      zh: "offset",
      ja: "offset",
      ko: "offset",
    },
    name: {
      id: "Offset",
      en: "Offset Printing",
      ms: "Cetakan Offset",
      zh: "胶印",
      ja: "オフセット印刷",
      ko: "오프셋 인쇄",
    },
    description: {
      id: "Lebih hemat untuk cetakan dalam jumlah banyak, dengan warna yang konsisten dari lembar pertama sampai terakhir.",
      en: "Cheaper for large print runs, with consistent colour from the first sheet to the last.",
      ms: "Lebih jimat untuk cetakan dalam kuantiti besar, dengan warna yang konsisten dari helaian pertama hingga terakhir.",
      zh: "大批量印刷更划算，从第一张到最后一张颜色稳定一致。",
      ja: "大部数ほど割安で、最初の1枚から最後の1枚まで色が安定しています。",
      ko: "대량 인쇄에 더 경제적이며, 첫 장부터 마지막 장까지 색이 일정합니다.",
    },
  },
  {
    id: "sablon",
    anchor: {
      id: "sablon",
      en: "screen-printing",
      ms: "cetakan-skrin",
      zh: "screen-printing",
      ja: "screen-printing",
      ko: "screen-printing",
    },
    name: {
      id: "Sablon",
      en: "Screen Printing",
      ms: "Cetakan Skrin",
      zh: "丝网印刷",
      ja: "シルクスクリーン印刷",
      ko: "실크스크린 인쇄",
    },
    description: {
      id: "Sablon kaos, seragam, totebag, dan merchandise dengan desain Anda sendiri.",
      en: "Screen printing on T-shirts, uniforms, tote bags and merchandise, with your own design.",
      ms: "Cetakan skrin pada baju-T, pakaian seragam, beg tote dan cenderamata dengan reka bentuk anda sendiri.",
      zh: "在 T 恤、制服、帆布袋和定制礼品上丝网印刷您自己的设计。",
      ja: "Tシャツ、ユニフォーム、トートバッグ、ノベルティにオリジナルデザインをシルクスクリーン印刷します。",
      ko: "티셔츠, 유니폼, 에코백, 판촉물에 원하는 디자인을 실크스크린으로 인쇄합니다.",
    },
  },
  {
    id: "reklame",
    anchor: {
      id: "reklame",
      en: "signage",
      ms: "papan-tanda",
      zh: "signage",
      ja: "signage",
      ko: "signage",
    },
    name: {
      id: "Reklame",
      en: "Signage",
      ms: "Papan Tanda",
      zh: "招牌广告",
      ja: "看板・サイン",
      ko: "간판",
    },
    description: {
      id: "Papan nama, neon box, dan reklame luar ruang agar usaha Anda mudah dikenali dari kejauhan.",
      en: "Signboards, neon boxes and outdoor signs, so your business is easy to spot from a distance.",
      ms: "Papan tanda, neon box dan papan iklan luar supaya perniagaan anda mudah dilihat dari jauh.",
      zh: "招牌、灯箱和户外广告，让您的店铺远远就能被看到。",
      ja: "看板、電飾看板、屋外広告で、お店を遠くからでも見つけやすくします。",
      ko: "간판, 라이트박스, 옥외 광고로 멀리서도 업체가 눈에 잘 띄게 합니다.",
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

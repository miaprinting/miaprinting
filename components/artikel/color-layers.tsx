"use client"

/**
 * Satu rambu dipisah menjadi lembar-lembar stikernya, satu lembar untuk satu
 * warna. Tombolnya menumpuk ketiganya menjadi rambu jadi, lalu memisahkannya
 * lagi.
 *
 * Yang tampil lebih dulu keadaan terpisah, jadi penjelasannya kelihatan tanpa
 * menekan apa pun. Geseran dan pudarnya diatur `sign.css` (bagian 8).
 */
import { useState, type CSSProperties, type ReactNode } from "react"
import { Layers, UnfoldVertical } from "@/components/icons"

import {
  BlueSheet,
  RedSheet,
  SIGN,
  WhiteSheet,
} from "@/components/artikel/safety-sign"
import { glassButtonClass } from "@/components/artikel/styles"
import { useLocale } from "@/components/locale-provider"
import { localized } from "@/lib/i18n"

const TEXT = localized({
  id: {
    apart: "Pisahkan lagi",
    stack: "Tumpuk jadi satu",
    stacked:
      "Rambu No Smoking Area yang sudah jadi, merah dan biru di atas dasar putih",
    separated:
      "Rambu No Smoking Area dipisah menjadi tiga lembar: stiker merah di atas, stiker biru di tengah, stiker putih di bawah",
    sheet: "1 lembar",
  },
  en: {
    apart: "Separate them again",
    stack: "Stack them together",
    stacked:
      "The finished No Smoking Area sign, red and blue on a white base",
    separated:
      "The No Smoking Area sign split into three sheets: red sticker on top, blue sticker in the middle, white sticker at the bottom",
    sheet: "1 sheet",
  },
  ms: {
    apart: "Pisahkan semula",
    stack: "Tindih menjadi satu",
    stacked:
      "Papan tanda No Smoking Area yang sudah siap, merah dan biru di atas dasar putih",
    separated:
      "Papan tanda No Smoking Area dipisahkan kepada tiga helai: pelekat merah di atas, pelekat biru di tengah, pelekat putih di bawah",
    sheet: "1 helai",
  },
  zh: {
    apart: "再分开",
    stack: "叠成一张",
    stacked: "做好的 No Smoking Area 标识，白色底上有红色和蓝色",
    separated:
      "No Smoking Area 标识拆成三层：红色贴纸在上，蓝色贴纸在中间，白色贴纸在下",
    sheet: "1 张",
  },
  ja: {
    apart: "もう一度分ける",
    stack: "重ねて1枚にする",
    stacked: "完成したNo Smoking Areaの標識。白い下地に赤と青",
    separated:
      "No Smoking Areaの標識を3枚に分けたもの。上が赤、中央が青、下が白のステッカー",
    sheet: "1枚",
  },
  ko: {
    apart: "다시 나누기",
    stack: "한 장으로 겹치기",
    stacked: "완성된 No Smoking Area 표지, 흰색 바탕 위에 빨간색과 파란색",
    separated:
      "No Smoking Area 표지를 세 장으로 나눈 모습: 위는 빨간 스티커, 가운데는 파란 스티커, 아래는 흰 스티커",
    sheet: "1장",
  },
})

/** Ukuran bidang gambar, dalam satuan SVG. */
const STAGE = { width: 620, height: 432 }

/** Titik tengah tumpukan, dan jarak antarlembar saat dipisah. */
const CENTER = { x: 236, y: 216 }
const GAP = 118

/** Rambu dilihat miring dari atas: diputar 24°, lalu direbahkan 62°. */
const TILT = { a: 0.9135, b: -0.1909, c: 0.4067, d: 0.4289 }

/** Letak satu titik di lembar setelah dimiringkan, dari titik tengahnya. */
function tilted(x: number, y: number) {
  const dx = x - SIGN.width / 2
  const dy = y - SIGN.height / 2
  return { x: TILT.a * dx + TILT.c * dy, y: TILT.b * dx + TILT.d * dy }
}

const ORIGIN = tilted(0, 0)
const SHEET_TRANSFORM = `matrix(${TILT.a} ${TILT.b} ${TILT.c} ${TILT.d} ${CENTER.x + ORIGIN.x} ${CENTER.y + ORIGIN.y})`

/** Ujung kanan lembar; nama warnanya ditulis di sampingnya. */
const RIGHT_TIP = tilted(SIGN.width, SIGN.height)

/** Garis putus-putus yang menghubungkan sudut-sudut ketiga lembar. */
const GUIDES = [
  tilted(0, 0),
  tilted(SIGN.width, 0),
  tilted(SIGN.width, SIGN.height),
  tilted(0, SIGN.height),
]
  .map(({ x, y }) => `M${CENTER.x + x} ${CENTER.y + y - GAP}v${2 * GAP}`)
  .join("")

/** Satu lembar stiker di gambar ini. */
export type ColorLayer = {
  /** Nama warnanya: "Merah". */
  color: string
  /** Bagian rambu yang dipotong dari lembar itu. */
  part: string
}

/** Warna bulatan di daftar, urut dari lembar paling atas. */
const SWATCHES = [
  "var(--sticker-red)",
  "var(--sticker-blue)",
  "var(--sticker-white)",
]

/**
 * @param title - Judul kotaknya.
 * @param layers - Lembar merah, biru, lalu putih (dari atas ke bawah).
 * @param note - Keterangan di bawah gambar.
 * @param children - Kesimpulannya, di bawah daftar warna.
 */
export function ColorLayers({
  title,
  layers,
  note,
  children,
}: {
  title: string
  layers: [ColorLayer, ColorLayer, ColorLayer]
  note: string
  children: ReactNode
}) {
  const [stacked, setStacked] = useState(false)
  const text = TEXT[useLocale()]

  return (
    <div className="wide glass mt-9 grid overflow-hidden rounded-3xl lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)]">
      <div className="flex flex-col items-start gap-5 p-5 sm:p-7">
        <h3 className="font-heading text-xl font-bold tracking-tight text-balance text-foreground">
          {title}
        </h3>
        <ul className="flex list-none flex-col gap-3 text-base leading-snug">
          {layers.map(({ color, part }, index) => (
            <li key={color} className="flex gap-3">
              <span
                aria-hidden
                style={{ backgroundColor: SWATCHES[index] }}
                className="mt-0.5 size-4.5 shrink-0 rounded-full border border-foreground/25"
              />
              <span>
                <span className="font-semibold text-foreground">{color}</span>
                <br />
                {part}
              </span>
            </li>
          ))}
        </ul>
        <p className="text-base leading-relaxed text-pretty">{children}</p>
        <button
          type="button"
          onClick={() => setStacked((current) => !current)}
          className={glassButtonClass}
        >
          {stacked ? <UnfoldVertical aria-hidden /> : <Layers aria-hidden />}
          {stacked ? text.apart : text.stack}
        </button>
      </div>

      <figure className="flex flex-col border-(--line) max-lg:border-t lg:border-l">
        <div
          data-stacked={stacked || undefined}
          className="relative my-auto"
        >
          <svg
            viewBox={`0 0 ${STAGE.width} ${STAGE.height}`}
            role="img"
            aria-label={stacked ? text.stacked : text.separated}
            className="drawing"
          >
            <path className="color-layers-apart drawing-guide" d={GUIDES} />
            <Sheet offset={GAP}>
              <WhiteSheet />
            </Sheet>
            <Sheet offset={0}>
              <Film />
              <BlueSheet />
            </Sheet>
            <Sheet offset={-GAP}>
              <Film />
              <RedSheet id="lubang-huruf-lapisan" />
            </Sheet>
          </svg>
          {layers.map(({ color }, index) => (
            <span
              key={color}
              aria-hidden
              style={{
                left: `${((CENTER.x + RIGHT_TIP.x + 18) / STAGE.width) * 100}%`,
                top: `${((CENTER.y + RIGHT_TIP.y + (index - 1) * GAP) / STAGE.height) * 100}%`,
              }}
              className="color-layers-apart absolute -translate-y-1/2 text-sm leading-tight whitespace-nowrap sm:text-base"
            >
              <span className="block font-semibold text-foreground">
                {color}
              </span>
              <span className="text-muted-foreground">{text.sheet}</span>
            </span>
          ))}
        </div>
        <figcaption className="border-t border-(--line) px-5 py-3 text-[0.9375rem] leading-snug text-muted-foreground sm:px-7">
          {note}
        </figcaption>
      </figure>
    </div>
  )
}

/** Satu lembar; `offset` jaraknya dari tengah tumpukan saat dipisah. */
function Sheet({ offset, children }: { offset: number; children: ReactNode }) {
  return (
    <g
      style={{ "--offset": `${offset}px` } as CSSProperties}
      className="color-layers-sheet"
    >
      <g transform={SHEET_TRANSFORM}>{children}</g>
    </g>
  )
}

/** Lapisan bening yang menahan potongan stikernya. */
function Film() {
  return (
    <rect
      width={SIGN.width}
      height={SIGN.height}
      rx={5}
      fill="var(--sticker-film)"
      stroke="var(--sticker-film-line)"
      strokeWidth={1.5}
      className="color-layers-apart"
    />
  )
}

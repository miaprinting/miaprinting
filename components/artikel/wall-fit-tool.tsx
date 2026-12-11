"use client"

/**
 * Cek lebar dinding: seberapa besar logo dan hurufnya kalau nama lengkap
 * dipasang, dibandingkan dengan logonya saja di dinding yang sama.
 *
 * Perbandingan tinggi logo dan huruf mengikuti PT Global Inti Solusindo di
 * foto artikel. Gambarnya dihitung tanpa mengukur halaman, seperti
 * `LetterHeightTool`.
 */
import { useId, useState } from "react"
import { MessageSquarePlus } from "lucide-react"

import { DrawingPerson } from "@/components/artikel/drawing-person"
import { useOrder } from "@/components/artikel/order-context"
import { RulerSlider } from "@/components/artikel/ruler-slider"
import {
  glassButtonClass,
  inputClass,
  labelClass,
} from "@/components/artikel/styles"
import { ToolStatus } from "@/components/artikel/tool-status"
import { useLocale } from "@/components/locale-provider"
import { localized, type Locale } from "@/lib/i18n"
import { CAP_HEIGHT, formatMeters, textWidth } from "@/lib/sign"
import { cn } from "@/lib/utils"

const TEXT = localized(
  {
    title: "Muat tidak di dinding Anda?",
    name: "Nama perusahaan",
    width: "Lebar dinding",
    add: "Masukkan ke pesan WhatsApp",
    caption:
      "Digambar berskala dengan orang setinggi 165 cm. Perbandingan logo dan hurufnya mengikuti PT Global Inti Solusindo.",
    // Isian "Ukuran dinding" di formulir pesan.
    size: (width: string) => `Lebar ${width}`,
    logoAndName: "Logo dan nama",
    logoOnly: "Logo saja",
    letters: (cm: number) => `huruf ± ${cm} cm`,
    logo: (cm: number) => `logo ± ${cm} cm`,
    drawing: (width: string, name: string, letters: number, logo: number) =>
      `Dinding selebar ${width}: dengan nama ${name} hurufnya kira-kira ${letters} cm, dengan logo saja logonya kira-kira ${logo} cm`,
  },
  {
    title: "Will it fit on your wall?",
    name: "Company name",
    width: "Wall width",
    add: "Add to WhatsApp message",
    caption:
      "Drawn to scale next to a person 165 cm tall. The logo-to-letter ratio follows PT Global Inti Solusindo.",
    size: (width: string) => `Width ${width}`,
    logoAndName: "Logo and name",
    logoOnly: "Logo only",
    letters: (cm: number) => `letters ± ${cm} cm`,
    logo: (cm: number) => `logo ± ${cm} cm`,
    drawing: (width: string, name: string, letters: number, logo: number) =>
      `A wall ${width} wide: with the name ${name}, the letters are about ${letters} cm; with the logo only, the logo is about ${logo} cm`,
  }
)

/** Lebar dinding yang bisa dipilih (m). */
const WALL_WIDTH = { min: 1.5, max: 8, step: 0.5 }

/** Tinggi logo dibanding tinggi hurufnya, dari foto PT Global Inti Solusindo. */
const LOGO_RATIO = 5.4

/** Tinggi logo paling besar (m), supaya masih wajar di dinding kantor. */
const MAX_LOGO = 1.1

/**
 * @param example - Nama yang digambar selama isiannya kosong.
 */
export function WallFitTool({ example }: { example: string }) {
  const id = useId()
  const locale = useLocale()
  const text = TEXT[locale]
  const { values, setValue } = useOrder()
  const name = values.name ?? ""
  const [width, setWidth] = useState(3)
  const [added, setAdded] = useState(false)

  function addToMessage() {
    setValue("size", text.size(formatMeters(width, locale)))
    setAdded(true)
  }

  return (
    <div className="wide glass mt-9 grid overflow-hidden rounded-3xl lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
      <div className="flex flex-col items-start gap-5 p-5 sm:p-7">
        <h3 className="font-heading text-xl font-bold tracking-tight text-foreground">
          {text.title}
        </h3>
        <div className="w-full">
          <label htmlFor={`${id}-nama`} className={labelClass}>
            {text.name}
          </label>
          <input
            id={`${id}-nama`}
            type="text"
            value={name}
            maxLength={40}
            autoComplete="off"
            placeholder={example}
            onChange={(event) => setValue("name", event.target.value)}
            className={cn(inputClass, "mt-2")}
          />
        </div>
        <RulerSlider
          id={`${id}-lebar`}
          label={text.width}
          display={formatMeters(width, locale)}
          {...WALL_WIDTH}
          value={width}
          onChange={(value) => {
            setWidth(value)
            setAdded(false)
          }}
        />
        <button
          type="button"
          onClick={addToMessage}
          className={glassButtonClass}
        >
          <MessageSquarePlus aria-hidden />
          {text.add}
        </button>
        <ToolStatus added={added} />
      </div>

      <figure className="flex flex-col border-(--line) max-lg:border-t lg:border-l">
        <WallsDrawing
          locale={locale}
          name={name.trim() || example}
          meters={width}
        />
        <figcaption className="mt-auto border-t border-(--line) px-5 py-3 text-[0.9375rem] leading-snug text-muted-foreground sm:px-7">
          {text.caption}
        </figcaption>
      </figure>
    </div>
  )
}

/** Ukuran bidang gambar, dalam satuan SVG. */
const STAGE = { width: 640, height: 330 }

/** Tinggi dinding kantor dan ruang untuk orang di antara dua dinding (m). */
const ROOM_HEIGHT = 2.8
const GAP = 0.9

function WallsDrawing({
  locale,
  name,
  meters,
}: {
  locale: Locale
  name: string
  meters: number
}) {
  const text = TEXT[locale]
  // Nama mengisi paling banyak 80% dinding, dan logonya tidak lewat batas.
  const letters = Math.min(
    (meters * 0.8 * CAP_HEIGHT) / textWidth(name),
    MAX_LOGO / LOGO_RATIO
  )
  const logo = letters * LOGO_RATIO
  const logoOnly = Math.min(MAX_LOGO, meters * 0.5)

  const scale = Math.min(
    (STAGE.width - 40) / (2 * meters + GAP),
    (STAGE.height - 62) / ROOM_HEIGHT
  )
  const ground = STAGE.height - 14
  const top = ground - ROOM_HEIGHT * scale
  const left = (STAGE.width - (2 * meters + GAP) * scale) / 2
  const right = left + (meters + GAP) * scale
  const wall = meters * scale

  const baseline = ground - 1.2 * scale
  const logoCenter = baseline - (letters + logo / 2 + 0.1) * scale
  const logoOnlyCenter = ground - 1.75 * scale

  const at = (x: number, y: number) => ({
    left: `${(x / STAGE.width) * 100}%`,
    top: `${(y / STAGE.height) * 100}%`,
  })
  const captionClass =
    "absolute -translate-x-1/2 text-[0.8125rem] leading-tight font-semibold whitespace-nowrap text-(--accent-ink) sm:text-base"

  return (
    <div className="relative">
      <svg
        viewBox={`0 0 ${STAGE.width} ${STAGE.height}`}
        role="img"
        aria-label={text.drawing(
          formatMeters(meters, locale),
          name,
          Math.round(letters * 100),
          Math.round(logoOnly * 100)
        )}
        className="drawing"
      >
        {[left, right].map((x) => (
          <rect
            key={x}
            className="drawing-facade"
            x={x}
            y={top}
            width={wall}
            height={ROOM_HEIGHT * scale}
          />
        ))}
        <SampleLogo x={left + wall / 2} y={logoCenter} size={logo * scale} />
        <text
          className="drawing-letters"
          x={left + wall / 2}
          y={baseline}
          fontSize={(letters * scale) / CAP_HEIGHT}
        >
          {name}
        </text>
        <SampleLogo
          x={right + wall / 2}
          y={logoOnlyCenter}
          size={logoOnly * scale}
        />
        <DrawingPerson
          x={left + wall + (GAP / 2) * scale}
          y={ground}
          scale={scale}
        />
        <path className="drawing-ground" d={`M8 ${ground + 1}H${STAGE.width - 8}`} />
      </svg>
      <span
        style={at(left + wall / 2, top - 8)}
        className="absolute -translate-x-1/2 -translate-y-full text-sm whitespace-nowrap sm:text-[0.9375rem]"
      >
        {text.logoAndName}
      </span>
      <span
        style={at(right + wall / 2, top - 8)}
        className="absolute -translate-x-1/2 -translate-y-full text-sm whitespace-nowrap sm:text-[0.9375rem]"
      >
        {text.logoOnly}
      </span>
      <span
        style={at(left + wall / 2, baseline + 8)}
        className={captionClass}
      >
        {text.letters(Math.round(letters * 100))}
      </span>
      <span
        style={at(
          right + wall / 2,
          logoOnlyCenter + (logoOnly * scale) / 2 + 8
        )}
        className={captionClass}
      >
        {text.logo(Math.round(logoOnly * 100))}
      </span>
    </div>
  )
}

/** Logo contoh: lingkaran dengan satu huruf di dalamnya. */
function SampleLogo({ x, y, size }: { x: number; y: number; size: number }) {
  const stroke = Math.max(3, size * 0.12)
  return (
    <g className="drawing-logo" strokeWidth={stroke}>
      <circle cx={x} cy={y} r={size / 2 - stroke / 2} />
      <path
        d={`M${x - size * 0.16} ${y + size * 0.2}V${y - size * 0.2}h${size * 0.32}`}
      />
    </g>
  )
}

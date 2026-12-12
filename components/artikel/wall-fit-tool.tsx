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
import { MessageSquarePlus } from "@/components/icons"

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

const TEXT = localized({
  id: {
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
  en: {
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
  },
  ms: {
    title: "Muat atau tidak di dinding anda?",
    name: "Nama syarikat",
    width: "Lebar dinding",
    add: "Masukkan ke mesej WhatsApp",
    caption:
      "Dilukis berskala dengan orang setinggi 165 cm. Nisbah logo dan hurufnya mengikut PT Global Inti Solusindo.",
    size: (width: string) => `Lebar ${width}`,
    logoAndName: "Logo dan nama",
    logoOnly: "Logo sahaja",
    letters: (cm: number) => `huruf ± ${cm} cm`,
    logo: (cm: number) => `logo ± ${cm} cm`,
    drawing: (width: string, name: string, letters: number, logo: number) =>
      `Dinding selebar ${width}: dengan nama ${name} hurufnya kira-kira ${letters} cm, dengan logo sahaja logonya kira-kira ${logo} cm`,
  },
  zh: {
    title: "放得下您的墙面吗？",
    name: "公司名称",
    width: "墙面宽度",
    add: "加入 WhatsApp 消息",
    caption:
      "按比例绘制，旁边是身高 165 cm 的人。标志与文字的比例参照 PT Global Inti Solusindo。",
    size: (width: string) => `宽 ${width}`,
    logoAndName: "标志和名称",
    logoOnly: "只有标志",
    letters: (cm: number) => `文字 ± ${cm} cm`,
    logo: (cm: number) => `标志 ± ${cm} cm`,
    drawing: (width: string, name: string, letters: number, logo: number) =>
      `宽 ${width} 的墙面：放名称 ${name} 时文字约 ${letters} cm，只放标志时标志约 ${logo} cm`,
  },
  ja: {
    title: "壁に収まりますか？",
    name: "会社名",
    width: "壁の幅",
    add: "WhatsAppのメッセージに追加",
    caption:
      "身長165 cmの人と同じ縮尺で描いています。ロゴと文字の比率はPT Global Inti Solusindoに合わせています。",
    size: (width: string) => `幅 ${width}`,
    logoAndName: "ロゴと社名",
    logoOnly: "ロゴのみ",
    letters: (cm: number) => `文字 ± ${cm} cm`,
    logo: (cm: number) => `ロゴ ± ${cm} cm`,
    drawing: (width: string, name: string, letters: number, logo: number) =>
      `幅${width}の壁：社名「${name}」を入れると文字は約${letters} cm、ロゴのみならロゴは約${logo} cm`,
  },
  ko: {
    title: "벽에 들어갈까요?",
    name: "회사명",
    width: "벽 너비",
    add: "WhatsApp 메시지에 추가",
    caption:
      "키 165 cm인 사람과 같은 축척으로 그렸습니다. 로고와 글자의 비율은 PT Global Inti Solusindo를 따릅니다.",
    size: (width: string) => `너비 ${width}`,
    logoAndName: "로고와 회사명",
    logoOnly: "로고만",
    letters: (cm: number) => `글자 ± ${cm} cm`,
    logo: (cm: number) => `로고 ± ${cm} cm`,
    drawing: (width: string, name: string, letters: number, logo: number) =>
      `너비 ${width}의 벽: 회사명을 넣으면 글자는 약 ${letters} cm, 로고만 넣으면 로고는 약 ${logo} cm (회사명: ${name})`,
  },
})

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

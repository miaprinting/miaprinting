"use client"

/**
 * Kalkulator tinggi huruf: dari jarak baca ke tinggi huruf, digambar di fasad
 * dengan skala yang benar di samping orang setinggi 165 cm.
 *
 * Gambarnya dihitung dari `lib/sign.ts` tanpa mengukur halaman, jadi sudah
 * ada di HTML server. Angka ukurannya teks HTML di atas gambar, supaya tetap
 * terbaca saat gambarnya mengecil di HP.
 */
import { useId, useState, type ReactNode } from "react"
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
import { CAP_HEIGHT, formatMeters, letterHeight, textWidth } from "@/lib/sign"
import { cn } from "@/lib/utils"

/** Jarak baca yang bisa dipilih (m). */
const DISTANCE = { min: 10, max: 80, step: 5 }

const TEXT = localized({
  id: {
    title: "Setinggi apa hurufnya?",
    name: "Nama toko",
    // Nama yang digambar selama isiannya kosong.
    example: "Toko Anda",
    distance: "Dibaca dari jarak",
    meters: (meters: number) => `${meters} meter`,
    add: "Masukkan ke pesan WhatsApp",
    caption:
      "Digambar berskala dengan orang setinggi 165 cm. Lebar tulisan tergantung bentuk hurufnya.",
    // Baris tambahan di pesan WhatsApp.
    line: "Dibaca dari",
    lineValue: (meters: number, height: number) =>
      `${meters} meter, tinggi huruf kira-kira ${height} cm`,
    drawing: (name: string, height: number) =>
      `Nama ${name} setinggi ${height} cm di fasad, dibandingkan dengan tinggi orang`,
  },
  en: {
    title: "How tall should the letters be?",
    name: "Shop name",
    example: "Your Shop",
    distance: "Read from a distance of",
    meters: (meters: number) => `${meters} metres`,
    add: "Add to WhatsApp message",
    caption:
      "Drawn to scale next to a person 165 cm tall. The width depends on the shape of the letters.",
    line: "Read from",
    lineValue: (meters: number, height: number) =>
      `${meters} metres, letters about ${height} cm tall`,
    drawing: (name: string, height: number) =>
      `The name ${name}, ${height} cm tall on the facade, compared with a person's height`,
  },
  ms: {
    title: "Setinggi mana hurufnya?",
    name: "Nama kedai",
    example: "Kedai Anda",
    distance: "Dibaca dari jarak",
    meters: (meters: number) => `${meters} meter`,
    add: "Masukkan ke mesej WhatsApp",
    caption:
      "Dilukis berskala dengan orang setinggi 165 cm. Lebar tulisan bergantung pada bentuk hurufnya.",
    line: "Dibaca dari",
    lineValue: (meters: number, height: number) =>
      `${meters} meter, tinggi huruf kira-kira ${height} cm`,
    drawing: (name: string, height: number) =>
      `Nama ${name} setinggi ${height} cm di fasad, dibandingkan dengan ketinggian orang`,
  },
  zh: {
    title: "字要做多高？",
    name: "店名",
    example: "您的店",
    distance: "阅读距离",
    meters: (meters: number) => `${meters} 米`,
    add: "加入 WhatsApp 消息",
    caption: "按比例绘制，旁边是身高 165 cm 的人。文字宽度取决于字形。",
    line: "阅读距离",
    lineValue: (meters: number, height: number) =>
      `${meters} 米，字高约 ${height} cm`,
    drawing: (name: string, height: number) =>
      `门面上高 ${height} cm 的店名 ${name}，与人的身高对比`,
  },
  ja: {
    title: "文字の高さはどのくらい必要？",
    name: "店名",
    example: "あなたのお店",
    distance: "読む距離",
    meters: (meters: number) => `${meters}メートル`,
    add: "WhatsAppのメッセージに追加",
    caption:
      "身長165 cmの人と同じ縮尺で描いています。文字の幅は書体によって変わります。",
    line: "読む距離",
    lineValue: (meters: number, height: number) =>
      `${meters}メートル、文字の高さ約${height} cm`,
    drawing: (name: string, height: number) =>
      `外壁に高さ${height} cmで入れた店名「${name}」と人の身長の比較`,
  },
  ko: {
    title: "글자를 얼마나 크게 해야 할까요?",
    name: "상호",
    example: "우리 가게",
    distance: "읽는 거리",
    meters: (meters: number) => `${meters}미터`,
    add: "WhatsApp 메시지에 추가",
    caption:
      "키 165 cm인 사람과 같은 축척으로 그렸습니다. 글자 너비는 글꼴 모양에 따라 달라집니다.",
    line: "읽는 거리",
    lineValue: (meters: number, height: number) =>
      `${meters}미터, 글자 높이 약 ${height} cm`,
    drawing: (name: string, height: number) =>
      `외벽에 높이 ${height} cm로 넣은 상호 ${name}, 사람 키와 비교`,
  },
})

/**
 * @param children - Patokan ukurannya, dari teks artikel.
 */
export function LetterHeightTool({ children }: { children: ReactNode }) {
  const id = useId()
  const locale = useLocale()
  const text = TEXT[locale]
  const { values, setValue, setExtra } = useOrder()
  const name = values.name ?? ""
  const [distance, setDistance] = useState(30)
  const [added, setAdded] = useState(false)
  const height = letterHeight(distance)

  function addToMessage() {
    setExtra("distance", (lang) => ({
      line: TEXT[lang].line,
      value: TEXT[lang].lineValue(distance, height),
    }))
    setAdded(true)
  }

  return (
    <div className="wide glass mt-6 grid overflow-hidden rounded-3xl lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
      <div className="flex flex-col items-start gap-5 p-5 sm:p-7">
        <div>
          <h3 className="font-heading text-xl font-bold tracking-tight text-foreground">
            {text.title}
          </h3>
          <p className="mt-2 text-base leading-relaxed text-pretty">
            {children}
          </p>
        </div>
        <div className="w-full">
          <label htmlFor={`${id}-nama`} className={labelClass}>
            {text.name}
          </label>
          <input
            id={`${id}-nama`}
            type="text"
            value={name}
            maxLength={26}
            autoComplete="off"
            placeholder={text.example}
            onChange={(event) => setValue("name", event.target.value)}
            className={cn(inputClass, "mt-2")}
          />
        </div>
        <RulerSlider
          id={`${id}-jarak`}
          label={text.distance}
          display={text.meters(distance)}
          {...DISTANCE}
          value={distance}
          onChange={(value) => {
            setDistance(value)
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
        <FacadeDrawing
          locale={locale}
          name={name.trim() || text.example}
          centimeters={height}
        />
        <figcaption className="mt-auto border-t border-(--line) px-5 py-3 text-[0.9375rem] leading-snug text-muted-foreground sm:px-7">
          {text.caption}
        </figcaption>
      </figure>
    </div>
  )
}

/** Ukuran bidang gambar, dalam satuan SVG. */
const STAGE = { width: 640, height: 380 }

/** Ruang di kanan untuk angka tinggi hurufnya. */
const LABEL_SPACE = 96

function FacadeDrawing({
  locale,
  name,
  centimeters,
}: {
  locale: Locale
  name: string
  centimeters: number
}) {
  const height = centimeters / 100
  const width = (height * textWidth(name)) / CAP_HEIGHT

  // Fasad paling kecil 5 × 4,1 m, dan melebar kalau namanya panjang.
  const facadeWidth = Math.max(width + 1, 5)
  const facadeHeight = Math.max(4.1, height + 3.7)
  const scale = Math.min(
    (STAGE.width - 24 - LABEL_SPACE) / facadeWidth,
    (STAGE.height - 72) / facadeHeight
  )

  const ground = STAGE.height - 14
  const left =
    24 + (STAGE.width - 24 - LABEL_SPACE - facadeWidth * scale) / 2
  const right = left + facadeWidth * scale
  const center = (left + right) / 2
  const baseline = ground - 2.75 * scale
  const top = baseline - height * scale
  const half = (width * scale) / 2
  const widthLine = top - 14
  const heightLine = right + 14

  /** Letak teks HTML di atas gambar. */
  const at = (x: number, y: number) => ({
    left: `${(x / STAGE.width) * 100}%`,
    top: `${(y / STAGE.height) * 100}%`,
  })

  return (
    <div className="relative">
      <svg
        viewBox={`0 0 ${STAGE.width} ${STAGE.height}`}
        role="img"
        aria-label={TEXT[locale].drawing(name, centimeters)}
        className="drawing"
      >
        <rect
          className="drawing-facade"
          x={left}
          y={ground - facadeHeight * scale}
          width={facadeWidth * scale}
          height={facadeHeight * scale}
        />
        <rect
          className="drawing-glass"
          x={left + 0.5 * scale}
          y={ground - 2 * scale}
          width={(facadeWidth - 2.6) * scale}
          height={1.6 * scale}
        />
        <rect
          className="drawing-glass"
          x={right - 1.6 * scale}
          y={ground - 2.1 * scale}
          width={0.95 * scale}
          height={2.1 * scale}
        />
        <text
          className="drawing-letters"
          x={center}
          y={baseline}
          fontSize={(height * scale) / CAP_HEIGHT}
        >
          {name}
        </text>
        <path
          className="drawing-measure"
          d={`M${center - half} ${widthLine}H${center + half}M${center - half} ${widthLine - 6}v12M${center + half} ${widthLine - 6}v12`}
        />
        <path
          className="drawing-measure"
          d={`M${heightLine} ${top}V${baseline}M${heightLine - 6} ${top}h12M${heightLine - 6} ${baseline}h12`}
        />
        <path
          className="drawing-measure"
          strokeDasharray="3 4"
          d={`M${center + half + 6} ${baseline}H${heightLine - 8}M${center + half + 6} ${top}H${heightLine - 8}`}
        />
        <DrawingPerson x={right - 2.15 * scale} y={ground} scale={scale} />
        <path className="drawing-ground" d={`M8 ${ground + 1}H${STAGE.width - 8}`} />
      </svg>
      <span
        style={at(center, widthLine - 8)}
        className="absolute -translate-x-1/2 -translate-y-full font-semibold whitespace-nowrap text-(--accent-ink)"
      >
        ± {formatMeters(width, locale)}
      </span>
      <span
        style={at(heightLine + 13, (top + baseline) / 2)}
        className="absolute -translate-y-1/2 font-semibold whitespace-nowrap text-(--accent-ink)"
      >
        {centimeters} cm
      </span>
    </div>
  )
}

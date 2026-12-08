/**
 * Cara menempel stiker yang sudah diberi masking, digambar dalam empat
 * langkah: bersihkan, tempelkan, gosok, lalu kupas maskingnya.
 *
 * Gambarnya tetap; teksnya dikirim dari artikel.
 */
import { cn } from "@/lib/utils"

/** Satu langkah. */
export type MaskingStep = { title: string; text: string }

const DRAWINGS = [WipeDrawing, StickDrawing, RubDrawing, PeelDrawing]

/**
 * @param steps - Empat langkah, dengan urutan yang sama seperti gambarnya.
 */
export function MaskingSteps({
  steps,
}: {
  steps: [MaskingStep, MaskingStep, MaskingStep, MaskingStep]
}) {
  return (
    <ol className="wide glass mt-9 grid list-none overflow-hidden rounded-3xl sm:grid-cols-2 lg:grid-cols-4">
      {steps.map(({ title, text }, index) => {
        const Drawing = DRAWINGS[index]
        return (
          <li
            key={title}
            className={cn(
              // Di HP gambarnya di samping teks, supaya tidak memanjang.
              "border-(--line) max-sm:grid max-sm:grid-cols-[8.5rem_minmax(0,1fr)] max-sm:items-center",
              index > 0 && "max-sm:border-t",
              index % 2 === 1 && "sm:border-l",
              index > 1 && "sm:max-lg:border-t",
              index === 2 && "lg:border-l"
            )}
          >
            <div className="border-(--line) p-3 pr-0 sm:border-b sm:px-5 sm:pt-5 sm:pb-4">
              <Drawing />
            </div>
            <div className="p-4 sm:p-5 sm:pt-4">
              <h3 className="font-heading text-lg leading-snug font-bold tracking-tight text-foreground">
                {index + 1}. {title}
              </h3>
              <p className="mt-1.5 text-base leading-normal text-pretty">
                {text}
              </p>
            </div>
          </li>
        )
      })}
    </ol>
  )
}

/** Kaca tempat stikernya ditempel. */
function Pane() {
  return (
    <rect
      className="drawing-glass"
      x={16}
      y={10}
      width={208}
      height={128}
      rx={4}
    />
  )
}

/** Tulisan contohnya. */
function Letters() {
  return (
    <text
      x={120}
      y={90}
      fontSize={46}
      textLength={124}
      fill="var(--sticker-red)"
      stroke="none"
      className="sticker-text"
    >
      BUKA
    </text>
  )
}

function WipeDrawing() {
  return (
    <svg
      viewBox="0 0 240 148"
      role="img"
      aria-label="Lap mengusap kaca sampai bersih"
      className="drawing"
    >
      <Pane />
      <path
        className="drawing-sight"
        d="M42 106C60 40 88 40 92 74S120 112 142 72"
        strokeLinecap="round"
      />
      {/* Kain lap. */}
      <g transform="rotate(-14 166 62)">
        <rect
          x={138}
          y={40}
          width={56}
          height={44}
          rx={9}
          fill="var(--drawing-page)"
        />
        <rect
          className="drawing-thin"
          x={145}
          y={47}
          width={42}
          height={30}
          rx={5}
          strokeDasharray="4 4"
        />
      </g>
      <path className="drawing-thin" d="M40 28v14M33 35h14M204 106v12M198 112h12" />
    </svg>
  )
}

function StickDrawing() {
  return (
    <svg
      viewBox="0 0 240 148"
      role="img"
      aria-label="Kertas belakang stiker dikupas dari pojoknya"
      className="drawing"
    >
      {/* Kertas belakangnya, sudah lepas dari sisi kanan dan menjuntai. */}
      <path
        className="drawing-tool"
        d="M38 106H162C138 112 112 122 92 140H22C28 124 32 114 38 106Z"
        fill="var(--drawing-page)"
        strokeLinejoin="round"
      />
      {/* Maskingnya, dengan huruf di baliknya. */}
      <rect x={38} y={34} width={164} height={72} fill="var(--sticker-mask)" />
      <Letters />
      <path className="drawing-arrow" d="M188 118Q166 132 130 138" />
      <path className="drawing-arrow" d="M138 130l-9 8 11 5" />
    </svg>
  )
}

function RubDrawing() {
  return (
    <svg
      viewBox="0 0 240 148"
      role="img"
      aria-label="Kartu digosokkan di atas masking, dari tengah ke kedua tepinya"
      className="drawing"
    >
      <Pane />
      <rect x={38} y={38} width={164} height={72} fill="var(--sticker-mask)" />
      <Letters />
      <path
        className="drawing-tool"
        d="M112 22l26 6-16 84-26-6z"
        fill="var(--drawing-page)"
        strokeLinejoin="round"
      />
      <path className="drawing-arrow" d="M90 124H50M146 124h44" />
      <path className="drawing-arrow" d="M56 118l-7 6 7 6M184 118l7 6-7 6" />
    </svg>
  )
}

function PeelDrawing() {
  return (
    <svg
      viewBox="0 0 240 148"
      role="img"
      aria-label="Masking ditarik rebah dari kiri ke kanan, hurufnya tertinggal di kaca"
      className="drawing"
    >
      <Pane />
      <Letters />
      <rect x={152} y={38} width={50} height={72} fill="var(--sticker-mask)" />
      {/* Bagian yang sudah lepas, dilipat rebah ke kanan. */}
      <path
        className="drawing-tool"
        d="M152 38C164 28 180 26 196 30V102C180 98 164 100 152 110Z"
        fill="var(--drawing-page)"
        strokeLinejoin="round"
      />
      <path className="drawing-arrow" d="M166 68h48" />
      <path className="drawing-arrow" d="M206 61l8 7-8 7" />
    </svg>
  )
}

/**
 * Urutan biaya papan nama dari yang paling hemat, digambar: di atas lantai
 * satu dengan tangga, di lantai atas dengan scaffolding, dan pole sign.
 *
 * Ketiga gambar memakai skala yang sama (22 satuan = 1 meter), jadi tingginya
 * bisa langsung dibandingkan. Angka harga sengaja tidak ada; pita di bawah
 * gambar makin tebal ke kanan menunjukkan mana yang lebih mahal.
 */
import type { CSSProperties } from "react"

import { DrawingPerson } from "@/components/artikel/drawing-person"
import { cn } from "@/lib/utils"

const SCALE = 22
const GROUND = 240

/** Satu tingkat biaya. */
export type CostLevel = {
  /** Posisinya di urutan: "Paling hemat". */
  note: string
  title: string
  text: string
}

/** Tebal pita di tepi kiri dan kanan setiap gambar (px). */
const WEDGE = [
  [3, 12],
  [12, 22],
  [22, 34],
]

const DRAWINGS = [LadderDrawing, ScaffoldingDrawing, PoleDrawing]

/**
 * @param levels - Tiga tingkat, urut dari yang paling hemat.
 */
export function CostDrawing({
  levels,
}: {
  levels: [CostLevel, CostLevel, CostLevel]
}) {
  return (
    <figure className="wide glass mt-9 overflow-hidden rounded-3xl">
      <div className="grid md:grid-cols-3">
        {levels.map(({ note, title, text }, index) => {
          const Drawing = DRAWINGS[index]
          const [left, right] = WEDGE[index]
          return (
            <div
              key={title}
              className={cn(
                "grid grid-cols-[8.5rem_minmax(0,1fr)] border-(--line) max-md:items-end md:block",
                index > 0 && "border-t md:border-t-0 md:border-l"
              )}
            >
              <div className="pt-4 md:pt-6">
                <Drawing />
                <div
                  aria-hidden
                  style={
                    { "--from": `${left}px`, "--to": `${right}px` } as CSSProperties
                  }
                  className="h-8.5 bg-(--band) [clip-path:polygon(0_calc(100%-var(--from)),100%_calc(100%-var(--to)),100%_100%,0_100%)]"
                />
              </div>
              <div className="self-center p-4 md:p-6 md:pt-5">
                <p className="text-[0.9375rem] text-muted-foreground">{note}</p>
                <h3 className="mt-0.5 font-heading text-lg leading-snug font-bold tracking-tight text-foreground md:text-xl">
                  {title}
                </h3>
                <p className="mt-1.5 text-base leading-normal">{text}</p>
              </div>
            </div>
          )
        })}
      </div>
      <figcaption className="border-t border-(--line) px-4 py-3 text-[0.9375rem] text-muted-foreground md:px-6">
        Ketiga gambar memakai skala yang sama.
      </figcaption>
    </figure>
  )
}

/** Ruko bertingkat; `x` tepi kirinya. */
function Shophouse({ x, floors }: { x: number; floors: number }) {
  const width = 92
  const height = floors * 70
  const upper = Array.from({ length: floors - 1 }, (_, i) => i + 1)

  return (
    <>
      <rect
        className="drawing-wall"
        x={x}
        y={GROUND - height}
        width={width}
        height={height}
      />
      {upper.map((floor) => {
        const top = GROUND - floor * 70
        return (
          <g key={floor}>
            <path d={`M${x} ${top}h${width}`} />
            <rect className="drawing-glass" x={x + 12} y={top - 46} width={28} height={26} />
            <rect className="drawing-glass" x={x + 52} y={top - 46} width={28} height={26} />
          </g>
        )
      })}
      <rect className="drawing-glass" x={x + 10} y={198} width={44} height={34} />
      <rect className="drawing-glass" x={x + 62} y={194} width={20} height={46} />
    </>
  )
}

function Ground() {
  return <path className="drawing-ground" d="M6 241h288" />
}

function LadderDrawing() {
  return (
    <svg
      viewBox="0 0 300 244"
      role="img"
      aria-label="Papan nama di atas lantai satu, dipasang dengan tangga"
      className="drawing"
    >
      <Shophouse x={120} floors={2} />
      <rect className="drawing-board" x={128} y={166} width={76} height={18} />
      <text className="drawing-sign" x={166} y={179.5} fontSize={13}>
        toko
      </text>
      <path className="drawing-tool" d="M84 240l33-74M95 240l33-74" />
      <path
        className="drawing-tool drawing-thin"
        d="M88.5 230h11M93 220h11M97.4 210h11M101.9 200h11M106.3 190h11M110.8 180h11"
      />
      <DrawingPerson x={62} y={GROUND} scale={SCALE} />
      <Ground />
    </svg>
  )
}

function ScaffoldingDrawing() {
  return (
    <svg
      viewBox="0 0 300 244"
      role="img"
      aria-label="Papan nama di lantai tiga, dipasang dengan scaffolding"
      className="drawing"
    >
      <Shophouse x={120} floors={3} />
      <rect className="drawing-board" x={126} y={36} width={80} height={18} />
      <text className="drawing-sign" x={166} y={49.5} fontSize={13}>
        toko
      </text>
      <path
        className="drawing-tool"
        d="M70 240V60M108 240V60M70 60h38M70 105h38M70 150h38M70 195h38"
      />
      <path
        className="drawing-tool drawing-thin"
        d="M70 105l38-45M70 150l38-45M70 195l38-45M70 240l38-45"
      />
      <DrawingPerson x={89} y={60} scale={SCALE} />
      <Ground />
    </svg>
  )
}

function PoleDrawing() {
  return (
    <svg
      viewBox="0 0 300 244"
      role="img"
      aria-label="Pole sign: papan nama di atas tiang tinggi di samping bangunan"
      className="drawing"
    >
      <Shophouse x={176} floors={2} />
      <path className="drawing-pole" d="M98 240V58" />
      <path
        className="drawing-thin"
        d="M103 218h8v9h-8M103 194h8v9h-8M103 170h8v9h-8M103 146h8v9h-8M103 122h8v9h-8M103 98h8v9h-8"
      />
      <rect className="drawing-board" x={40} y={14} width={116} height={44} />
      <text className="drawing-sign" x={98} y={45} fontSize={29}>
        toko
      </text>
      <DrawingPerson x={56} y={GROUND} scale={SCALE} />
      <Ground />
    </svg>
  )
}

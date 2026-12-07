/**
 * Kapan cukup papan nama di fasad dan kapan perlu pole sign, digambar dari
 * samping: apa yang dilihat orang dari jalan.
 *
 * Gambarnya tetap; teks penjelasnya dikirim dari artikel.
 */
import type { ReactNode } from "react"

import { DrawingPerson } from "@/components/artikel/drawing-person"

const SCALE = 22
const GROUND = 200

/**
 * @param facade - Penjelasan saat papan nama di fasad sudah cukup.
 * @param pole - Penjelasan saat pole sign baru terasa gunanya.
 */
export function PoleSignDrawing({
  facade,
  pole,
}: {
  facade: ReactNode
  pole: ReactNode
}) {
  return (
    <div className="wide glass mt-9 grid overflow-hidden rounded-3xl md:grid-cols-2">
      <div>
        <div className="border-b border-(--line) pt-5">
          <FacadeDrawing />
        </div>
        <div className="p-5 md:p-6">
          <h3 className="font-heading text-xl font-bold tracking-tight text-foreground">
            Cukup di fasad
          </h3>
          <p className="mt-2 text-pretty">{facade}</p>
        </div>
      </div>
      <div className="border-(--line) max-md:border-t md:border-l">
        <div className="border-b border-(--line) pt-5">
          <PoleDrawing />
        </div>
        <div className="p-5 md:p-6">
          <h3 className="font-heading text-xl font-bold tracking-tight text-foreground">
            Pole sign terasa gunanya
          </h3>
          <p className="mt-2 text-pretty">{pole}</p>
        </div>
      </div>
    </div>
  )
}

function FacadeDrawing() {
  return (
    <svg
      viewBox="0 0 460 203"
      role="img"
      aria-label="Tampak samping: orang lewat persis di depan ruko dan langsung melihat papan nama di fasad"
      className="drawing"
    >
      <rect className="drawing-wall" x={330} y={60} width={120} height={140} />
      <path d="M330 130h120" />
      <rect className="drawing-glass" x={330} y={152} width={7} height={48} />
      <rect className="drawing-board" x={319} y={104} width={12} height={24} />
      <path className="drawing-sight" d="M228 166L316 118" />
      <DrawingPerson x={222} y={GROUND} scale={SCALE} />
      <text className="drawing-label" x={310} y={94} textAnchor="end">
        Papan nama di fasad
      </text>
      <text className="drawing-label" x={206} y={188} textAnchor="end">
        Orang lewat
      </text>
      <path className="drawing-ground" d="M6 201h448" />
    </svg>
  )
}

function PoleDrawing() {
  return (
    <svg
      viewBox="0 0 460 203"
      role="img"
      aria-label="Tampak samping: papan nama di fasad tertutup pohon, pole sign di dekat jalan tetap kelihatan"
      className="drawing"
    >
      <rect className="drawing-wall" x={382} y={60} width={72} height={140} />
      <path d="M382 130h72" />
      <rect className="drawing-glass" x={382} y={152} width={7} height={48} />
      <rect
        className="drawing-board"
        data-off=""
        x={371}
        y={104}
        width={12}
        height={24}
      />
      <path className="drawing-pole" d="M274 200v-50" strokeWidth={7} />
      <path
        className="drawing-tree"
        d="M240 152a19 19 0 0 1 2-32a24 24 0 0 1 40-18a22 22 0 0 1 28 26a17 17 0 0 1-6 26z"
      />
      <path className="drawing-pole" d="M190 200V52" />
      <rect className="drawing-board" x={142} y={14} width={96} height={38} />
      <text className="drawing-sign" x={190} y={41} fontSize={25}>
        toko
      </text>
      <path className="drawing-sight" d="M54 164L138 48" />
      <path className="drawing-sight" d="M56 167L238 139" />
      <path className="drawing-blocked" d="M234 133l12 12M246 133l-12 12" />
      <DrawingPerson x={48} y={GROUND} scale={SCALE} />
      <text className="drawing-label" x={248} y={40}>
        Pole sign
      </text>
      <text className="drawing-label" x={366} y={94} textAnchor="end">
        Fasad
      </text>
      <text className="drawing-label" x={290} y={188}>
        Pohon
      </text>
      <path className="drawing-ground" d="M6 201h448" />
    </svg>
  )
}

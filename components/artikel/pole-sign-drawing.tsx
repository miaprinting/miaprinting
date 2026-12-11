/**
 * Kapan cukup papan nama di fasad dan kapan perlu pole sign, digambar dari
 * samping: apa yang dilihat orang dari jalan.
 *
 * Gambarnya tetap; teks penjelasnya dikirim dari artikel.
 */
import type { ReactNode } from "react"

import { DrawingPerson } from "@/components/artikel/drawing-person"
import { localized, type Locale } from "@/lib/i18n"

const SCALE = 22
const GROUND = 200

/** Judul dan tulisan di gambar. */
const TEXT = localized(
  {
    facadeTitle: "Cukup di fasad",
    poleTitle: "Pole sign terasa gunanya",
    facadeDrawing:
      "Tampak samping: orang lewat persis di depan ruko dan langsung melihat papan nama di fasad",
    poleDrawing:
      "Tampak samping: papan nama di fasad tertutup pohon, pole sign di dekat jalan tetap kelihatan",
    facadeSign: "Papan nama di fasad",
    passerby: "Orang lewat",
    poleSign: "Pole sign",
    facade: "Fasad",
    tree: "Pohon",
    shop: "toko",
  },
  {
    facadeTitle: "The facade is enough",
    poleTitle: "When a pole sign is worth it",
    facadeDrawing:
      "Side view: people pass right in front of the shophouse and see the sign on the facade straight away",
    poleDrawing:
      "Side view: the sign on the facade is hidden by a tree, while the pole sign near the road stays visible",
    facadeSign: "Sign on the facade",
    passerby: "Passer-by",
    poleSign: "Pole sign",
    facade: "Facade",
    tree: "Tree",
    shop: "shop",
  }
)

type Text = (typeof TEXT)["id"]

/**
 * @param locale - Bahasa artikel, untuk judul dan tulisan di gambar.
 * @param facade - Penjelasan saat papan nama di fasad sudah cukup.
 * @param pole - Penjelasan saat pole sign baru terasa gunanya.
 */
export function PoleSignDrawing({
  locale,
  facade,
  pole,
}: {
  locale: Locale
  facade: ReactNode
  pole: ReactNode
}) {
  const text = TEXT[locale]

  return (
    <div className="wide glass mt-9 grid overflow-hidden rounded-3xl md:grid-cols-2">
      <div>
        <div className="border-b border-(--line) pt-5">
          <FacadeDrawing text={text} />
        </div>
        <div className="p-5 md:p-6">
          <h3 className="font-heading text-xl font-bold tracking-tight text-foreground">
            {text.facadeTitle}
          </h3>
          <p className="mt-2 text-pretty">{facade}</p>
        </div>
      </div>
      <div className="border-(--line) max-md:border-t md:border-l">
        <div className="border-b border-(--line) pt-5">
          <PoleDrawing text={text} />
        </div>
        <div className="p-5 md:p-6">
          <h3 className="font-heading text-xl font-bold tracking-tight text-foreground">
            {text.poleTitle}
          </h3>
          <p className="mt-2 text-pretty">{pole}</p>
        </div>
      </div>
    </div>
  )
}

function FacadeDrawing({ text }: { text: Text }) {
  return (
    <svg
      viewBox="0 0 460 203"
      role="img"
      aria-label={text.facadeDrawing}
      className="drawing"
    >
      <rect className="drawing-wall" x={330} y={60} width={120} height={140} />
      <path d="M330 130h120" />
      <rect className="drawing-glass" x={330} y={152} width={7} height={48} />
      <rect className="drawing-board" x={319} y={104} width={12} height={24} />
      <path className="drawing-sight" d="M228 166L316 118" />
      <DrawingPerson x={222} y={GROUND} scale={SCALE} />
      <text className="drawing-label" x={310} y={94} textAnchor="end">
        {text.facadeSign}
      </text>
      <text className="drawing-label" x={206} y={188} textAnchor="end">
        {text.passerby}
      </text>
      <path className="drawing-ground" d="M6 201h448" />
    </svg>
  )
}

function PoleDrawing({ text }: { text: Text }) {
  return (
    <svg
      viewBox="0 0 460 203"
      role="img"
      aria-label={text.poleDrawing}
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
        {text.shop}
      </text>
      <path className="drawing-sight" d="M54 164L138 48" />
      <path className="drawing-sight" d="M56 167L238 139" />
      <path className="drawing-blocked" d="M234 133l12 12M246 133l-12 12" />
      <DrawingPerson x={48} y={GROUND} scale={SCALE} />
      <text className="drawing-label" x={248} y={40}>
        {text.poleSign}
      </text>
      <text className="drawing-label" x={366} y={94} textAnchor="end">
        {text.facade}
      </text>
      <text className="drawing-label" x={290} y={188}>
        {text.tree}
      </text>
      <path className="drawing-ground" d="M6 201h448" />
    </svg>
  )
}

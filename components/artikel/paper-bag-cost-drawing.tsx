/**
 * Urutan harga per pcs paper bag dari yang paling hemat, digambar: duplex
 * tanpa tali yang dipesan banyak, tas putih bertali kur yang dipesan banyak,
 * dan tas yang sama dipesan sedikit. Tumpukan tas di belakang menunjukkan
 * pesanan banyak. Bingkai dan pitanya dari `CostLevels`.
 */
import { CostLevels, type CostLevel } from "@/components/artikel/cost-levels"
import { localized, type Locale } from "@/lib/i18n"

/** Teks alternatif gambar. */
const TEXT = localized({
  id: {
    duplex: "Tumpukan paper bag duplex tanpa tali, dengan lubang pegangan",
    many: "Tumpukan paper bag putih dengan tali kur dan ring",
    few: "Satu paper bag putih dengan tali kur dan ring",
  },
  en: {
    duplex: "A stack of duplex paper bags with no handles, only a cut-out grip",
    many: "A stack of white paper bags with rope handles and metal eyelets",
    few: "A single white paper bag with rope handles and metal eyelets",
  },
  ms: {
    duplex: "Timbunan beg kertas duplex tanpa tali, dengan lubang pemegang",
    many: "Timbunan beg kertas putih dengan tali kord dan cincin logam",
    few: "Sebuah beg kertas putih dengan tali kord dan cincin logam",
  },
  zh: {
    duplex: "一叠没有提绳、只有手提孔的灰底白板纸袋",
    many: "一叠带绳提手和金属气眼的白色纸袋",
    few: "一个带绳提手和金属气眼的白色纸袋",
  },
  ja: {
    duplex: "手穴だけでひものない、コートボールの紙袋の束",
    many: "ロープの手提げとハトメが付いた白い紙袋の束",
    few: "ロープの手提げとハトメが付いた白い紙袋1枚",
  },
  ko: {
    duplex: "끈 없이 손잡이 구멍만 있는 듀플렉스 종이 쇼핑백 묶음",
    many: "로프 손잡이와 금속 아일렛이 달린 흰색 종이 쇼핑백 묶음",
    few: "로프 손잡이와 금속 아일렛이 달린 흰색 종이 쇼핑백 한 장",
  },
})

/** Lebar dan tinggi muka tas, serta tebal sisinya ke belakang. */
const WIDTH = 110
const HEIGHT = 148
const DEPTH_X = 18
const DEPTH_Y = 8
const GROUND = 241

/**
 * @param locale - Bahasa artikel, untuk teks alternatif gambar.
 * @param levels - Tiga tingkat, urut dari yang paling hemat.
 * @param caption - Keterangan di bawah ketiganya.
 */
export function PaperBagCostDrawing({
  locale,
  levels,
  caption,
}: {
  locale: Locale
  levels: [CostLevel, CostLevel, CostLevel]
  caption: string
}) {
  const text = TEXT[locale]
  return (
    <CostLevels
      levels={levels}
      drawings={[
        <BagsDrawing key="duplex" label={text.duplex} handle="hole" count={3} />,
        <BagsDrawing key="banyak" label={text.many} handle="rope" count={3} />,
        <BagsDrawing key="sedikit" label={text.few} handle="rope" count={1} />,
      ]}
      caption={caption}
    />
  )
}

type Handle = "hole" | "rope"

function BagsDrawing({
  label,
  handle,
  count,
}: {
  label: string
  handle: Handle
  count: number
}) {
  // Tas di belakang bergeser ke kanan atas; yang paling jauh digambar dulu.
  const shiftX = 22
  const shiftY = 8
  const total = WIDTH + DEPTH_X + (count - 1) * shiftX
  const left = (300 - total) / 2
  const bags = Array.from({ length: count }, (_, i) => count - 1 - i)

  return (
    <svg viewBox="0 0 300 244" role="img" aria-label={label} className="drawing">
      {bags.map((depth) => (
        <Bag
          key={depth}
          x={left + depth * shiftX}
          bottom={GROUND - depth * shiftY}
          handle={handle}
        />
      ))}
      <path className="drawing-ground" d="M6 241h288" />
    </svg>
  )
}

/** Satu tas berdiri; `x` tepi kiri muka tas, `bottom` alasnya. */
function Bag({
  x,
  bottom,
  handle,
}: {
  x: number
  bottom: number
  handle: Handle
}) {
  const top = bottom - HEIGHT
  const back = { x: x + DEPTH_X, y: top - DEPTH_Y }
  const duplex = handle === "hole"
  // Ujung tali di muka tas, dan pasangannya di panel belakang.
  const left = x + 36
  const right = x + WIDTH - 36
  const eyelet = top + 11

  return (
    <g>
      {!duplex && (
        <Rope from={left + DEPTH_X} to={right + DEPTH_X} y={eyelet - DEPTH_Y} />
      )}
      {/* Mulut tas: sisi dalam terlihat di antara panel depan dan belakang. */}
      <path
        className={duplex ? "bag-inside" : "bag-paper"}
        d={`M${x} ${top}L${back.x} ${back.y}h${WIDTH}L${x + WIDTH} ${top}Z`}
      />
      <path
        className="bag-side"
        d={`M${x + WIDTH} ${top}L${back.x + WIDTH} ${back.y}V${bottom - DEPTH_Y}L${x + WIDTH} ${bottom}Z`}
      />
      <rect className="bag-paper" x={x} y={top} width={WIDTH} height={HEIGHT} />
      {/* Logo dan nama pemesan. */}
      <circle className="drawing-thin" cx={x + WIDTH / 2} cy={top + 62} r={14} />
      <path
        className="drawing-thin"
        d={`M${x + 34} ${top + 94}h${WIDTH - 68}M${x + 42} ${top + 104}h${WIDTH - 84}`}
      />
      {duplex ? (
        <rect
          className="bag-inside"
          x={x + 35}
          y={top + 10}
          width={WIDTH - 70}
          height={13}
          rx={6.5}
        />
      ) : (
        <>
          <Rope from={left} to={right} y={eyelet} />
          <circle className="bag-eyelet" cx={left} cy={eyelet} r={3.2} />
          <circle className="bag-eyelet" cx={right} cy={eyelet} r={3.2} />
        </>
      )}
    </g>
  )
}

/** Tali kur melengkung dari satu ring ke ring lainnya. */
function Rope({ from, to, y }: { from: number; to: number; y: number }) {
  const rise = 58
  return (
    <path
      className="bag-rope"
      d={`M${from} ${y}C${from - 5} ${y - rise} ${to + 5} ${y - rise} ${to} ${y}`}
    />
  )
}

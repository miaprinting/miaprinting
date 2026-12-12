/**
 * Urutan biaya papan nama dari yang paling hemat, digambar: di atas lantai
 * satu dengan tangga, di lantai atas dengan scaffolding, dan pole sign.
 *
 * Ketiga gambar memakai skala yang sama (22 satuan = 1 meter), jadi tingginya
 * bisa langsung dibandingkan. Bingkai dan pitanya dari `CostLevels`.
 */
import { CostLevels, type CostLevel } from "@/components/artikel/cost-levels"
import { DrawingPerson } from "@/components/artikel/drawing-person"
import { localized, type Locale } from "@/lib/i18n"

const SCALE = 22
const GROUND = 240

/** Teks di dalam dan di bawah gambar. */
const TEXT = localized({
  id: {
    caption: "Ketiga gambar memakai skala yang sama.",
    shop: "toko",
    ladder: "Papan nama di atas lantai satu, dipasang dengan tangga",
    scaffolding: "Papan nama di lantai tiga, dipasang dengan scaffolding",
    pole: "Pole sign: papan nama di atas tiang tinggi di samping bangunan",
  },
  en: {
    caption: "All three drawings use the same scale.",
    shop: "shop",
    ladder: "A sign above the ground floor, put up with a ladder",
    scaffolding:
      "A sign at the top of a three-storey building, put up with scaffolding",
    pole: "Pole sign: a sign on a tall pole beside the building",
  },
  ms: {
    caption: "Ketiga-tiga lukisan menggunakan skala yang sama.",
    shop: "kedai",
    ladder: "Papan tanda di atas tingkat bawah, dipasang dengan tangga",
    scaffolding: "Papan tanda di tingkat tiga, dipasang dengan perancah",
    pole: "Pole sign: papan tanda di atas tiang tinggi di sebelah bangunan",
  },
  zh: {
    caption: "三张图使用相同的比例。",
    shop: "店铺",
    ladder: "一楼上方的招牌，用梯子安装",
    scaffolding: "三楼的招牌，用脚手架安装",
    pole: "立柱招牌：建筑旁高柱顶上的招牌",
  },
  ja: {
    caption: "3つの図は同じ縮尺で描いています。",
    shop: "店舗",
    ladder: "1階の上の看板。はしごで取り付け",
    scaffolding: "3階の看板。足場を組んで取り付け",
    pole: "ポールサイン：建物の横の高いポールの上の看板",
  },
  ko: {
    caption: "세 그림 모두 같은 축척입니다.",
    shop: "매장",
    ladder: "1층 위의 간판, 사다리로 설치",
    scaffolding: "3층의 간판, 비계를 세워 설치",
    pole: "폴사인: 건물 옆 높은 기둥 위의 간판",
  },
})

type Text = (typeof TEXT)["id"]

/**
 * @param locale - Bahasa artikel, untuk tulisan di gambar.
 * @param levels - Tiga tingkat, urut dari yang paling hemat.
 */
export function CostDrawing({
  locale,
  levels,
}: {
  locale: Locale
  levels: [CostLevel, CostLevel, CostLevel]
}) {
  const text = TEXT[locale]
  return (
    <CostLevels
      levels={levels}
      drawings={[
        <LadderDrawing key="tangga" text={text} />,
        <ScaffoldingDrawing key="scaffolding" text={text} />,
        <PoleDrawing key="tiang" text={text} />,
      ]}
      caption={text.caption}
    />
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

function LadderDrawing({ text }: { text: Text }) {
  return (
    <svg
      viewBox="0 0 300 244"
      role="img"
      aria-label={text.ladder}
      className="drawing"
    >
      <Shophouse x={120} floors={2} />
      <rect className="drawing-board" x={128} y={166} width={76} height={18} />
      <text className="drawing-sign" x={166} y={179.5} fontSize={13}>
        {text.shop}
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

function ScaffoldingDrawing({ text }: { text: Text }) {
  return (
    <svg
      viewBox="0 0 300 244"
      role="img"
      aria-label={text.scaffolding}
      className="drawing"
    >
      <Shophouse x={120} floors={3} />
      <rect className="drawing-board" x={126} y={36} width={80} height={18} />
      <text className="drawing-sign" x={166} y={49.5} fontSize={13}>
        {text.shop}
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

function PoleDrawing({ text }: { text: Text }) {
  return (
    <svg
      viewBox="0 0 300 244"
      role="img"
      aria-label={text.pole}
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
        {text.shop}
      </text>
      <DrawingPerson x={56} y={GROUND} scale={SCALE} />
      <Ground />
    </svg>
  )
}

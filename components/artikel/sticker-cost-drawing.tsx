/**
 * Urutan biaya cutting sticker dari yang paling hemat, digambar: tulisan satu
 * warna di kaca, logo dua warna di mobil, dan rambu tiga warna. Bingkai dan
 * pitanya dari `CostLevels`.
 */
import { CostLevels, type CostLevel } from "@/components/artikel/cost-levels"
import {
  BlueSheet,
  RedSheet,
  SIGN,
  WhiteSheet,
} from "@/components/artikel/safety-sign"
import { localized, type Locale } from "@/lib/i18n"

/** Teks di dalam gambar. Rambunya tetap dua bahasa, seperti di foto. */
const TEXT = localized({
  id: {
    door: "Pintu kaca toko dengan tulisan jam buka satu warna",
    open: "BUKA",
    hours: "08.00–20.00",
    van: "Mobil boks dengan logo biru dan nama toko merah di sampingnya",
    shop: "toko",
    sign: "Rambu No Smoking Area tiga warna: merah, biru, dan putih",
  },
  en: {
    door: "A shop's glass door with one-colour opening hours lettering",
    open: "OPEN",
    hours: "08:00–20:00",
    van: "A box van with a blue logo and the shop name in red on its side",
    shop: "shop",
    sign: "A three-colour No Smoking Area sign: red, blue and white",
  },
  ms: {
    door: "Pintu kaca kedai dengan tulisan waktu operasi satu warna",
    open: "BUKA",
    hours: "08.00–20.00",
    van: "Van kotak dengan logo biru dan nama kedai berwarna merah di sisinya",
    shop: "kedai",
    sign: "Papan tanda No Smoking Area tiga warna: merah, biru dan putih",
  },
  zh: {
    door: "店铺玻璃门上贴着单色的营业时间字样",
    open: "OPEN",
    hours: "08:00–20:00",
    van: "厢式货车，侧面有蓝色标志和红色店名",
    shop: "店铺",
    sign: "三色 No Smoking Area 标识：红、蓝、白",
  },
  ja: {
    door: "単色の営業時間の文字を貼った店舗のガラス扉",
    open: "OPEN",
    hours: "08:00–20:00",
    van: "側面に青いロゴと赤い店名が入ったバン",
    shop: "店舗",
    sign: "赤・青・白の3色のNo Smoking Area標識",
  },
  ko: {
    door: "한 가지 색으로 영업시간 글씨를 붙인 매장 유리문",
    open: "OPEN",
    hours: "08:00–20:00",
    van: "옆면에 파란 로고와 빨간 상호가 있는 탑차",
    shop: "매장",
    sign: "빨강, 파랑, 흰색 3색 No Smoking Area 표지",
  },
})

type Text = (typeof TEXT)["id"]

/**
 * @param locale - Bahasa artikel, untuk tulisan di gambar.
 * @param levels - Tiga tingkat, urut dari yang paling hemat.
 * @param caption - Keterangan di bawah ketiganya.
 */
export function StickerCostDrawing({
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
        <DoorDrawing key="pintu" text={text} />,
        <VanDrawing key="mobil" text={text} />,
        <SignDrawing key="rambu" text={text} />,
      ]}
      caption={caption}
    />
  )
}

function DoorDrawing({ text }: { text: Text }) {
  return (
    <svg
      viewBox="0 0 300 244"
      role="img"
      aria-label={text.door}
      className="drawing"
    >
      <rect className="drawing-wall" x={38} y={18} width={224} height={223} />
      <rect className="drawing-glass" x={78} y={40} width={144} height={201} />
      <path d="M211 132v42" strokeWidth={5} strokeLinecap="round" />
      <g fill="var(--sticker-red)" stroke="none" className="sticker-text">
        <text x={146} y={104} fontSize={36}>
          {text.open}
        </text>
        <text x={146} y={131} fontSize={18}>
          {text.hours}
        </text>
      </g>
      <path className="drawing-ground" d="M6 241h288" />
    </svg>
  )
}

function VanDrawing({ text }: { text: Text }) {
  return (
    <svg
      viewBox="0 0 300 244"
      role="img"
      aria-label={text.van}
      className="drawing"
    >
      <rect className="drawing-wall" x={22} y={86} width={178} height={122} rx={5} />
      <path
        className="drawing-wall"
        d="M200 124h36q8 0 12 7l22 37q4 6 4 13v27h-74z"
      />
      <path className="drawing-glass" d="M212 136h21q4 0 6 4l17 28h-44z" />
      {/* Logonya: rumah kecil dengan pintu. */}
      <path
        d="M70 116l27 23h-7v22H76v-12H64v12H50v-22h-7z"
        fill="var(--sticker-blue)"
        stroke="none"
      />
      <text
        x={147}
        y={153}
        fontSize={38}
        fill="var(--sticker-red)"
        stroke="none"
        className="sticker-text"
      >
        {text.shop}
      </text>
      {[72, 232].map((x) => (
        <g key={x}>
          <circle cx={x} cy={212} r={27} fill="var(--drawing-page)" />
          <circle cx={x} cy={212} r={11} />
        </g>
      ))}
      <path className="drawing-ground" d="M6 241h288" />
    </svg>
  )
}

/** Besar rambu dibanding ukuran aslinya di `safety-sign.tsx`. */
const SIGN_SCALE = 0.72

function SignDrawing({ text }: { text: Text }) {
  return (
    <svg
      viewBox="0 0 300 244"
      role="img"
      aria-label={text.sign}
      className="drawing"
    >
      <g
        transform={`translate(${150 - (SIGN.width * SIGN_SCALE) / 2} 38) scale(${SIGN_SCALE})`}
      >
        <WhiteSheet />
        <BlueSheet />
        <RedSheet id="lubang-huruf-harga" />
      </g>
    </svg>
  )
}

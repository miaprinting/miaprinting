/**
 * Gambar barang cetakan di pemesan cepat, berskala menurut ukuran yang
 * diisi, di sebelah pembanding yang ukurannya sudah dikenal orang: orang
 * setinggi 170 cm untuk barang besar, kartu ATM untuk barang kecil.
 *
 * Digambar dua kali, untuk HP dan layar lebar, dan CSS memilih salah satu.
 * Jadi gambarnya sudah benar sejak HTML dari server, tanpa mengukur layar.
 */
import type { ReactNode } from "react"

import type { OrderShape } from "@/lib/products"

type Frame = {
  width: number
  height: number
  /** Ruang di kiri untuk tulisan tinggi barang, dan sisa di kanan. */
  left: number
  right: number
  /** Jarak antara barang dan pembandingnya. */
  gap: number
  fontSize: number
}

const PHONE: Frame = {
  width: 374,
  height: 270,
  left: 76,
  right: 22,
  gap: 22,
  fontSize: 14,
}
const DESKTOP: Frame = {
  width: 558,
  height: 320,
  left: 86,
  right: 34,
  gap: 34,
  fontSize: 16,
}
const TOP = 24
const BOTTOM = 50

const PAPER = "#f4f6f7"
const LINE = "#ffffff99"
const REFERENCE = "#ffffff73"

/** Barang dengan sisi terpanjang mulai dari ini (cm) dibandingkan dengan orang. */
const PERSON_FROM = 45
/** Lebar & tinggi pembanding dalam cm. */
const PERSON = { width: 46, height: 170 }
const BANK_CARD = { width: 8.56, height: 5.4 }
/** Batas ukuran yang digambar (cm), supaya salah ketik tidak merusak gambar. */
const MIN_CM = 0.5
const MAX_CM = 5000

/** `true` bila barang dibandingkan dengan orang, `false` dengan kartu ATM. */
export function comparesWithPerson(shape: OrderShape, cm: number[]): boolean {
  const height = shape === "box" ? cm[2] : cm[1]
  return Math.max(cm[0], height) >= PERSON_FROM
}

type SizeDrawingProps = {
  shape: OrderShape
  /** Ukuran dalam cm: lebar & tinggi, atau panjang, lebar & tinggi (`box`). */
  cm: number[]
  /** Tulisan di garis ukuran; kosong bila ukurannya belum diisi. */
  widthLabel: string
  heightLabel: string
  personLabel: string
  cardLabel: string
  /** Tulisan di bawah gambar kaos. */
  shirtLabel: string
  /** Penjelasan gambar untuk screen reader. */
  label: string
}

export function SizeDrawing({ label, ...props }: SizeDrawingProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className="h-67.5 border-b border-white/15 bg-white/4 sm:h-80"
    >
      <Drawing frame={PHONE} className="sm:hidden" {...props} />
      <Drawing frame={DESKTOP} className="hidden sm:block" {...props} />
    </div>
  )
}

function Drawing({
  frame,
  className,
  shape,
  cm,
  widthLabel,
  heightLabel,
  personLabel,
  cardLabel,
  shirtLabel,
}: Omit<SizeDrawingProps, "label"> & { frame: Frame; className: string }) {
  const { width, height, left, right, gap, fontSize } = frame
  const baseline = height - BOTTOM

  const svg = (children: ReactNode) => (
    <svg
      aria-hidden
      viewBox={`0 0 ${width} ${height}`}
      fontSize={fontSize}
      fontWeight={500}
      fill="#fff"
      className={`size-full ${className}`}
    >
      {children}
    </svg>
  )

  if (shape === "shirt") {
    const scale = (height - 78) / 100
    return svg(
      <>
        <path
          transform={`translate(${width / 2 - 50 * scale} ${TOP}) scale(${scale})`}
          d="M34 4 8 15 0 40l16 5 4-9v62h60V36l4 9 16-5-8-25L66 4C62 14 38 14 34 4Z"
          fill={PAPER}
        />
        <text x={width / 2} y={height - 16} textAnchor="middle">
          {shirtLabel}
        </text>
      </>
    )
  }

  const size = cm.map((value) => Math.min(Math.max(value, MIN_CM), MAX_CM))
  // Kemasan digambar miring: panjang ke kanan, lebar ke belakang, tinggi ke
  // atas.
  const isBox = shape === "box"
  const itemWidth = size[0]
  const itemHeight = isBox ? size[2] : size[1]
  const depthX = isBox ? size[1] * 0.5 : 0
  const depthY = isBox ? size[1] * 0.35 : 0
  const withPerson = comparesWithPerson(shape, size)
  const reference = withPerson ? PERSON : BANK_CARD

  // Satu skala (px per cm) untuk barang dan pembandingnya.
  const scale = Math.min(
    (width - left - right - gap) / (itemWidth + depthX + reference.width),
    (baseline - TOP) / Math.max(itemHeight + depthY, reference.height)
  )
  const w = itemWidth * scale
  const h = itemHeight * scale
  const dx = depthX * scale
  const dy = depthY * scale
  const refWidth = reference.width * scale
  const refHeight = reference.height * scale

  const x = left + (width - left - right - (w + dx + gap + refWidth)) / 2
  // Neon box dipasang di atas kepala; barang lain berdiri di lantai.
  const lift =
    shape === "lightbox" && withPerson ? Math.max(0, refHeight - h) : 0
  const bottom = baseline - lift
  const y = bottom - h
  const end = x + w
  const lineY = bottom + 13
  const lineX = x - 13
  const refX = end + dx + gap
  const refY = baseline - refHeight

  return svg(
    <>
      {isBox && (
        <>
          <path d={`M${x} ${y}l${dx} ${-dy}h${w}l${-dx} ${dy}Z`} fill="#dfe4e6" />
          <path
            d={`M${end} ${y}l${dx} ${-dy}v${h}l${-dx} ${dy}Z`}
            fill="#a9b2b6"
          />
        </>
      )}
      {shape === "lightbox" && (
        <path d={`M${end} ${y}l8 5v${h}l-8 -5Z`} fill="#8d979c" />
      )}
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={shape === "sticker" ? 5 : 0}
        fill={PAPER}
      />
      {/* Mata ayam di keempat sudut spanduk. */}
      {shape === "banner" &&
        h > 14 &&
        w > 14 &&
        [x + 5, end - 5].map((cx) =>
          [y + 5, bottom - 5].map((cy) => (
            <circle key={`${cx} ${cy}`} cx={cx} cy={cy} r={2} fill="#30363a" />
          ))
        )}
      {/* Garis lipat tiga. */}
      {shape === "brochure" && (
        <path
          d={`M${x + w / 3} ${y}v${h}M${x + (w * 2) / 3} ${y}v${h}`}
          stroke="#9aa4a9"
          strokeDasharray="4 3"
        />
      )}

      <path
        d={`M${x} ${lineY}H${end}M${x} ${lineY - 4}v8M${end} ${lineY - 4}v8M${lineX} ${y}V${bottom}M${lineX - 4} ${y}h8M${lineX - 4} ${bottom}h8`}
        stroke={LINE}
        fill="none"
      />
      <text x={(x + end) / 2} y={lineY + 21} textAnchor="middle">
        {widthLabel}
      </text>
      <text x={lineX - 7} y={(y + bottom) / 2 + 5} textAnchor="end">
        {heightLabel}
      </text>

      {withPerson ? (
        <g
          transform={`translate(${refX} ${refY}) scale(${refHeight / 170})`}
          fill={REFERENCE}
        >
          <circle cx={23} cy={12} r={12} />
          <path d="M11 28h24q11 0 11 12v44q0 5-4.5 5T37 84V48h-2v116q0 6-5.5 6t-5.5-6V98h-2v66q0 6-5.5 6T11 164V48H9v36q0 5-4.5 5T0 84V40q0-12 11-12Z" />
        </g>
      ) : (
        <>
          <rect
            x={refX}
            y={refY}
            width={refWidth}
            height={refHeight}
            rx={0.32 * scale}
            fill={REFERENCE}
          />
          <rect
            x={refX}
            y={refY + 0.75 * scale}
            width={refWidth}
            height={scale}
            fill="#00000073"
          />
        </>
      )}
      <text
        x={Math.min(refX + refWidth / 2, width - 36)}
        y={baseline + 34}
        textAnchor="middle"
        fontWeight={400}
        fill="#ffffffb3"
      >
        {withPerson ? personLabel : cardLabel}
      </text>
    </>
  )
}

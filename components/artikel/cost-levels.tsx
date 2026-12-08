/**
 * Urutan biaya dari yang paling hemat: tiga gambar berdampingan. Angka harga
 * sengaja tidak ada; pita di bawah gambar makin tebal ke kanan menunjukkan
 * mana yang lebih mahal.
 *
 * Gambarnya dari `CostDrawing` (papan nama toko) dan `StickerCostDrawing`
 * (cutting sticker).
 */
import type { ComponentType, CSSProperties } from "react"

import { keepTogether } from "@/lib/typography"
import { cn } from "@/lib/utils"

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

/**
 * @param levels - Tiga tingkat, urut dari yang paling hemat.
 * @param drawings - Gambar untuk setiap tingkat, dengan urutan yang sama.
 * @param caption - Keterangan di bawah ketiganya.
 */
export function CostLevels({
  levels,
  drawings,
  caption,
}: {
  levels: [CostLevel, CostLevel, CostLevel]
  drawings: [ComponentType, ComponentType, ComponentType]
  caption: string
}) {
  return (
    <figure className="wide glass mt-9 overflow-hidden rounded-3xl">
      <div className="grid md:grid-cols-3">
        {levels.map(({ note, title, text }, index) => {
          const Drawing = drawings[index]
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
                  {keepTogether(title)}
                </h3>
                <p className="mt-1.5 text-base leading-normal">{text}</p>
              </div>
            </div>
          )
        })}
      </div>
      <figcaption className="border-t border-(--line) px-4 py-3 text-[0.9375rem] leading-snug text-muted-foreground md:px-6">
        {caption}
      </figcaption>
    </figure>
  )
}

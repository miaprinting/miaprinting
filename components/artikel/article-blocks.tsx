/**
 * Blok penyusun isi artikel (dipakai di `content/artikel/*.tsx`).
 *
 * Isi artikel ditulis dengan komponen-komponen ini, bukan tag HTML biasa,
 * supaya gaya teks, jarak antarbagian, dan foto seragam di semua artikel.
 *
 * Isi artikel tampil di kisi `.article-body` (`sign.css`): teks di kolom
 * tengah, sedangkan blok ber-class `wide` melebar. Alat bantu dan gambar ada
 * di file masing-masing: `TryName`, `CostDrawing`, `PoleSignDrawing`,
 * `LetterHeightTool`, `LetterCount`, `WallFitTool`, `ColorLayers`,
 * `StickerCostDrawing`, `MaskingSteps`, `PaperBagCostDrawing`, `OrderForm`,
 * `Schedule`.
 */
import type { CSSProperties, ReactNode } from "react"
import { CircleCheck } from "@/components/icons"

import {
  AnnotatedPhoto,
  type AnnotatedPhotoProps,
} from "@/components/artikel/annotated-photo"
import { proseClass } from "@/components/artikel/styles"
import { keepTogether } from "@/lib/typography"
import { cn } from "@/lib/utils"

/**
 * Judul bagian artikel. `id` dipakai daftar isi (harus sama dengan `toc`
 * di data artikel) dan bisa dibuka langsung lewat `#id`.
 */
export function H2({ id, children }: { id: string; children: string }) {
  return (
    <h2
      id={id}
      // `scroll-mt`: judul tidak tertutup Navbar dan bar baca saat dibuka
      // lewat `#id`.
      className="mt-18 scroll-mt-24 font-heading text-[1.75rem] leading-tight font-bold tracking-tight text-balance text-foreground sm:mt-22 sm:text-4xl lg:scroll-mt-36"
    >
      {keepTogether(children)}
    </h2>
  )
}

/** Paragraf isi artikel. */
export function P({ children }: { children: ReactNode }) {
  return <p className={cn("mt-5", proseClass)}>{children}</p>
}

/**
 * Catatan pendek yang berguna tetapi bukan alur ceritanya. Di layar lebar
 * tampil di samping paragraf sebelumnya, di layar lain di bawahnya.
 */
export function MarginNote({ children }: { children: ReactNode }) {
  return (
    <aside
      className={cn(
        "margin-note mt-6 border-l-2 border-(--band) pl-4 text-base leading-relaxed min-[72rem]:ml-8 min-[72rem]:text-[0.9375rem]",
        proseClass
      )}
    >
      {children}
    </aside>
  )
}

/** Data foto yang ditulis di artikel; ukuran tampilnya diatur blok di bawah. */
type ArticlePhoto = Omit<
  AnnotatedPhotoProps,
  "sizes" | "preload" | "frameClassName" | "className"
>

/**
 * Satu foto berpenanda, lebih lebar dari kolom teks.
 *
 * @param strip - `true` untuk foto memanjang seperti pita, yang tetap jelas
 *   walau selebar halaman.
 */
export function Photo({
  strip = false,
  ...photo
}: ArticlePhoto & { strip?: boolean }) {
  return (
    <AnnotatedPhoto
      {...photo}
      sizes={
        strip
          ? "(min-width: 1152px) 1104px, 100vw"
          : "(min-width: 960px) 880px, 100vw"
      }
      frameClassName="rounded-2xl"
      className={cn("wide mt-9", !strip && "mx-auto w-full max-w-220")}
    />
  )
}

/**
 * Dua foto berpenanda berdampingan. Lebarnya dibagi menurut rasio masing-
 * masing, jadi tingginya sama tanpa ada yang terpotong. Di HP bertumpuk.
 */
export function PhotoPair({
  photos,
}: {
  photos: [ArticlePhoto, ArticlePhoto]
}) {
  const columns = photos
    .map(({ image }) => `${(image.width / image.height).toFixed(3)}fr`)
    .join(" ")

  return (
    <div
      style={{ "--columns": columns } as CSSProperties}
      className="wide mt-9 grid gap-x-5 gap-y-9 md:grid-cols-(--columns)"
    >
      {photos.map((photo) => (
        <AnnotatedPhoto
          key={photo.alt}
          {...photo}
          sizes="(min-width: 1152px) 620px, (min-width: 768px) 55vw, 100vw"
          frameClassName="rounded-2xl"
        />
      ))}
    </div>
  )
}

/** Daftar periksa dengan ikon centang (mis. hal yang perlu disiapkan). */
export function Checklist({ items }: { items: ReactNode[] }) {
  return (
    <ul className="mt-6 flex list-none flex-col gap-3.5">
      {items.map((item, index) => (
        <li key={index} className="flex gap-3">
          <CircleCheck
            aria-hidden
            className="mt-1.5 size-5 shrink-0 text-[#0e8a43] dark:text-[#25D366]"
          />
          <span className={proseClass}>{item}</span>
        </li>
      ))}
    </ul>
  )
}

/**
 * Tanya jawab. Semua jawabannya langsung terbaca, supaya bisa dipindai tanpa
 * membuka satu per satu.
 */
export function Faq({
  items,
}: {
  items: { question: string; answer: ReactNode }[]
}) {
  return (
    <div className="wide glass mt-8 divide-y divide-(--line) rounded-3xl px-5 sm:px-7">
      {items.map(({ question, answer }) => (
        <div
          key={question}
          className="grid gap-x-10 gap-y-1.5 py-5 md:grid-cols-[minmax(0,19rem)_minmax(0,1fr)] md:py-6"
        >
          <h3 className="leading-snug font-semibold text-foreground md:pt-0.5">
            {question}
          </h3>
          <p className={cn("text-[1.0625rem] leading-relaxed", proseClass)}>
            {answer}
          </p>
        </div>
      ))}
    </div>
  )
}

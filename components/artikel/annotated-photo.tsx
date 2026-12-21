/**
 * Foto hasil kerja dengan penanda: titik di fotonya, garis, dan label kaca
 * yang menyebut bagian itu apa.
 *
 * Di layar kecil labelnya turun menjadi daftar bernomor di bawah foto, dan
 * titiknya menampilkan nomor yang sama.
 */
import type { CSSProperties } from "react"
import Image, { type StaticImageData } from "next/image"

import { AiBadge } from "@/components/ai-badge"
import { PhotoZoom } from "@/components/artikel/photo-zoom"
import { cn } from "@/lib/utils"

/** Satu penanda. Semua angka dalam persen lebar dan tinggi foto. */
export type PhotoPoint = {
  /** Yang ditunjuk. */
  x: number
  y: number
  /** Titik tengah labelnya. */
  labelX: number
  labelY: number
  /** Lebar label paling besar (rem), bila 14rem menutupi sesuatu di foto. */
  labelWidth?: number
  text: string
}

export type AnnotatedPhotoProps = {
  /** Foto yang tampil, biasanya potongan yang menonjolkan pekerjaannya. */
  image: StaticImageData
  alt: string
  points: PhotoPoint[]
  /**
   * Foto penuh untuk tombol perbesar. Kosongkan bila `image` sendiri sudah
   * perbesaran dari foto lain di halaman yang sama.
   */
  full?: StaticImageData
  caption?: string
  /** Lebar tampil foto untuk memilih ukuran file, lihat `sizes` di next/image. */
  sizes: string
  /** `true` untuk foto di layar pertama: dimuat lebih dulu. */
  preload?: boolean
  /** Class tambahan untuk bingkai fotonya, mis. sudut membulat. */
  frameClassName?: string
  /** Posisi tombol perbesar, bila pojok kanan atas menutupi sesuatu. */
  zoomClassName?: string
  /** Class tambahan untuk fotonya, mis. potongan lain di layar kecil. */
  imageClassName?: string
  /** Class tambahan untuk daftar bernomor di layar kecil. */
  listClassName?: string
  /**
   * `true` bila di layar kecil cukup foto dan keterangannya: titik dan daftar
   * bernomornya disembunyikan.
   */
  plainOnPhone?: boolean
  /**
   * `true` bila gambarnya ilustrasi buatan AI, bukan foto hasil kerja. Di
   * pojok kiri atasnya tampil label "Ilustrasi AI"; sebutkan juga di `alt`
   * dan `caption`.
   */
  ai?: boolean
  className?: string
}

export function AnnotatedPhoto({
  image,
  alt,
  points,
  full,
  caption,
  sizes,
  preload = false,
  frameClassName,
  zoomClassName,
  imageClassName,
  listClassName,
  plainOnPhone = false,
  ai = false,
  className,
}: AnnotatedPhotoProps) {
  return (
    <figure className={className}>
      <div className="relative">
        <div className={cn("relative overflow-hidden", frameClassName)}>
          <Image
            src={image}
            alt={alt}
            placeholder="blur"
            preload={preload}
            sizes={sizes}
            className={cn("h-auto w-full", imageClassName)}
          />

          {/* Garis dari label ke titiknya: putih dengan tepi gelap, supaya
              terlihat di bagian foto yang terang maupun gelap. */}
          <svg
            aria-hidden
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 hidden size-full md:block"
          >
            {points.map(({ x, y, labelX, labelY, text }) => (
              <g key={text}>
                <path
                  d={`M${labelX} ${labelY}L${x} ${y}`}
                  vectorEffect="non-scaling-stroke"
                  className="stroke-black/55 [stroke-width:4]"
                />
                <path
                  d={`M${labelX} ${labelY}L${x} ${y}`}
                  vectorEffect="non-scaling-stroke"
                  className="stroke-white [stroke-width:1.5]"
                />
              </g>
            ))}
          </svg>

          {points.map(({ x, y, text }, index) => (
            <span
              key={text}
              aria-hidden
              style={{ left: `${x}%`, top: `${y}%` }}
              className={cn(
                "absolute flex size-5.5 -translate-1/2 items-center justify-center rounded-full border-2 border-white bg-neutral-950 text-[0.6875rem] font-bold text-white shadow-[0_2px_8px_rgb(0_0_0/0.5)] md:size-3.5 md:bg-cyan-300 md:text-[0px] md:shadow-[0_0_0_2px_rgb(0_0_0/0.4),0_0_14px_rgb(103_232_249/0.95)]",
                plainOnPhone && "max-md:hidden"
              )}
            >
              {index + 1}
            </span>
          ))}

          {ai && <AiBadge />}

          {full && (
            <PhotoZoom
              image={full}
              alt={alt}
              caption={caption}
              className={zoomClassName}
            />
          )}
        </div>

        <ol
          className={cn(
            "mt-3 flex list-none flex-col gap-1.5 md:mt-0 md:block",
            plainOnPhone && "max-md:hidden",
            listClassName
          )}
        >
          {points.map(({ labelX, labelY, labelWidth = 14, text }, index) => (
            <li
              key={text}
              style={
                {
                  left: `${labelX}%`,
                  top: `${labelY}%`,
                  "--label-width": `${labelWidth}rem`,
                } as CSSProperties
              }
              className="flex items-baseline gap-2.5 text-[0.9375rem] leading-snug md:absolute md:block md:w-max md:max-w-(--label-width) md:-translate-1/2 md:text-balance md:rounded-xl md:border md:border-white/25 md:bg-neutral-950/60 md:px-3 md:py-1.5 md:text-[0.8125rem] md:font-medium md:text-white md:backdrop-blur-md lg:text-sm"
            >
              <span
                aria-hidden
                className="flex size-5.5 shrink-0 translate-y-0.5 items-center justify-center rounded-full bg-foreground text-xs font-bold text-background md:hidden"
              >
                {index + 1}
              </span>
              {text}
            </li>
          ))}
        </ol>
      </div>

      {caption && (
        <figcaption className="mt-3 text-[0.9375rem] leading-snug text-pretty text-muted-foreground">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}

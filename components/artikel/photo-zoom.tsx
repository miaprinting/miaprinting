"use client"

/**
 * Tombol perbesar di pojok foto artikel. Fotonya dibuka penuh di dialog;
 * ketuk sekali untuk mendekat ke titik itu, sekali lagi untuk menjauh.
 *
 * Memakai `<dialog>` bawaan browser: fokus terkunci di dalamnya dan tombol
 * Esc menutupnya. Foto penuhnya baru dimuat saat dialog dibuka.
 */
import { useRef, useState, type MouseEvent } from "react"
import Image, { type StaticImageData } from "next/image"
import { X, ZoomIn } from "@/components/icons"

import { useLocale } from "@/components/locale-provider"
import { localized } from "@/lib/i18n"
import { cn } from "@/lib/utils"

const TEXT = localized({
  id: {
    open: (alt: string) => `Perbesar foto: ${alt}`,
    dialog: "Foto diperbesar",
    close: "Tutup foto",
  },
  en: {
    open: (alt: string) => `Enlarge photo: ${alt}`,
    dialog: "Enlarged photo",
    close: "Close photo",
  },
  ms: {
    open: (alt: string) => `Besarkan foto: ${alt}`,
    dialog: "Foto dibesarkan",
    close: "Tutup foto",
  },
  zh: {
    open: (alt: string) => `放大照片：${alt}`,
    dialog: "放大的照片",
    close: "关闭照片",
  },
  ja: {
    open: (alt: string) => `写真を拡大：${alt}`,
    dialog: "拡大写真",
    close: "写真を閉じる",
  },
  ko: {
    open: (alt: string) => `사진 확대: ${alt}`,
    dialog: "확대한 사진",
    close: "사진 닫기",
  },
})

/** Perbesaran saat foto diketuk, dibanding ukuran pas layar. */
const CLOSE_UP = 2.4

/**
 * @param image - Foto penuh (bukan potongannya).
 * @param caption - Keterangan di bawah foto; bila kosong dipakai `alt`.
 * @param className - Posisi tombol di atas foto.
 */
export function PhotoZoom({
  image,
  alt,
  caption,
  className,
}: {
  image: StaticImageData
  alt: string
  caption?: string
  className?: string
}) {
  const text = TEXT[useLocale()]
  const dialogRef = useRef<HTMLDialogElement>(null)
  const areaRef = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  /** Lebar foto saat didekatkan (px), atau `null` bila pas layar. */
  const [closeUpWidth, setCloseUpWidth] = useState<number | null>(null)

  function show() {
    setOpen(true)
    setCloseUpWidth(null)
    dialogRef.current?.showModal()
  }

  function handlePhotoClick(event: MouseEvent<HTMLImageElement>) {
    const area = areaRef.current
    if (!area) return
    if (closeUpWidth !== null) {
      setCloseUpWidth(null)
      return
    }
    const box = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - box.left) / box.width
    const y = (event.clientY - box.top) / box.height
    const width = Math.max(box.width * CLOSE_UP, 900)
    setCloseUpWidth(width)
    // Setelah foto membesar, gulir supaya titik yang diketuk ada di tengah.
    requestAnimationFrame(() => {
      area.scrollTo(
        width * x - area.clientWidth / 2,
        (width * image.height * y) / image.width - area.clientHeight / 2
      )
    })
  }

  return (
    <>
      <button
        type="button"
        onClick={show}
        aria-label={text.open(alt)}
        className={cn(
          "absolute top-3 right-3 z-1 flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-neutral-950/60 text-white backdrop-blur-md transition-colors outline-none hover:bg-neutral-950/80 focus-visible:ring-3 focus-visible:ring-cyan-300/70",
          className
        )}
      >
        <ZoomIn aria-hidden className="size-5" />
      </button>

      <dialog
        ref={dialogRef}
        aria-label={text.dialog}
        onClose={() => setOpen(false)}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-neutral-950 text-white backdrop:bg-black/80 open:grid open:grid-rows-[minmax(0,1fr)_auto]"
      >
        {open && (
          <>
            <div
              ref={areaRef}
              className={cn(
                "grid overflow-auto overscroll-contain",
                // Tinggi barisnya dipatok supaya foto tegak ikut muat di
                // layar; saat didekatkan, fotonya boleh lebih besar.
                closeUpWidth === null && "grid-rows-[minmax(0,1fr)]"
              )}
              // Ketuk di luar foto menutup dialog.
              onClick={(event) => {
                if (event.target === event.currentTarget) {
                  dialogRef.current?.close()
                }
              }}
            >
              {/* Keyboard tidak perlu mendekatkan foto: zoom browser tetap
                  bisa dipakai, dan teks alternatifnya sudah lengkap. */}
              <Image
                src={image}
                alt={alt}
                sizes={closeUpWidth === null ? "100vw" : `${closeUpWidth}px`}
                onClick={handlePhotoClick}
                style={
                  closeUpWidth === null ? undefined : { width: closeUpWidth }
                }
                className={cn(
                  "m-auto h-auto",
                  closeUpWidth === null
                    ? "max-h-full w-auto max-w-full cursor-zoom-in object-contain"
                    : "max-w-none cursor-zoom-out"
                )}
              />
            </div>
            <p className="px-5 pt-3.5 pb-[calc(1rem+env(safe-area-inset-bottom))] text-center text-[0.9375rem] text-pretty text-white/85">
              {caption ?? alt}
            </p>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label={text.close}
              className="absolute top-4 right-4 flex size-12 cursor-pointer items-center justify-center rounded-full bg-white text-neutral-950 outline-none focus-visible:ring-4 focus-visible:ring-cyan-300"
            >
              <X aria-hidden className="size-5.5" />
            </button>
          </>
        )}
      </dialog>
    </>
  )
}

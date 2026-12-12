"use client"

/**
 * Daftar isi yang ikut menemani pembaca, bersama tombol tanya harga.
 *
 *   - Mulai `lg`: pil kaca di bawah Navbar. Setiap bagian artikel satu
 *     lampu, menyala sampai bagian yang sudah dibaca. Pilnya baru tampil
 *     setelah kepala artikel lewat.
 *   - Di bawahnya: bar kaca di dasar layar, dengan tombol "Isi" yang membuka
 *     daftar isi. Bar ini menggantikan tombol WhatsApp bulat (lihat
 *     `WhatsAppButton`), yang di HP menutupi teks.
 *
 * Selama pembaca menggulir ke bawah, atribut `data-reading="down"` di
 * `<html>` menyembunyikan Navbar dan menaikkan pilnya ke tempat Navbar.
 * Menggulir ke atas memunculkannya lagi.
 */
import { useEffect, useRef, useState } from "react"
import { List, X } from "@/components/icons"

import { useLocale } from "@/components/locale-provider"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import type { TocItem } from "@/lib/articles"
import { localized } from "@/lib/i18n"
import { cn } from "@/lib/utils"

const TEXT = localized({
  id: {
    toc: "Daftar isi",
    ask: "Tanya harga",
    contents: "Isi",
    inArticle: "Di artikel ini",
    close: "Tutup daftar isi",
  },
  en: {
    toc: "Contents",
    ask: "Ask for a price",
    contents: "Contents",
    inArticle: "In this article",
    close: "Close contents",
  },
  ms: {
    toc: "Kandungan",
    ask: "Tanya harga",
    contents: "Kandungan",
    inArticle: "Dalam artikel ini",
    close: "Tutup kandungan",
  },
  zh: {
    toc: "目录",
    ask: "询价",
    contents: "目录",
    inArticle: "本文内容",
    close: "关闭目录",
  },
  ja: {
    toc: "目次",
    ask: "見積もりを依頼",
    contents: "目次",
    inArticle: "この記事の内容",
    close: "目次を閉じる",
  },
  ko: {
    toc: "목차",
    ask: "가격 문의",
    contents: "목차",
    inArticle: "이 아티클의 내용",
    close: "목차 닫기",
  },
})

/** Gulir sekecil ini (px) belum dianggap berganti arah. */
const DIRECTION_THRESHOLD = 8

/**
 * Bagian yang sedang dibaca: judul terakhir yang sudah melewati sepertiga
 * atas layar.
 */
function useReadingPosition(items: TocItem[], endId: string) {
  const [position, setPosition] = useState({ index: -1, finished: false })

  useEffect(() => {
    const root = document.documentElement
    let frame = 0
    let lastY = window.scrollY

    function update() {
      frame = 0
      const line = window.innerHeight * 0.32
      const topOf = (id: string) =>
        document.getElementById(id)?.getBoundingClientRect().top ?? Infinity
      const index = items.findLastIndex(({ id }) => topOf(id) <= line)
      const finished = topOf(endId) <= 160

      setPosition((current) =>
        current.index === index && current.finished === finished
          ? current
          : { index, finished }
      )

      const y = window.scrollY
      if (Math.abs(y - lastY) >= DIRECTION_THRESHOLD) {
        const down = y > lastY && index >= 0 && !finished
        root.dataset.reading = down ? "down" : "up"
        lastY = y
      }
    }
    function schedule() {
      frame ||= requestAnimationFrame(update)
    }

    schedule()
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
      delete root.dataset.reading
    }
  }, [items, endId])

  return position
}

/**
 * @param items - Bagian artikel, urut dari atas.
 * @param endId - `id` elemen di akhir isi artikel; setelah itu pilnya hilang.
 * @param chatHref - Link WhatsApp dengan pesan artikel ini.
 */
export function ReadingBar({
  items,
  endId,
  chatHref,
}: {
  items: TocItem[]
  endId: string
  chatHref: string
}) {
  const text = TEXT[useLocale()]
  const { index, finished } = useReadingPosition(items, endId)
  const sheetRef = useRef<HTMLDialogElement>(null)
  const visible = index >= 0 && !finished

  return (
    <>
      <nav
        aria-label={text.toc}
        className={cn(
          "fixed top-20 left-1/2 z-30 hidden h-12.5 -translate-x-1/2 items-center gap-3 rounded-full border border-white/10 bg-neutral-950/75 pr-1.5 pl-3 text-white shadow-lg shadow-black/20 backdrop-blur-md transition-[translate,opacity,visibility] duration-300 motion-reduce:transition-none lg:flex in-data-[reading=down]:-translate-y-16",
          !visible && "invisible opacity-0"
        )}
      >
        <ol className="flex list-none">
          {items.map(({ id, title }, i) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-label={title}
                aria-current={i === index ? "location" : undefined}
                className="group relative grid h-12 w-7 place-items-center rounded-full outline-none focus-visible:ring-3 focus-visible:ring-cyan-300/60"
              >
                <span
                  className={cn(
                    "h-2.5 rounded-full transition-[width,background-color,box-shadow] duration-200 motion-reduce:transition-none",
                    i === index ? "w-5.5" : "w-2.5",
                    i <= index
                      ? "bg-[rgb(var(--glow))] shadow-[0_0_10px_2px_rgb(var(--glow)/0.55)]"
                      : "bg-white/25 group-hover:bg-white/50"
                  )}
                />
                <span
                  aria-hidden
                  className="pointer-events-none absolute top-full left-1/2 w-max max-w-60 -translate-x-1/2 rounded-xl border border-white/10 bg-neutral-950/90 px-3 py-1.5 text-center text-sm leading-snug opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  {title}
                </span>
              </a>
            </li>
          ))}
        </ol>
        <span aria-hidden className="max-w-80 truncate text-sm font-medium">
          {items[index]?.title}
        </span>
        <a
          href={chatHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-9.5 shrink-0 items-center gap-2 rounded-full bg-[#25D366] px-4 text-sm font-semibold text-[#03200d] transition-colors outline-none hover:bg-[#45e285] focus-visible:ring-3 focus-visible:ring-white/70"
        >
          <WhatsAppIcon className="size-4.5" />
          {text.ask}
        </a>
      </nav>

      <div
        className="fixed inset-x-0 bottom-0 z-30 flex gap-2 border-t border-white/10 bg-neutral-950/75 px-4 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] text-white backdrop-blur-md lg:hidden"
      >
        <button
          type="button"
          onClick={() => sheetRef.current?.showModal()}
          className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/10 px-5 font-medium outline-none focus-visible:ring-3 focus-visible:ring-cyan-300/60"
        >
          <List aria-hidden className="size-5" />
          {text.contents}
        </button>
        <a
          href={chatHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 flex-1 items-center justify-center gap-2.5 rounded-full bg-[#25D366] font-semibold text-[#03200d] outline-none focus-visible:ring-3 focus-visible:ring-white/70"
        >
          <WhatsAppIcon className="size-5" />
          {text.ask}
        </a>
      </div>

      <dialog
        ref={sheetRef}
        aria-label={text.toc}
        // Ketuk di luar lembarnya menutup dialog.
        onClick={(event) => {
          if (event.target === event.currentTarget) sheetRef.current?.close()
        }}
        className="m-0 mt-auto w-full max-w-none rounded-t-3xl border border-b-0 border-white/15 bg-neutral-950/85 text-white backdrop-blur-xl backdrop:bg-black/60 lg:hidden"
      >
        <div className="px-5 pt-5 pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
          <div className="flex items-center justify-between">
            <p className="font-heading text-lg font-bold">{text.inArticle}</p>
            <button
              type="button"
              onClick={() => sheetRef.current?.close()}
              aria-label={text.close}
              className="-mr-2 flex size-11 cursor-pointer items-center justify-center rounded-full outline-none focus-visible:ring-3 focus-visible:ring-cyan-300/60"
            >
              <X aria-hidden className="size-5" />
            </button>
          </div>
          <ol className="mt-2 list-none divide-y divide-white/10">
            {items.map(({ id, title }, i) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => sheetRef.current?.close()}
                  aria-current={i === index ? "location" : undefined}
                  className="flex min-h-13 items-center gap-3.5 py-2 leading-snug outline-none focus-visible:underline"
                >
                  <span
                    aria-hidden
                    className={cn(
                      "size-2.5 shrink-0 rounded-full",
                      i <= index
                        ? "bg-[rgb(var(--glow))] shadow-[0_0_10px_2px_rgb(var(--glow)/0.55)]"
                        : "bg-white/25"
                    )}
                  />
                  {title}
                </a>
              </li>
            ))}
          </ol>
        </div>
      </dialog>
    </>
  )
}

"use client"

/**
 * Sakelar lampu papan nama: mengganti mode malam (huruf menyala, latar
 * gelap) dengan mode siang.
 *
 * Teks dan posisi sakelarnya mengikuti class `dark` lewat CSS, bukan lewat
 * state, supaya sudah benar sejak halaman pertama kali digambar.
 */
import { useLocale } from "@/components/locale-provider"
import { toggleArticleMode } from "@/hooks/use-article-mode"
import { localized } from "@/lib/i18n"
import { cn } from "@/lib/utils"

const TEXT = localized({
  id: { on: "Nyalakan lampunya", off: "Matikan lampunya" },
  en: { on: "Turn the lights on", off: "Turn the lights off" },
  ms: { on: "Hidupkan lampu", off: "Matikan lampu" },
  zh: { on: "开灯", off: "关灯" },
  ja: { on: "明かりをつける", off: "明かりを消す" },
  ko: { on: "불 켜기", off: "불 끄기" },
})

/** Lama animasi berkedip di `sign.css`, ditambah sedikit jeda. */
const FLICKER_MS = 900

function handleClick() {
  if (toggleArticleMode() !== "malam") return
  const page = document.querySelector<HTMLElement>("main.article-page")
  if (!page) return
  page.dataset.justLit = ""
  window.setTimeout(() => delete page.dataset.justLit, FLICKER_MS)
}

/**
 * @param className - Class tambahan untuk tombol.
 */
export function LampSwitch({ className }: { className?: string }) {
  const text = TEXT[useLocale()]

  return (
    <button
      type="button"
      onClick={handleClick}
      className={cn(
        "group inline-flex cursor-pointer items-center gap-3 rounded-2xl text-sm leading-tight font-medium outline-none focus-visible:ring-3 focus-visible:ring-cyan-500/60 dark:focus-visible:ring-cyan-300/60",
        className
      )}
    >
      <span className="dark:hidden">{text.on}</span>
      <span className="hidden dark:inline">{text.off}</span>
      <span
        aria-hidden
        className="lamp-switch-plate group-hover:bg-white/60 dark:group-hover:bg-white/20"
      >
        <span className="lamp-switch-rocker" />
      </span>
    </button>
  )
}

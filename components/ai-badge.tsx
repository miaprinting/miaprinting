"use client"

/**
 * Label "Ilustrasi AI" di pojok gambar yang dibuat dengan AI, supaya tidak
 * dikira foto hasil kerja Mia Printing. Dipasang di dalam bingkai gambar yang
 * `relative`, di pojok kiri atas (pojok kanan atas biasanya dipakai tombol).
 */
import { useLocale } from "@/components/locale-provider"
import { localized } from "@/lib/i18n"
import { cn } from "@/lib/utils"

const TEXT = localized({
  id: "Ilustrasi AI",
  en: "AI illustration",
  ms: "Ilustrasi AI",
  zh: "AI 生成图片",
  ja: "AI生成画像",
  ko: "AI 생성 이미지",
})

export function AiBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "pointer-events-none absolute top-3 left-3 z-1 inline-flex h-7 items-center rounded-full border border-white/25 bg-neutral-950/60 px-3 text-[0.8125rem] font-semibold text-white backdrop-blur-md",
        className
      )}
    >
      {TEXT[useLocale()]}
    </span>
  )
}

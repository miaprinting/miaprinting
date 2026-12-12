/**
 * Halaman Tentang untuk setiap bahasa (`/tentang`, `/en/about`, `/ms/tentang`,
 * ...).
 *
 * TODO: masih halaman sementara ("segera hadir"). Ganti isinya dengan profil
 * Mia Printing setelah datanya lengkap, lalu hapus alamatnya dari
 * `NOINDEX_PATHS` di `lib/site.ts`. Selama itu halaman ini diberi `noindex`
 * agar halaman tipis tidak diindeks.
 */
import type { Metadata } from "next"

import { ComingSoon } from "@/components/coming-soon"
import { localized, type Locale } from "@/lib/i18n"
import { PAGES } from "@/lib/navigation"
import { pageMetadata } from "@/lib/site"

const TEXT = localized({
  id: {
    title: "Tentang Kami",
    description:
      "Mengenal Mia Printing, percetakan digital printing, offset, sablon, dan reklame di Pasar Kemis, Tangerang.",
    eyebrow: "Tentang",
    heading: "Tentang Mia Printing",
  },
  en: {
    title: "About Us",
    description:
      "About Mia Printing, a digital printing, offset, screen printing and signage shop in Pasar Kemis, Tangerang.",
    eyebrow: "About",
    heading: "About Mia Printing",
  },
  ms: {
    title: "Tentang Kami",
    description:
      "Mengenali Mia Printing, kedai cetakan digital, offset, cetakan skrin dan papan tanda di Pasar Kemis, Tangerang, Indonesia.",
    eyebrow: "Tentang Kami",
    heading: "Tentang Mia Printing",
  },
  zh: {
    title: "关于我们",
    description:
      "了解 Mia Printing：位于印尼丹格朗 Pasar Kemis 的数码印刷、胶印、丝网印刷和招牌店。",
    eyebrow: "关于我们",
    heading: "关于 Mia Printing",
  },
  ja: {
    title: "会社概要",
    description:
      "インドネシア・タンゲランのPasar Kemisにある、デジタル印刷・オフセット印刷・シルクスクリーン印刷・看板の店、Mia Printingのご紹介です。",
    eyebrow: "会社概要",
    heading: "Mia Printingについて",
  },
  ko: {
    title: "소개",
    description:
      "인도네시아 탕에랑 Pasar Kemis의 디지털 인쇄, 오프셋 인쇄, 실크스크린 인쇄, 간판 업체 Mia Printing을 소개합니다.",
    eyebrow: "소개",
    heading: "Mia Printing 소개",
  },
})

export function aboutMetadata(locale: Locale): Metadata {
  const text = TEXT[locale]
  return pageMetadata({
    locale,
    title: text.title,
    description: text.description,
    paths: PAGES.about,
  })
}

export function AboutPage({ locale }: { locale: Locale }) {
  const text = TEXT[locale]
  return <ComingSoon locale={locale} eyebrow={text.eyebrow} title={text.heading} />
}

/**
 * Kepala artikel: muka toko.
 *
 * Judulnya huruf timbul di dinding, dengan sakelar lampu di sampingnya. Di
 * bawahnya etalase kaca berisi tiga jawaban yang paling sering ditanyakan,
 * foto berpenanda, data proyek, dan tombol tanya harga. Semuanya disusun
 * supaya muat di layar pertama laptop; di HP jawabannya tampil lebih dulu,
 * lalu fotonya.
 */
import type { CSSProperties } from "react"
import Link from "next/link"
import { ChevronRight } from "@/components/icons"

import { AnnotatedPhoto } from "@/components/artikel/annotated-photo"
import { LampSwitch } from "@/components/artikel/lamp-switch"
import { WallSeams } from "@/components/artikel/wall-seams"
import { whatsappButtonClass } from "@/components/kontak/button-styles"
import { OpenStatus } from "@/components/kontak/open-status"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { formatArticleDate, splitTitle, type Article } from "@/lib/articles"
import { whatsappHref } from "@/lib/contact"
import { localized, type Locale } from "@/lib/i18n"
import { PAGES } from "@/lib/navigation"
import { orderTemplate } from "@/lib/order"
import { cn } from "@/lib/utils"

const TEXT = localized({
  id: {
    subject: "Di foto",
    material: "Bahan",
    updated: "Diperbarui",
    ask: "Tanya harga",
    home: "Beranda",
    articles: "Artikel",
  },
  en: {
    subject: "In the photo",
    material: "Material",
    updated: "Updated",
    ask: "Ask for a price",
    home: "Home",
    articles: "Articles",
  },
  ms: {
    subject: "Dalam foto",
    material: "Bahan",
    updated: "Dikemas kini",
    ask: "Tanya harga",
    home: "Utama",
    articles: "Artikel",
  },
  zh: {
    subject: "照片中",
    material: "材料",
    updated: "更新于",
    ask: "询价",
    home: "首页",
    articles: "文章",
  },
  ja: {
    subject: "写真",
    material: "素材",
    updated: "更新",
    ask: "見積もりを依頼",
    home: "ホーム",
    articles: "記事",
  },
  ko: {
    subject: "사진 속",
    material: "재료",
    updated: "업데이트",
    ask: "가격 문의",
    home: "홈",
    articles: "아티클",
  },
})

export function ArticleHeader({ article }: { article: Article }) {
  const { answers, hero, service, locale } = article
  const text = TEXT[locale]
  const [main, sub] = splitTitle(article.title)
  const updated = article.updatedAt ?? article.publishedAt

  const facts = [
    { label: text.subject, value: hero.subject },
    { label: text.material, value: service.material },
    service.extra,
    {
      label: text.updated,
      value: (
        <time dateTime={updated}>{formatArticleDate(updated, locale)}</time>
      ),
    },
  ]

  return (
    <header className="relative">
      <div className="wall">
        <WallSeams />
        {/* `pt-22`+ memberi ruang untuk Navbar yang mengambang (fixed). */}
        <div className="mx-auto w-full max-w-6xl px-4 pt-22 sm:px-6 lg:pt-24">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6">
            <Breadcrumbs locale={locale} className="lg:col-span-2" />
            <LampSwitch className="max-lg:max-w-38 max-lg:text-right lg:col-start-2 lg:row-start-2 lg:self-end" />
            <h1 className="sign mt-4 text-[clamp(2.25rem,min(6vw,8.2svh),4.25rem)] leading-[1.06] max-lg:col-span-2 lg:col-start-1 lg:row-start-2 lg:mt-3">
              <span className="block text-balance">{main}</span>
              {sub && (
                <>
                  {" "}
                  <span className="sign-sub max-sm:text-[0.62em]">{sub}</span>
                </>
              )}
            </h1>
          </div>

          <div
            style={
              {
                "--ratio": hero.image.width / hero.image.height,
              } as CSSProperties
            }
            // `--photo`: tinggi foto mengikuti tinggi layar, supaya jawaban
            // dan tombolnya tetap di layar pertama. Kolom jawabannya selalu
            // lebih pendek dari foto, jadi fotonya tidak pernah terpotong.
            className="storefront mt-7 grid rounded-t-3xl border-b-0 [--photo:clamp(18.5rem,42svh,23rem)] sm:mt-9 lg:mt-7 lg:grid-cols-[min(var(--photo)*var(--ratio),100%-23.5rem)_minmax(0,1fr)] xl:grid-cols-[min(var(--photo)*var(--ratio),100%-20rem)_minmax(0,1fr)]"
          >
            <dl className="pane grid sm:grid-cols-3 lg:col-start-2 lg:row-start-1 lg:grid-cols-1 lg:border-l">
              {answers.map(({ question, answer, detail }, index) => (
                <div
                  key={question}
                  className={cn(
                    "grid grid-cols-[6.25rem_minmax(0,1fr)] items-baseline gap-x-3 border-inherit px-4 py-3 sm:block sm:px-5 sm:py-4 lg:flex lg:flex-col lg:justify-center lg:py-2.5 xl:py-3",
                    index > 0 &&
                      "border-t sm:border-t-0 sm:border-l lg:border-t lg:border-l-0"
                  )}
                >
                  <dt className="pane-muted text-[0.9375rem] leading-snug lg:text-sm xl:text-[0.9375rem]">
                    {question}
                  </dt>
                  <dd>
                    <span className="block font-heading text-lg leading-snug font-bold tracking-tight sm:mt-0.5 sm:text-xl lg:text-[1.375rem]">
                      {answer}
                    </span>
                    <span className="pane-muted block text-[0.9375rem] leading-snug sm:mt-0.5 lg:text-sm xl:text-[0.9375rem]">
                      {detail}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>

            <AnnotatedPhoto
              image={hero.image}
              full={hero.full}
              alt={hero.alt}
              points={hero.points}
              ai={hero.ai}
              preload
              sizes="(min-width: 1152px) 760px, 100vw"
              listClassName="px-4 pb-1"
              // Mulai `lg` fotonya mengisi tinggi kolom jawaban di sampingnya.
              frameClassName="lg:h-full"
              imageClassName="lg:h-full lg:object-cover"
              className="lg:col-start-1 lg:row-start-1 lg:*:first:h-full"
            />

            <dl className="pane grid grid-cols-2 border-t max-sm:mt-3 sm:grid-cols-[1.1fr_1.45fr_0.9fr_1.1fr] lg:col-start-1 lg:row-start-2">
              {facts.map(({ label, value }, index) => (
                <div
                  key={label}
                  className={cn(
                    "border-inherit px-4 py-3 xl:px-5",
                    index % 2 === 1 && "border-l",
                    index > 1 && "border-t sm:border-t-0",
                    index === 2 && "sm:border-l"
                  )}
                >
                  <dt className="pane-muted text-sm">{label}</dt>
                  <dd className="text-[0.9375rem] leading-snug font-medium">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Di bawah `lg` tombolnya ada di bar bawah layar. */}
            <div className="pane hidden items-center gap-3 border-t px-5 py-3 lg:col-start-2 lg:row-start-2 lg:flex lg:border-l">
              <a
                href={whatsappHref(orderTemplate(article.order, locale))}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(whatsappButtonClass, "px-5")}
              >
                <WhatsAppIcon className="size-5" />
                {text.ask}
              </a>
              <OpenStatus
                compact
                className="border-foreground/15 bg-foreground/5"
              />
            </div>
          </div>
        </div>
        <div aria-hidden className="pavement" />
      </div>
      <div aria-hidden className="spill" />
    </header>
  )
}

/** Jalur Beranda › Artikel. Judul artikelnya sudah tampil tepat di bawahnya. */
function Breadcrumbs({
  locale,
  className,
}: {
  locale: Locale
  className?: string
}) {
  const text = TEXT[locale]
  const linkClass =
    "rounded-sm underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-cyan-600/45 dark:focus-visible:ring-cyan-300/45"

  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex items-center gap-1 text-[0.9375rem]">
        <li>
          <Link href={PAGES.home[locale]} className={linkClass}>
            {text.home}
          </Link>
        </li>
        <li aria-hidden>
          <ChevronRight className="size-4 opacity-70" />
        </li>
        <li>
          <Link href={PAGES.articles[locale]} className={linkClass}>
            {text.articles}
          </Link>
        </li>
      </ol>
    </nav>
  )
}

/**
 * Artikel sebagai deretan toko.
 *
 * `ArticleStreet` dipakai di halaman daftar: setiap artikel satu toko dengan
 * papan (fotonya), kanopi, dan etalase kaca berisi judul dan faktanya.
 * `MoreArticles` dipakai di akhir halaman artikel.
 */
import type { ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "@/components/icons"

import { AiBadge } from "@/components/ai-badge"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { articlePath, type Article } from "@/lib/articles"
import { localized, type Locale } from "@/lib/i18n"
import { keepTogether } from "@/lib/typography"
import { cn } from "@/lib/utils"

const TEXT = localized({
  id: {
    duration: "Lama",
    material: "Bahan",
    read: "Baca",
    emptyShop: "Ruko kosong",
    emptyTitle: "Ada yang mau ditanyakan soal cetak?",
    emptyText: "Kirim pertanyaannya lewat WhatsApp.",
    emptyLink: "Tanya lewat WhatsApp",
    moreArticles: "Artikel lainnya",
    anotherArticle: "Artikel lain",
    examples: "Contoh",
    readArticle: "Baca artikelnya",
  },
  en: {
    duration: "Time",
    material: "Material",
    read: "Read",
    emptyShop: "Empty shophouse",
    emptyTitle: "Got a question about printing?",
    emptyText: "Send it to us on WhatsApp.",
    emptyLink: "Ask on WhatsApp",
    moreArticles: "More articles",
    anotherArticle: "Another article",
    examples: "Example",
    readArticle: "Read the article",
  },
  ms: {
    duration: "Tempoh",
    material: "Bahan",
    read: "Baca",
    emptyShop: "Lot kedai kosong",
    emptyTitle: "Ada soalan tentang cetakan?",
    emptyText: "Hantar soalan anda melalui WhatsApp.",
    emptyLink: "Tanya melalui WhatsApp",
    moreArticles: "Lebih banyak artikel",
    anotherArticle: "Artikel lain",
    examples: "Contoh",
    readArticle: "Baca artikel",
  },
  zh: {
    duration: "工期",
    material: "材料",
    read: "阅读",
    emptyShop: "空置店铺",
    emptyTitle: "有印刷方面的问题吗？",
    emptyText: "通过 WhatsApp 发给我们。",
    emptyLink: "通过 WhatsApp 咨询",
    moreArticles: "更多文章",
    anotherArticle: "其他文章",
    examples: "案例",
    readArticle: "阅读文章",
  },
  ja: {
    duration: "期間",
    material: "素材",
    read: "読む",
    emptyShop: "空き店舗",
    emptyTitle: "印刷について質問はありますか？",
    emptyText: "WhatsAppでお送りください。",
    emptyLink: "WhatsAppで質問する",
    moreArticles: "ほかの記事",
    anotherArticle: "別の記事",
    examples: "事例",
    readArticle: "記事を読む",
  },
  ko: {
    duration: "기간",
    material: "재료",
    read: "읽기",
    emptyShop: "빈 상가",
    emptyTitle: "인쇄에 대해 궁금한 점이 있으신가요?",
    emptyText: "WhatsApp으로 보내 주세요.",
    emptyLink: "WhatsApp으로 문의하기",
    moreArticles: "다른 아티클",
    anotherArticle: "또 다른 아티클",
    examples: "사례",
    readArticle: "아티클 읽기",
  },
})

const focusClass =
  "outline-none focus-visible:ring-4 focus-visible:ring-cyan-600/60 dark:focus-visible:ring-cyan-300/60"

/** Lebar toko: satu, dua, lalu tiga per baris (jaraknya 1.875rem). */
const shopWidth =
  "basis-full sm:basis-[calc((100%-1.875rem)/2)] lg:basis-[calc((100%-3.75rem)/3)]"

/**
 * Deretan toko. Barisnya tetap penuh berapa pun jumlah artikelnya: `children`
 * (toko kosong) mengisi sisa baris terakhir. Tanpa `children`, dua artikel
 * dibuat lebih lebar supaya memenuhi barisnya.
 *
 * @param eager - `true` bila deretannya di layar pertama: foto baris pertama
 *   langsung dimuat.
 */
export function ArticleStreet({
  articles,
  headingLevel = "h2",
  eager = false,
  children,
  className,
}: {
  articles: Article[]
  headingLevel?: "h2" | "h3"
  eager?: boolean
  children?: ReactNode
  className?: string
}) {
  return (
    <ul
      className={cn(
        "flex list-none flex-wrap items-stretch gap-x-7.5 gap-y-16",
        className
      )}
    >
      {articles.map((article, index) => (
        <ArticleShop
          key={article.slug}
          article={article}
          headingLevel={headingLevel}
          eager={eager && index < 3}
          wide={!children && articles.length === 2}
        />
      ))}
      {children}
    </ul>
  )
}

/** Trotoar di depan satu toko; bersambung dengan toko di sebelahnya. */
function Pavement() {
  return (
    <span
      aria-hidden
      className="pavement absolute -inset-x-3.75 top-full block"
    />
  )
}

function ArticleShop({
  article,
  headingLevel: Heading,
  eager,
  wide,
}: {
  article: Article
  headingLevel: "h2" | "h3"
  eager: boolean
  /** `true` bila tokonya melebar sampai setengah baris di layar lebar. */
  wide: boolean
}) {
  const { cover, sign, service } = article
  const text = TEXT[article.locale]

  return (
    <li
      data-wall={sign.wall}
      data-light={sign.light}
      className={cn("relative flex", shopWidth, wide && "lg:grow")}
    >
      <Link
        href={articlePath(article)}
        className={cn("group flex w-full flex-col rounded-t-sm", focusClass)}
      >
        <div className="relative aspect-video overflow-hidden border-t-12 border-(--awning)">
          <Image
            src={cover.image}
            alt={cover.alt}
            placeholder="blur"
            loading={eager ? "eager" : "lazy"}
            sizes={`(min-width: 1024px) ${wide ? 540 : 350}px, (min-width: 640px) 50vw, 100vw`}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-104 motion-reduce:transition-none"
          />
          {cover.ai && <AiBadge />}
        </div>
        <div aria-hidden className="awning" />
        <div className="shop-window -mt-4 flex flex-1 flex-col px-5 pt-9 pb-5">
          <Heading className="font-heading text-xl leading-tight font-bold tracking-tight text-balance underline-offset-4 group-hover:underline lg:text-[1.375rem]">
            {keepTogether(article.title)}
          </Heading>
          <dl className="mt-4 mb-6 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1.5 text-[0.9375rem] leading-snug">
            <dt className="pane-muted">{text.duration}</dt>
            <dd>{service.duration}</dd>
            <dt className="pane-muted">{text.material}</dt>
            <dd>{service.material}</dd>
          </dl>
          <span className="mt-auto flex h-12 items-center justify-between rounded-full border border-transparent bg-neutral-900 px-5 font-medium text-white dark:border-white/20 dark:bg-white/10">
            {text.read}
            <ArrowRight
              aria-hidden
              className="size-4.5 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
            />
          </span>
        </div>
      </Link>
      <Pavement />
    </li>
  )
}

/**
 * Toko kosong di ujung deretan, untuk yang pertanyaannya belum terjawab di
 * artikel mana pun. Melebar mengisi sisa barisnya.
 */
export function EmptyShop({
  locale,
  chatHref,
}: {
  locale: Locale
  chatHref: string
}) {
  const text = TEXT[locale]

  return (
    <li className={cn("relative flex grow", shopWidth)}>
      <a
        href={chatHref}
        target="_blank"
        rel="noopener noreferrer"
        className={cn("group flex w-full flex-col rounded-t-sm", focusClass)}
      >
        <span
          aria-hidden
          className="grid aspect-video max-h-52 place-items-center border-t-12 border-foreground/15 bg-foreground/8 font-heading text-2xl font-bold text-foreground/55 max-sm:hidden"
        >
          {text.emptyShop}
        </span>
        <span className="shutter grid flex-1 place-items-center px-5 py-9">
          <span className="flex max-w-80 flex-col gap-2 rounded-2xl border border-white/80 bg-white/75 p-5 leading-snug text-neutral-900 shadow-lg shadow-black/15 backdrop-blur-md dark:border-white/20 dark:bg-neutral-900/70 dark:text-white">
            <span className="font-heading text-lg leading-snug font-bold tracking-tight">
              {text.emptyTitle}
            </span>
            <span className="text-[0.9375rem]">{text.emptyText}</span>
            <span className="mt-1 flex items-center gap-2 font-semibold text-[#0b6b35] underline-offset-4 group-hover:underline dark:text-[#4ce183]">
              <WhatsAppIcon className="size-5" />
              {text.emptyLink}
            </span>
          </span>
        </span>
      </a>
      <Pavement />
    </li>
  )
}

/**
 * Artikel lain di akhir halaman artikel: satu kartu kaca lebar bila hanya
 * ada satu, atau deretan toko bila lebih.
 */
export function MoreArticles({ articles }: { articles: Article[] }) {
  const [first] = articles
  if (!first) return null
  const text = TEXT[first.locale]

  return (
    <section
      aria-labelledby="artikel-lainnya"
      className="mx-auto w-full max-w-6xl px-4 py-18 sm:px-6 sm:py-24"
    >
      <h2
        id="artikel-lainnya"
        className="font-heading text-2xl font-bold tracking-tight sm:text-3xl"
      >
        {articles.length > 1 ? text.moreArticles : text.anotherArticle}
      </h2>
      {articles.length > 1 ? (
        <ArticleStreet articles={articles} headingLevel="h3" className="mt-8" />
      ) : (
        <Link
          href={articlePath(first)}
          data-light={first.sign.light}
          className={cn(
            "glass group mt-8 grid overflow-hidden rounded-3xl md:grid-cols-[1.15fr_1fr]",
            focusClass
          )}
        >
          <div className="relative overflow-hidden">
            <Image
              src={first.cover.image}
              alt={first.cover.alt}
              placeholder="blur"
              sizes="(min-width: 1152px) 590px, (min-width: 768px) 54vw, 100vw"
              className="aspect-video h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-104 motion-reduce:transition-none"
            />
            {first.cover.ai && <AiBadge />}
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-9">
            <h3 className="font-heading text-2xl leading-tight font-bold tracking-tight text-balance underline-offset-4 group-hover:underline">
              {keepTogether(first.title)}
            </h3>
            <dl className="mt-4 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1.5 leading-snug">
              <dt className="text-muted-foreground">{text.duration}</dt>
              <dd>{first.service.duration}</dd>
              <dt className="text-muted-foreground">{text.examples}</dt>
              <dd>{first.service.examples}</dd>
            </dl>
            <span className="mt-6 inline-flex items-center gap-1.5 font-medium">
              {text.readArticle}
              <ArrowRight
                aria-hidden
                className="size-4.5 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
              />
            </span>
          </div>
        </Link>
      )}
    </section>
  )
}

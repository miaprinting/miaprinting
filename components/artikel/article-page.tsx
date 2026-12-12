/**
 * Halaman satu artikel (`/artikel/[slug]` dan `/en/articles/[slug]`).
 *
 * Urutan isi halaman:
 *   1. Kepala: judul sebagai papan nama, tiga jawaban, dan foto berpenanda.
 *   2. Isi artikel, dengan daftar isi yang mengikuti posisi baca.
 *   3. Penutup: ajakan chat, ringkasan untuk diteruskan, dan alamat toko.
 *   4. Artikel lain (bila ada).
 *
 * Tampilannya bisa diganti malam atau siang lewat sakelar di kepala artikel.
 * Semua teks mengikuti bahasa artikelnya (`article.locale`).
 */
import type { Metadata } from "next"

import { MoreArticles } from "@/components/artikel/article-card"
import { ArticleClosing } from "@/components/artikel/article-closing"
import { ArticleHeader } from "@/components/artikel/article-header"
import { ArticleShell } from "@/components/artikel/article-shell"
import { OrderProvider } from "@/components/artikel/order-context"
import { ReadingBar } from "@/components/artikel/reading-bar"
import { JsonLd } from "@/components/json-ld"
import {
  ARTICLES,
  articlePaths,
  categoryLabel,
  formatArticleDate,
  toDateTime,
  type Article,
} from "@/lib/articles"
import { CONTACT, whatsappHref } from "@/lib/contact"
import { localized } from "@/lib/i18n"
import { orderTemplate } from "@/lib/order"
import { baseOpenGraph, pageMetadata, SITE_NAME } from "@/lib/site"
import { getArticleJsonLd } from "@/lib/structured-data"

/** `id` penanda akhir isi artikel, dibaca `ReadingBar`. */
const END_ID = "akhir-artikel"

const TEXT = localized({
  id: {
    team: `Tim ${CONTACT.name}`,
    published: "Terbit",
    reading: (minutes: number) => `${minutes} menit baca`,
  },
  en: {
    team: `${CONTACT.name} team`,
    published: "Published",
    reading: (minutes: number) => `${minutes} min read`,
  },
  ms: {
    team: `Pasukan ${CONTACT.name}`,
    published: "Diterbitkan",
    reading: (minutes: number) => `${minutes} minit bacaan`,
  },
  zh: {
    team: `${CONTACT.name} 团队`,
    published: "发布于",
    reading: (minutes: number) => `阅读约 ${minutes} 分钟`,
  },
  ja: {
    team: `${CONTACT.name} チーム`,
    published: "公開",
    reading: (minutes: number) => `${minutes}分で読めます`,
  },
  ko: {
    team: `${CONTACT.name} 팀`,
    published: "게시",
    reading: (minutes: number) => `${minutes}분 분량`,
  },
})

/**
 * Metadata halaman artikel: judul & deskripsi dari data artikel, tautan ke
 * versi bahasa lainnya, ditambah Open Graph jenis `article` (tanggal terbit
 * dan gambar pratinjau sendiri).
 */
export function articleMetadata(article: Article): Metadata {
  const { locale } = article
  const paths = articlePaths(article)
  const base = pageMetadata({
    locale,
    title: article.seoTitle,
    description: article.description,
    paths,
  })

  return {
    ...base,
    // Ditulis ulang lengkap: objek `openGraph` halaman menggantikan seluruh
    // milik layout (lihat `pageMetadata()` di `lib/site.ts`).
    openGraph: {
      ...baseOpenGraph(locale),
      type: "article",
      title: `${article.seoTitle} | ${SITE_NAME}`,
      description: article.description,
      url: paths[locale],
      publishedTime: toDateTime(article.publishedAt),
      modifiedTime: toDateTime(article.updatedAt ?? article.publishedAt),
      section: categoryLabel(article),
      images: {
        url: article.ogImage,
        width: 1200,
        height: 630,
        alt: article.cover.alt,
      },
    },
  }
}

export function ArticlePage({ article }: { article: Article }) {
  const { intro, sign, toc, order, Body, locale } = article
  const others = ARTICLES[locale]
    .filter((item) => item.slug !== article.slug)
    .slice(0, 3)

  return (
    <ArticleShell wall={sign.wall} light={sign.light}>
      <AmbientLights />

      {/* Isian pesan dipakai bersama oleh alat bantu dan formulirnya. */}
      <OrderProvider order={order}>
        <article>
          <ArticleHeader article={article} />

          {/* Ukuran & warna teks dasar isi artikel; blok di
              `components/artikel/article-blocks.tsx` mewarisinya. */}
          <div className="article-body pt-10 text-[1.0625rem] leading-7.5 text-(--body-ink) sm:pt-14 sm:text-lg sm:leading-8">
            <p className="text-[1.1875rem] leading-relaxed text-pretty text-foreground sm:text-[1.375rem]">
              {intro}
            </p>
            <ArticleMeta article={article} />
            <Body />
          </div>
          <div id={END_ID} />

          <ArticleClosing article={article} />
        </article>
        <ReadingBar
          items={toc}
          endId={END_ID}
          chatHref={whatsappHref(orderTemplate(order, locale))}
        />
      </OrderProvider>

      <MoreArticles articles={others} />

      {/* Data terstruktur artikel (BlogPosting + breadcrumb). */}
      <JsonLd data={getArticleJsonLd(article)} />
    </ArticleShell>
  )
}

/**
 * Cahaya dekoratif di belakang panel kaca sepanjang artikel: sewarna nyala
 * hurufnya, berselang dengan cyan & magenta (warna tinta cetak) seperti di
 * halaman lain.
 */
function AmbientLights() {
  return (
    <div aria-hidden>
      <div className="ambient top-[15%] -left-72 size-200 [--tint:34_211_238]" />
      <div className="ambient top-[27%] -right-72 size-216" />
      <div className="ambient top-[40%] -left-80 size-216 [--tint:217_70_239]" />
      <div className="ambient top-[53%] -right-80 size-208 [--tint:34_211_238]" />
      <div className="ambient top-[66%] -left-72 size-216" />
    </div>
  )
}

/** Baris penulis, tanggal terbit, dan waktu baca. */
function ArticleMeta({ article }: { article: Article }) {
  const text = TEXT[article.locale]

  return (
    <p className="mt-5 flex flex-wrap gap-x-1.5 text-[0.9375rem] leading-snug text-muted-foreground">
      <span>{text.team} ·</span>
      <span>
        {text.published}{" "}
        <time dateTime={article.publishedAt}>
          {formatArticleDate(article.publishedAt, article.locale)}
        </time>{" "}
        ·
      </span>
      <span>{text.reading(article.readingMinutes)}</span>
    </p>
  )
}

/**
 * Halaman satu artikel (route `/artikel/[slug]`).
 *
 * Semua halaman artikel dibuat statis saat build dari `ARTICLES` di
 * `lib/articles.ts`; alamat yang tidak ada di daftar langsung 404. Urutan
 * isi halaman:
 *   1. Kepala: judul sebagai papan nama, tiga jawaban, dan foto berpenanda.
 *   2. Isi artikel, dengan daftar isi yang mengikuti posisi baca.
 *   3. Penutup: ajakan chat, ringkasan untuk diteruskan, dan alamat toko.
 *   4. Artikel lain (bila ada).
 *
 * Tampilannya bisa diganti malam atau siang lewat sakelar di kepala artikel.
 */
import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { MoreArticles } from "@/components/artikel/article-card"
import { ArticleClosing } from "@/components/artikel/article-closing"
import { ArticleHeader } from "@/components/artikel/article-header"
import { ArticleShell } from "@/components/artikel/article-shell"
import { OrderProvider } from "@/components/artikel/order-context"
import { ReadingBar } from "@/components/artikel/reading-bar"
import { JsonLd } from "@/components/json-ld"
import {
  ARTICLES,
  articlePath,
  formatArticleDate,
  getArticle,
  toDateTime,
  type Article,
} from "@/lib/articles"
import { CONTACT, whatsappHref } from "@/lib/contact"
import { orderTemplate } from "@/lib/order"
import { BASE_OPEN_GRAPH, pageMetadata, SITE_NAME } from "@/lib/site"
import { getArticleJsonLd } from "@/lib/structured-data"

/** `id` penanda akhir isi artikel, dibaca `ReadingBar`. */
const END_ID = "akhir-artikel"

/** Alamat di luar daftar artikel langsung 404, tidak dirender saat diminta. */
export const dynamicParams = false

/** Satu halaman statis untuk setiap artikel. */
export function generateStaticParams() {
  return ARTICLES.map(({ slug }) => ({ slug }))
}

/**
 * Metadata halaman artikel: judul & deskripsi dari data artikel, ditambah
 * Open Graph jenis `article` (tanggal terbit dan gambar pratinjau sendiri).
 */
export async function generateMetadata(
  props: PageProps<"/artikel/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params
  const article = getArticle(slug)
  if (!article) return {}

  const path = articlePath(slug)
  return {
    ...pageMetadata({
      title: article.seoTitle,
      description: article.description,
      path,
    }),
    // Ditulis ulang lengkap: objek `openGraph` halaman menggantikan seluruh
    // milik layout (lihat `pageMetadata()` di `lib/site.ts`).
    openGraph: {
      ...BASE_OPEN_GRAPH,
      type: "article",
      title: `${article.seoTitle} | ${SITE_NAME}`,
      description: article.description,
      url: path,
      publishedTime: toDateTime(article.publishedAt),
      modifiedTime: toDateTime(article.updatedAt ?? article.publishedAt),
      section: article.category,
      images: {
        url: article.ogImage,
        width: 1200,
        height: 630,
        alt: article.cover.alt,
      },
    },
  }
}

export default async function ArtikelDetailPage(
  props: PageProps<"/artikel/[slug]">
) {
  const { slug } = await props.params
  const article = getArticle(slug)
  if (!article) notFound()

  const { intro, sign, toc, order, Body } = article
  const others = ARTICLES.filter((item) => item.slug !== slug).slice(0, 3)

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
          chatHref={whatsappHref(orderTemplate(order))}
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
  return (
    <p className="mt-5 flex flex-wrap gap-x-1.5 text-[0.9375rem] leading-snug text-muted-foreground">
      <span>Tim {CONTACT.name} ·</span>
      <span>
        Terbit{" "}
        <time dateTime={article.publishedAt}>
          {formatArticleDate(article.publishedAt)}
        </time>{" "}
        ·
      </span>
      <span>{article.readingMinutes} menit baca</span>
    </p>
  )
}

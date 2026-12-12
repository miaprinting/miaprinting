/**
 * Halaman satu artikel versi Mandarin (route `/zh/articles/[slug]`). Slugnya
 * diambil dari `ARTICLES.zh` di `lib/articles.ts`.
 */
import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { ArticlePage, articleMetadata } from "@/components/artikel/article-page"
import { notFoundMetadata } from "@/components/not-found-page"
import { ARTICLES, getArticle } from "@/lib/articles"

/** Satu halaman statis untuk setiap artikel berbahasa Mandarin. */
export function generateStaticParams() {
  return ARTICLES.zh.map(({ slug }) => ({ slug }))
}

export async function generateMetadata(
  props: PageProps<"/zh/articles/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params
  const article = getArticle(slug, "zh")
  return article ? articleMetadata(article) : notFoundMetadata("zh")
}

export default async function ArticleDetailPage(
  props: PageProps<"/zh/articles/[slug]">
) {
  const { slug } = await props.params
  const article = getArticle(slug, "zh")
  if (!article) notFound()

  return <ArticlePage article={article} />
}

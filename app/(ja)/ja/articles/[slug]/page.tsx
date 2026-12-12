/**
 * Halaman satu artikel versi Jepang (route `/ja/articles/[slug]`). Slugnya
 * diambil dari `ARTICLES.ja` di `lib/articles.ts`.
 */
import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { ArticlePage, articleMetadata } from "@/components/artikel/article-page"
import { notFoundMetadata } from "@/components/not-found-page"
import { ARTICLES, getArticle } from "@/lib/articles"

/** Satu halaman statis untuk setiap artikel berbahasa Jepang. */
export function generateStaticParams() {
  return ARTICLES.ja.map(({ slug }) => ({ slug }))
}

export async function generateMetadata(
  props: PageProps<"/ja/articles/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params
  const article = getArticle(slug, "ja")
  return article ? articleMetadata(article) : notFoundMetadata("ja")
}

export default async function ArticleDetailPage(
  props: PageProps<"/ja/articles/[slug]">
) {
  const { slug } = await props.params
  const article = getArticle(slug, "ja")
  if (!article) notFound()

  return <ArticlePage article={article} />
}

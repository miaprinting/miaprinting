/**
 * Halaman satu artikel versi Melayu (route `/ms/artikel/[slug]`). Slugnya
 * diambil dari `ARTICLES.ms` di `lib/articles.ts`.
 */
import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { ArticlePage, articleMetadata } from "@/components/artikel/article-page"
import { notFoundMetadata } from "@/components/not-found-page"
import { ARTICLES, getArticle } from "@/lib/articles"

/** Satu halaman statis untuk setiap artikel berbahasa Melayu. */
export function generateStaticParams() {
  return ARTICLES.ms.map(({ slug }) => ({ slug }))
}

export async function generateMetadata(
  props: PageProps<"/ms/artikel/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params
  const article = getArticle(slug, "ms")
  return article ? articleMetadata(article) : notFoundMetadata("ms")
}

export default async function ArticleDetailPage(
  props: PageProps<"/ms/artikel/[slug]">
) {
  const { slug } = await props.params
  const article = getArticle(slug, "ms")
  if (!article) notFound()

  return <ArticlePage article={article} />
}

/**
 * Halaman satu artikel versi Inggris (route `/en/articles/[slug]`). Slugnya
 * berbahasa Inggris, diambil dari `ARTICLES.en` di `lib/articles.ts`.
 */
import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { ArticlePage, articleMetadata } from "@/components/artikel/article-page"
import { notFoundMetadata } from "@/components/not-found-page"
import { ARTICLES, getArticle } from "@/lib/articles"

/** Satu halaman statis untuk setiap artikel berbahasa Inggris. */
export function generateStaticParams() {
  return ARTICLES.en.map(({ slug }) => ({ slug }))
}

export async function generateMetadata(
  props: PageProps<"/en/articles/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params
  const article = getArticle(slug, "en")
  return article ? articleMetadata(article) : notFoundMetadata("en")
}

export default async function ArticleDetailPage(
  props: PageProps<"/en/articles/[slug]">
) {
  const { slug } = await props.params
  const article = getArticle(slug, "en")
  if (!article) notFound()

  return <ArticlePage article={article} />
}

/**
 * Halaman satu artikel versi Korea (route `/ko/articles/[slug]`). Slugnya
 * diambil dari `ARTICLES.ko` di `lib/articles.ts`.
 */
import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { ArticlePage, articleMetadata } from "@/components/artikel/article-page"
import { notFoundMetadata } from "@/components/not-found-page"
import { ARTICLES, getArticle } from "@/lib/articles"

/** Satu halaman statis untuk setiap artikel berbahasa Korea. */
export function generateStaticParams() {
  return ARTICLES.ko.map(({ slug }) => ({ slug }))
}

export async function generateMetadata(
  props: PageProps<"/ko/articles/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params
  const article = getArticle(slug, "ko")
  return article ? articleMetadata(article) : notFoundMetadata("ko")
}

export default async function ArticleDetailPage(
  props: PageProps<"/ko/articles/[slug]">
) {
  const { slug } = await props.params
  const article = getArticle(slug, "ko")
  if (!article) notFound()

  return <ArticlePage article={article} />
}

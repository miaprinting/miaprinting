/**
 * Halaman satu artikel (route `/artikel/[slug]`). Isinya di
 * `components/artikel/article-page.tsx`, dipakai bersama versi bahasa
 * lainnya (`/en/articles/[slug]`, `/ms/artikel/[slug]`, ...).
 *
 * Semua halaman artikel dibuat statis saat build dari `ARTICLES` di
 * `lib/articles.ts`; alamat yang tidak ada di daftar menampilkan halaman 404.
 */
import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { ArticlePage, articleMetadata } from "@/components/artikel/article-page"
import { notFoundMetadata } from "@/components/not-found-page"
import { ARTICLES, getArticle } from "@/lib/articles"

/** Satu halaman statis untuk setiap artikel. */
export function generateStaticParams() {
  return ARTICLES.id.map(({ slug }) => ({ slug }))
}

export async function generateMetadata(
  props: PageProps<"/artikel/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params
  const article = getArticle(slug, "id")
  return article ? articleMetadata(article) : notFoundMetadata("id")
}

export default async function ArtikelDetailPage(
  props: PageProps<"/artikel/[slug]">
) {
  const { slug } = await props.params
  const article = getArticle(slug, "id")
  if (!article) notFound()

  return <ArticlePage article={article} />
}

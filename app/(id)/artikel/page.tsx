/**
 * Halaman daftar artikel (route `/artikel`). Isinya di
 * `components/artikel/article-list-page.tsx`, dipakai bersama versi
 * Inggrisnya (`/en/articles`).
 */
import {
  ArticleListPage,
  articleListMetadata,
} from "@/components/artikel/article-list-page"

export const metadata = articleListMetadata("id")

export default function ArtikelPage() {
  return <ArticleListPage locale="id" />
}

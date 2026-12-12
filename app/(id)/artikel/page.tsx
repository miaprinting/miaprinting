/**
 * Halaman daftar artikel (route `/artikel`). Isinya di
 * `components/artikel/article-list-page.tsx`, dipakai bersama versi bahasa
 * lainnya (`/en/articles`, `/ms/artikel`, ...).
 */
import {
  ArticleListPage,
  articleListMetadata,
} from "@/components/artikel/article-list-page"

export const metadata = articleListMetadata("id")

export default function ArtikelPage() {
  return <ArticleListPage locale="id" />
}

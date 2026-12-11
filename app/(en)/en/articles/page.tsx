/** Halaman daftar artikel versi Inggris (route `/en/articles`). */
import {
  ArticleListPage,
  articleListMetadata,
} from "@/components/artikel/article-list-page"

export const metadata = articleListMetadata("en")

export default function Articles() {
  return <ArticleListPage locale="en" />
}

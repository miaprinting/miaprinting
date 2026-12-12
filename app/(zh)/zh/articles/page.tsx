/** Halaman daftar artikel versi Mandarin (route `/zh/articles`). */
import {
  ArticleListPage,
  articleListMetadata,
} from "@/components/artikel/article-list-page"

export const metadata = articleListMetadata("zh")

export default function Articles() {
  return <ArticleListPage locale="zh" />
}

/** Halaman daftar artikel versi Jepang (route `/ja/articles`). */
import {
  ArticleListPage,
  articleListMetadata,
} from "@/components/artikel/article-list-page"

export const metadata = articleListMetadata("ja")

export default function Articles() {
  return <ArticleListPage locale="ja" />
}

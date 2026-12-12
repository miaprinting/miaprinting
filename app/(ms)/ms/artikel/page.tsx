/** Halaman daftar artikel versi Melayu (route `/ms/artikel`). */
import {
  ArticleListPage,
  articleListMetadata,
} from "@/components/artikel/article-list-page"

export const metadata = articleListMetadata("ms")

export default function Articles() {
  return <ArticleListPage locale="ms" />
}

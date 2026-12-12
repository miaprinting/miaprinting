/** Halaman daftar artikel versi Korea (route `/ko/articles`). */
import {
  ArticleListPage,
  articleListMetadata,
} from "@/components/artikel/article-list-page"

export const metadata = articleListMetadata("ko")

export default function Articles() {
  return <ArticleListPage locale="ko" />
}

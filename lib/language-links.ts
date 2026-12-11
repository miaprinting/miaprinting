/**
 * Pasangan alamat Indonesia ↔ Inggris untuk tautan ganti bahasa di Navbar.
 *
 * Dihitung di server (root layout) lalu dikirim ke Navbar, supaya isi
 * artikel tidak ikut masuk ke JavaScript browser hanya untuk mencari slug
 * terjemahannya.
 */
import { ARTICLES, articlePaths } from "@/lib/articles"
import type { Localized } from "@/lib/i18n"
import { PAGES } from "@/lib/navigation"

/**
 * Peta alamat → alamat yang sama di bahasa lain, untuk kedua arah, mis.
 * `{ "/produk": "/en/products", "/en/products": "/produk", ... }`. Artikel
 * yang belum diterjemahkan menunjuk ke daftar artikel bahasa lain.
 */
export function getLanguageLinks(): Record<string, string> {
  const links: Record<string, string> = {}
  const add = ({ id, en }: Partial<Localized>) => {
    if (id) links[id] = en ?? PAGES.articles.en
    if (en) links[en] = id ?? PAGES.articles.id
  }

  Object.values(PAGES).forEach(add)
  ARTICLES.id.forEach((article) => add(articlePaths(article)))
  ARTICLES.en.forEach((article) => add(articlePaths(article)))
  return links
}

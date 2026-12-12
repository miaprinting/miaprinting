/**
 * Alamat setiap halaman di semua bahasa, untuk pilihan bahasa di Navbar.
 *
 * Dihitung di server (root layout) lalu dikirim ke Navbar, supaya isi
 * artikel tidak ikut masuk ke JavaScript browser hanya untuk mencari slug
 * terjemahannya. Navbar mencari alamatnya dengan `languageHrefs()` di
 * `lib/navigation.ts`.
 */
import { ARTICLES, articlePaths } from "@/lib/articles"
import { PAGES, type LanguageGroup } from "@/lib/navigation"

/** Semua halaman utama dan artikel, masing-masing dalam setiap bahasanya. */
export function getLanguageLinks(): LanguageGroup[] {
  const articles = ARTICLES.id.map((article) => articlePaths(article))
  return [...Object.values(PAGES), ...articles]
}

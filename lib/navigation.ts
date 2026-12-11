/**
 * Halaman utama situs beserta alamatnya di setiap bahasa, dan menu yang
 * menautkannya.
 *
 * Dipakai bersama oleh Navbar, Footer, sitemap, dan metadata halaman, jadi
 * menambah atau mengganti halaman cukup dilakukan di sini. Alamat versi
 * Inggris memakai kata Inggris (`/en/products`), versi Indonesia tetap
 * seperti semula (`/produk`).
 */
import type { Locale, Localized } from "@/lib/i18n"

/** Alamat setiap halaman utama dalam kedua bahasa. */
export const PAGES = {
  home: { id: "/", en: "/en" },
  about: { id: "/tentang", en: "/en/about" },
  products: { id: "/produk", en: "/en/products" },
  articles: { id: "/artikel", en: "/en/articles" },
  contact: { id: "/kontak", en: "/en/contact" },
} as const satisfies Record<string, Localized>

/** Kunci halaman utama, mis. `"products"`. */
export type PageId = keyof typeof PAGES

/** Alamat halaman utama dalam bahasa tertentu, mis. `pagePath("contact", "en")`. */
export function pagePath(page: PageId, locale: Locale): string {
  return PAGES[page][locale]
}

/**
 * `id` bagian Lokasi (peta & jam buka) di Beranda, halaman Kontak, dan akhir
 * artikel, untuk link seperti `/kontak#lokasi`.
 */
export const LOCATION_ID: Localized = { id: "lokasi", en: "location" }

/** Menu Navbar dan Footer, urut dari kiri ke kanan. */
export const NAV_ITEMS: { page: PageId; label: Localized }[] = [
  { page: "home", label: { id: "Beranda", en: "Home" } },
  { page: "about", label: { id: "Tentang", en: "About" } },
  { page: "products", label: { id: "Produk", en: "Products" } },
  { page: "articles", label: { id: "Artikel", en: "Articles" } },
  { page: "contact", label: { id: "Kontak", en: "Contact" } },
]

/**
 * Halaman utama situs beserta alamatnya di setiap bahasa, dan menu yang
 * menautkannya.
 *
 * Dipakai bersama oleh Navbar, Footer, sitemap, dan metadata halaman, jadi
 * menambah atau mengganti halaman cukup dilakukan di sini. Versi Indonesia
 * tetap di alamat semula (`/produk`). Versi Melayu memakai kata Melayu
 * (`/ms/produk`); versi Inggris, Mandarin, Jepang, dan Korea memakai kata
 * Inggris (`/en/products`, `/ja/products`), supaya alamatnya tetap terbaca
 * dan tidak berubah jadi kode persen saat dibagikan.
 */
import { LOCALES, type Locale, type Localized } from "@/lib/i18n"

/** Alamat setiap halaman utama dalam setiap bahasa. */
export const PAGES = {
  home: { id: "/", en: "/en", ms: "/ms", zh: "/zh", ja: "/ja", ko: "/ko" },
  about: {
    id: "/tentang",
    en: "/en/about",
    ms: "/ms/tentang",
    zh: "/zh/about",
    ja: "/ja/about",
    ko: "/ko/about",
  },
  products: {
    id: "/produk",
    en: "/en/products",
    ms: "/ms/produk",
    zh: "/zh/products",
    ja: "/ja/products",
    ko: "/ko/products",
  },
  articles: {
    id: "/artikel",
    en: "/en/articles",
    ms: "/ms/artikel",
    zh: "/zh/articles",
    ja: "/ja/articles",
    ko: "/ko/articles",
  },
  contact: {
    id: "/kontak",
    en: "/en/contact",
    ms: "/ms/hubungi",
    zh: "/zh/contact",
    ja: "/ja/contact",
    ko: "/ko/contact",
  },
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
export const LOCATION_ID: Localized = {
  id: "lokasi",
  en: "location",
  ms: "lokasi",
  zh: "location",
  ja: "location",
  ko: "location",
}

/** Menu Navbar dan Footer, urut dari kiri ke kanan. */
export const NAV_ITEMS: { page: PageId; label: Localized }[] = [
  {
    page: "home",
    label: {
      id: "Beranda",
      en: "Home",
      ms: "Utama",
      zh: "首页",
      ja: "ホーム",
      ko: "홈",
    },
  },
  {
    page: "about",
    label: {
      id: "Tentang",
      en: "About",
      ms: "Tentang Kami",
      zh: "关于我们",
      ja: "会社概要",
      ko: "소개",
    },
  },
  {
    page: "products",
    label: {
      id: "Produk",
      en: "Products",
      ms: "Produk",
      zh: "产品",
      ja: "製品",
      ko: "제품",
    },
  },
  {
    page: "articles",
    label: {
      id: "Artikel",
      en: "Articles",
      ms: "Artikel",
      zh: "文章",
      ja: "記事",
      ko: "아티클",
    },
  },
  {
    page: "contact",
    label: {
      id: "Kontak",
      en: "Contact",
      ms: "Hubungi",
      zh: "联系我们",
      ja: "お問い合わせ",
      ko: "연락처",
    },
  },
]

/**
 * Satu halaman dalam setiap bahasa yang tersedia, mis.
 * `{ id: "/produk", en: "/en/products", ms: "/ms/produk", ... }`. Artikel
 * yang belum diterjemahkan ke suatu bahasa tidak punya alamat di bahasa itu.
 * Daftarnya dibuat `getLanguageLinks()` (`lib/language-links.ts`).
 */
export type LanguageGroup = Partial<Localized>

/**
 * Alamat halaman `pathname` dalam setiap bahasa, untuk pilihan bahasa. Bila
 * halamannya belum ada di suatu bahasa, tautannya menuju daftar artikel
 * bahasa itu (untuk artikel yang belum diterjemahkan) atau berandanya (mis.
 * dari halaman 404).
 */
export function languageHrefs(
  groups: LanguageGroup[],
  pathname: string
): Localized {
  const group = groups.find((item) => Object.values(item).includes(pathname))
  const inArticles = LOCALES.some((locale) =>
    pathname.startsWith(`${PAGES.articles[locale]}/`)
  )
  const fallback = (locale: Locale) =>
    inArticles ? PAGES.articles[locale] : PAGES.home[locale]

  return Object.fromEntries(
    LOCALES.map((locale) => [locale, group?.[locale] ?? fallback(locale)])
  ) as Localized
}

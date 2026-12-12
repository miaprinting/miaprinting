/**
 * Data terstruktur (schema.org, format JSON-LD) untuk mesin pencari.
 *
 * `getSiteJsonLd()` dirender sekali di root layout setiap bahasa lewat
 * `<JsonLd>`, sehingga ada di SEMUA halaman. Isinya dua entitas:
 *   - `WebSite`: membantu Google menampilkan nama situs "Mia Printing" di
 *     hasil pencarian.
 *   - `LocalBusiness`: nama, logo, alamat, telepon, koordinat, jam buka
 *     toko, dan daftar lini layanan, untuk SEO lokal (Google Maps,
 *     "percetakan terdekat").
 * Kedua entitas memakai `@id` yang sama di halaman setiap bahasa, karena
 * situs dan tokonya memang sama; hanya teksnya yang mengikuti bahasa
 * halaman.
 *
 * Semua data dibaca dari `lib/contact.ts` dan `lib/site.ts`. Hasilnya bisa
 * dicek di https://search.google.com/test/rich-results.
 */
import {
  articlePath,
  categoryLabel,
  toDateTime,
  type Article,
} from "@/lib/articles"
import { CONTACT, instagramHref } from "@/lib/contact"
import { INTL_LOCALE, localized, LOCALES, type Locale } from "@/lib/i18n"
import { PAGES } from "@/lib/navigation"
import { groupOpeningHours, SCHEMA_ORG_DAYS } from "@/lib/opening-hours"
import { SERVICE_LINES, serviceLineHref } from "@/lib/service-lines"
import {
  LOGO_PATH,
  ogImage,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site"

/** Id unik entitas, agar entitas lain bisa merujuknya. */
const WEBSITE_ID = `${SITE_URL}/#website`
const BUSINESS_ID = `${SITE_URL}/#bisnis`

const TEXT = localized({
  id: { services: `Layanan ${SITE_NAME}`, home: "Beranda", articles: "Artikel" },
  en: { services: `${SITE_NAME} services`, home: "Home", articles: "Articles" },
  ms: { services: `Perkhidmatan ${SITE_NAME}`, home: "Utama", articles: "Artikel" },
  zh: { services: `${SITE_NAME} 服务`, home: "首页", articles: "文章" },
  ja: { services: `${SITE_NAME}のサービス`, home: "ホーム", articles: "記事" },
  ko: { services: `${SITE_NAME} 서비스`, home: "홈", articles: "아티클" },
})

/** URL absolut dari alamat relatif, mis. `/artikel/x` → `https://.../artikel/x`. */
function absoluteUrl(path: string): string {
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`
}

/** Entitas `WebSite`. */
function getWebSite() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: SITE_NAME,
    inLanguage: LOCALES.map((locale) => INTL_LOCALE[locale]),
    publisher: { "@id": BUSINESS_ID },
  }
}

/**
 * Entitas `LocalBusiness`, atau `null` bila alamat belum diisi (Google
 * mensyaratkan nama + alamat).
 *
 * Rating Google sengaja tidak dimasukkan: ulasan dari pihak ketiga tidak
 * boleh ditandai sebagai rating milik sendiri.
 */
function getLocalBusiness(locale: Locale) {
  const { address, phone, whatsapp, email, instagram, maps, openingHours } =
    CONTACT
  if (!address) return null

  const telephone = phone ?? whatsapp

  return {
    "@type": "LocalBusiness",
    "@id": BUSINESS_ID,
    name: SITE_NAME,
    description: SITE_DESCRIPTION[locale],
    url: SITE_URL,
    // Logo lengkap berlatar putih; Google memakainya sebagai logo usaha.
    logo: absoluteUrl(LOGO_PATH),
    image: absoluteUrl(ogImage(locale).url),
    address: {
      "@type": "PostalAddress",
      streetAddress: address.street,
      addressLocality: address.city,
      addressRegion: address.region,
      postalCode: address.postalCode,
      addressCountry: "ID",
    },
    areaServed: { "@type": "AdministrativeArea", name: address.city },
    ...(telephone ? { telephone: `+${telephone.number}` } : {}),
    ...(email ? { email } : {}),
    ...(maps.url ? { hasMap: maps.url } : {}),
    ...(maps.geo ? { geo: { "@type": "GeoCoordinates", ...maps.geo } } : {}),
    // Empat lini layanan, masing-masing menunjuk ke bagiannya di halaman
    // Produk. Membantu mesin pencari memahami apa saja yang dikerjakan.
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: TEXT[locale].services,
      itemListElement: SERVICE_LINES.map((line) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: line.name[locale],
          description: line.description[locale],
          url: absoluteUrl(serviceLineHref(line.id, locale)),
        },
      })),
    },
    // Akun media sosial resmi: membantu Google mengaitkan situs dengannya.
    ...(instagram ? { sameAs: [instagramHref(instagram)] } : {}),
    ...(openingHours
      ? {
          openingHoursSpecification: groupOpeningHours(
            openingHours.days,
            locale
          ).flatMap(({ days, hours }) =>
            hours
              ? [
                  {
                    "@type": "OpeningHoursSpecification",
                    dayOfWeek: days.map((day) => SCHEMA_ORG_DAYS[day]),
                    opens: hours.open,
                    closes: hours.close,
                  },
                ]
              : []
          ),
        }
      : {}),
  }
}

/** Seluruh data terstruktur situs dalam satu `@graph`, dalam bahasa halaman. */
export function getSiteJsonLd(locale: Locale) {
  const business = getLocalBusiness(locale)
  return {
    "@context": "https://schema.org",
    "@graph": business ? [getWebSite(), business] : [getWebSite()],
  }
}

/**
 * Data terstruktur satu halaman artikel, dirender di halaman artikel di
 * samping data situs dari root layout. Isinya dua entitas:
 *   - `BlogPosting`: judul, gambar, tanggal, dan penulis artikel, agar
 *     Google memahami halaman sebagai artikel.
 *   - `BreadcrumbList`: jalur Beranda › Artikel › judul, yang bisa tampil
 *     di hasil pencarian menggantikan URL.
 *
 * Penulis & penerbit merujuk ke entitas `LocalBusiness` di data situs
 * (lewat `@id`), jadi artikel tercatat sebagai karya Mia Printing.
 */
export function getArticleJsonLd(article: Article) {
  const { locale } = article
  const url = absoluteUrl(articlePath(article))
  const text = TEXT[locale]

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#artikel`,
        headline: article.title,
        description: article.description,
        url,
        mainEntityOfPage: url,
        // Dua rasio (16:9 dan 1,91:1) agar Google bisa memilih yang pas.
        image: [
          absoluteUrl(article.cover.image.src),
          absoluteUrl(article.ogImage),
        ],
        datePublished: toDateTime(article.publishedAt),
        dateModified: toDateTime(article.updatedAt ?? article.publishedAt),
        inLanguage: INTL_LOCALE[locale],
        articleSection: categoryLabel(article),
        author: {
          "@type": "Organization",
          "@id": BUSINESS_ID,
          name: SITE_NAME,
          url: SITE_URL,
        },
        publisher: { "@id": BUSINESS_ID },
        isPartOf: { "@id": WEBSITE_ID },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { name: text.home, url: absoluteUrl(PAGES.home[locale]) },
          { name: text.articles, url: absoluteUrl(PAGES.articles[locale]) },
          { name: article.seoTitle, url },
        ].map(({ name, url: item }, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name,
          item,
        })),
      },
    ],
  }
}

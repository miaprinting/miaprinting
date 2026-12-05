/**
 * Data terstruktur (schema.org, format JSON-LD) untuk mesin pencari.
 *
 * `getSiteJsonLd()` dirender sekali di root layout lewat `<JsonLd>`,
 * sehingga ada di SEMUA halaman. Isinya dua entitas:
 *   - `WebSite`: membantu Google menampilkan nama situs "Mia Printing" di
 *     hasil pencarian.
 *   - `LocalBusiness`: nama, logo, alamat, telepon, koordinat, jam buka
 *     toko, dan daftar lini layanan, untuk SEO lokal (Google Maps,
 *     "percetakan terdekat").
 *
 * Semua data dibaca dari `lib/contact.ts` dan `lib/site.ts`. Hasilnya bisa
 * dicek di https://search.google.com/test/rich-results.
 */
import { articlePath, toDateTime, type Article } from "@/lib/articles"
import { CONTACT, instagramHref } from "@/lib/contact"
import { groupOpeningHours, SCHEMA_ORG_DAYS } from "@/lib/opening-hours"
import { SERVICE_LINES } from "@/lib/service-lines"
import {
  LOGO_PATH,
  OG_IMAGE,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site"

/** Id unik entitas, agar entitas lain bisa merujuknya. */
const WEBSITE_ID = `${SITE_URL}/#website`
const BUSINESS_ID = `${SITE_URL}/#bisnis`

/** Entitas `WebSite`. */
function getWebSite() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: SITE_NAME,
    inLanguage: "id-ID",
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
function getLocalBusiness() {
  const { address, phone, whatsapp, email, instagram, maps, openingHours } =
    CONTACT
  if (!address) return null

  const telephone = phone ?? whatsapp

  return {
    "@type": "LocalBusiness",
    "@id": BUSINESS_ID,
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    // Logo lengkap berlatar putih; Google memakainya sebagai logo usaha.
    logo: `${SITE_URL}${LOGO_PATH}`,
    image: `${SITE_URL}${OG_IMAGE.url}`,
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
      name: `Layanan ${SITE_NAME}`,
      itemListElement: SERVICE_LINES.map((line) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: line.name,
          description: line.description,
          url: `${SITE_URL}/produk#${line.id}`,
        },
      })),
    },
    // Akun media sosial resmi: membantu Google mengaitkan situs dengannya.
    ...(instagram ? { sameAs: [instagramHref(instagram)] } : {}),
    ...(openingHours
      ? {
          openingHoursSpecification: groupOpeningHours(
            openingHours.days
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

/** Seluruh data terstruktur situs dalam satu `@graph`. */
export function getSiteJsonLd() {
  const business = getLocalBusiness()
  return {
    "@context": "https://schema.org",
    "@graph": business ? [getWebSite(), business] : [getWebSite()],
  }
}

/** URL absolut dari alamat relatif, mis. `/artikel/x` → `https://.../artikel/x`. */
function absoluteUrl(path: string): string {
  return `${SITE_URL}${path}`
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
  const url = absoluteUrl(articlePath(article.slug))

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
        inLanguage: "id-ID",
        articleSection: article.category,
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
          { name: "Beranda", url: SITE_URL },
          { name: "Artikel", url: absoluteUrl("/artikel") },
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

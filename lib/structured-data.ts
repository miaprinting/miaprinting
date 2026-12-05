/**
 * Data terstruktur (schema.org, format JSON-LD) untuk mesin pencari.
 *
 * Dirender sekali di root layout lewat `<JsonLd>`, sehingga ada di SEMUA
 * halaman. Isinya dua entitas:
 *   - `WebSite`: membantu Google menampilkan nama situs "Mia Printing" di
 *     hasil pencarian.
 *   - `LocalBusiness`: nama, alamat, telepon, koordinat, dan jam buka toko,
 *     untuk SEO lokal (Google Maps, "percetakan terdekat").
 *
 * Semua data dibaca dari `lib/contact.ts` dan `lib/site.ts`. Hasilnya bisa
 * dicek di https://search.google.com/test/rich-results.
 */
import { CONTACT, instagramHref } from "@/lib/contact"
import { groupOpeningHours, SCHEMA_ORG_DAYS } from "@/lib/opening-hours"
import { OG_IMAGE, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site"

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

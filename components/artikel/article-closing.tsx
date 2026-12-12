/**
 * Penutup artikel: muka toko lagi, kali ini toko Mia Printing. Ajakannya
 * jadi papan nama, dan di balik kacanya ada tombol chat, ringkasan yang bisa
 * diteruskan, serta alamat dan jam buka.
 */
import Link from "next/link"
import { ArrowRight, Forward, MapPin, Navigation } from "@/components/icons"

import { glassButtonClass } from "@/components/artikel/styles"
import { WallSeams } from "@/components/artikel/wall-seams"
import { whatsappButtonClass } from "@/components/kontak/button-styles"
import { OpenStatus } from "@/components/kontak/open-status"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { articlePath, articleSummary, type Article } from "@/lib/articles"
import {
  CONTACT,
  directionsHref,
  formatAddress,
  whatsappHref,
} from "@/lib/contact"
import { localized } from "@/lib/i18n"
import { LOCATION_ID, PAGES } from "@/lib/navigation"
import { summarizeOpeningHours } from "@/lib/opening-hours"
import { orderTemplate } from "@/lib/order"
import { getServiceLine, serviceLineHref } from "@/lib/service-lines"
import { SITE_URL } from "@/lib/site"

const TEXT = localized({
  id: {
    ask: "Tanya harga",
    forward: "Teruskan ringkasannya",
    products: (line: string) => `Lihat produk ${line}`,
    facebook: "Bagikan ke Facebook",
    shop: (place: string) => `Toko kami di ${place}`,
    route: "Rute di Google Maps",
    map: "Lihat petanya",
  },
  en: {
    ask: "Ask for a price",
    forward: "Forward the summary",
    products: (line: string) => `See ${line} products`,
    facebook: "Share on Facebook",
    shop: (place: string) => `Our shop in ${place}`,
    route: "Directions on Google Maps",
    map: "See the map",
  },
  ms: {
    ask: "Tanya harga",
    forward: "Kongsi ringkasannya",
    products: (line: string) => `Lihat produk ${line}`,
    facebook: "Kongsi ke Facebook",
    shop: (place: string) => `Kedai kami di ${place}`,
    route: "Arah di Google Maps",
    map: "Lihat peta",
  },
  zh: {
    ask: "询价",
    forward: "转发摘要",
    products: (line: string) => `查看${line}产品`,
    facebook: "分享到 Facebook",
    shop: (place: string) => `我们位于 ${place} 的门店`,
    route: "在 Google 地图中查看路线",
    map: "查看地图",
  },
  ja: {
    ask: "見積もりを依頼",
    forward: "要約を転送する",
    products: (line: string) => `${line}の製品を見る`,
    facebook: "Facebookでシェア",
    shop: (place: string) => `${place}の店舗`,
    route: "Googleマップで経路を見る",
    map: "地図を見る",
  },
  ko: {
    ask: "가격 문의",
    forward: "요약 전달하기",
    products: (line: string) => `${line} 제품 보기`,
    facebook: "Facebook에 공유",
    shop: (place: string) => `${place} 매장`,
    route: "Google 지도에서 길찾기",
    map: "지도 보기",
  },
})

const textLinkClass =
  "inline-flex items-center gap-1.5 rounded-sm font-medium underline decoration-current/35 underline-offset-4 transition-colors outline-none hover:decoration-current focus-visible:ring-3 focus-visible:ring-cyan-600/45 dark:focus-visible:ring-cyan-300/45 [&_svg]:size-4"

export function ArticleClosing({ article }: { article: Article }) {
  const { cta, locale } = article
  const text = TEXT[locale]
  const { address, area, openingHours } = CONTACT
  const line = getServiceLine(article.line)
  const url = `${SITE_URL}${articlePath(article)}`
  const routeHref = directionsHref()

  return (
    <section aria-labelledby="ajakan-judul" className="relative mt-24 sm:mt-32">
      <div className="wall">
        <WallSeams />
        <div className="mx-auto w-full max-w-6xl px-4 pt-16 sm:px-6 sm:pt-20">
          <h2
            id="ajakan-judul"
            className="sign max-w-4xl text-[clamp(2rem,5.4vw,4rem)] leading-[1.08] text-balance"
          >
            {cta.title}
          </h2>

          <div className="storefront mt-9 grid rounded-t-3xl border-b-0 sm:mt-12 lg:grid-cols-[1.15fr_1fr]">
            <div className="pane flex flex-col items-start p-5 sm:p-8">
              <p className="max-w-md text-lg leading-relaxed text-pretty">
                {cta.text}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={whatsappHref(orderTemplate(article.order, locale))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={whatsappButtonClass}
                >
                  <WhatsAppIcon className="size-5" />
                  {text.ask}
                </a>
                {/* Link WhatsApp tanpa nomor: pembaca memilih sendiri
                    penerimanya, mis. atasan atau rekan usaha. */}
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(articleSummary(article))}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={glassButtonClass}
                >
                  <Forward aria-hidden />
                  {text.forward}
                </a>
              </div>
              {cta.note && (
                <p className="pane-muted mt-3 text-[0.9375rem]">{cta.note}</p>
              )}
              <p className="mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-8 text-[0.9375rem]">
                <Link
                  href={serviceLineHref(line.id, locale)}
                  className={textLinkClass}
                >
                  {text.products(line.name[locale])}
                  <ArrowRight aria-hidden />
                </Link>
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={textLinkClass}
                >
                  {text.facebook}
                </a>
              </p>
            </div>

            <div
              id={LOCATION_ID[locale]}
              className="pane flex scroll-mt-28 flex-col items-start border-t p-5 sm:p-8 lg:border-t-0 lg:border-l"
            >
              <h3 className="font-heading text-xl leading-snug font-bold tracking-tight">
                {text.shop(area ?? address?.city ?? "Tangerang")}
              </h3>
              <p className="mt-2.5 leading-relaxed text-pretty">{cta.visit}</p>
              {address && (
                <p className="pane-muted mt-4 text-[0.9375rem] leading-relaxed text-pretty">
                  {formatAddress(address)}
                </p>
              )}
              {openingHours && (
                <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.9375rem]">
                  <OpenStatus className="border-foreground/15 bg-foreground/5" />
                  {summarizeOpeningHours(openingHours.days, locale)}
                </p>
              )}
              <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[0.9375rem]">
                {routeHref && (
                  <a
                    href={routeHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={textLinkClass}
                  >
                    <Navigation aria-hidden />
                    {text.route}
                  </a>
                )}
                <Link
                  href={`${PAGES.contact[locale]}#${LOCATION_ID[locale]}`}
                  className={textLinkClass}
                >
                  <MapPin aria-hidden />
                  {text.map}
                </Link>
              </p>
            </div>
          </div>
        </div>
        <div aria-hidden className="pavement" />
      </div>
      <div aria-hidden className="spill" />
    </section>
  )
}

/**
 * Bagian "Musim cetak" di Beranda (dari Konsep C "Etalase Karya"): momen
 * yang sedang berlangsung dan yang akan datang, masing-masing dengan tombol
 * WhatsApp berisi nama momennya. Data dari `lib/seasons.ts`.
 *
 * Momen yang masa pesannya sedang berjalan ditandai "Sedang musim". Batas
 * pesan hanya tampil bila sudah diisi di `lib/seasons.ts`.
 */
import type { ComponentProps } from "react"

import { SectionHeading } from "@/components/beranda/section-heading"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { whatsappHref, whatsappMessage } from "@/lib/contact"
import { localized, type Locale } from "@/lib/i18n"
import type { Season, upcomingSeasons } from "@/lib/seasons"
import { cn } from "@/lib/utils"

const TEXT = localized({
  id: {
    eyebrow: "Musim cetak",
    title: "Pesan sebelum ramai",
    description:
      "Momen yang membuat banyak orang mencetak. Pesan lebih awal agar desain dan produksinya tidak terburu-buru.",
    now: "Sedang musim",
    audience: "Untuk",
    deadline: (date: string) => `Pesan paling lambat ${date}`,
    order: "Pesan",
    orderLabel: (title: string) => `Pesan untuk ${title} lewat WhatsApp`,
    message: (season: Season) => ({
      opening: `saya mau pesan untuk ${season.title.id.toLowerCase()}.`,
      fields: ["Produk:", "Jumlah:", "Dibutuhkan tanggal:"],
    }),
  },
  en: {
    eyebrow: "Busy seasons",
    title: "Order before the rush",
    description:
      "Times of year when many people print. Order early so the design and production are not rushed.",
    now: "In season now",
    audience: "For",
    deadline: (date: string) => `Order by ${date}`,
    order: "Order",
    orderLabel: (title: string) => `Order for ${title} on WhatsApp`,
    // Nama momennya ditulis di baris sendiri, supaya huruf besarnya tetap.
    message: (season: Season) => ({
      opening: "I would like to order for an upcoming season.",
      fields: [
        `Season: ${season.title.en}`,
        "Product:",
        "Quantity:",
        "Needed by:",
      ],
    }),
  },
  ms: {
    eyebrow: "Musim cetak",
    title: "Tempah sebelum sibuk",
    description:
      "Masa yang membuatkan ramai orang mencetak. Tempah lebih awal supaya reka bentuk dan pengeluarannya tidak tergesa-gesa.",
    now: "Sedang musim",
    audience: "Untuk",
    deadline: (date: string) => `Tempah selewat-lewatnya ${date}`,
    order: "Tempah",
    orderLabel: (title: string) => `Tempah untuk ${title} melalui WhatsApp`,
    message: (season: Season) => ({
      opening: `saya ingin menempah sempena ${season.title.ms}.`,
      fields: ["Produk:", "Kuantiti:", "Diperlukan pada:"],
    }),
  },
  zh: {
    eyebrow: "印刷旺季",
    title: "赶在旺季前下单",
    description: "这些时候很多人都要印刷。提早下单，设计和生产都不必赶工。",
    now: "正值旺季",
    audience: "适合",
    deadline: (date: string) => `最晚 ${date} 前下单`,
    order: "下单",
    orderLabel: (title: string) => `通过 WhatsApp 为${title}下单`,
    message: (season: Season) => ({
      opening: `我想为“${season.title.zh}”下单。`,
      fields: ["产品:", "数量:", "需要日期:"],
    }),
  },
  ja: {
    eyebrow: "印刷の繁忙期",
    title: "混み合う前にご注文を",
    description:
      "印刷のご注文が集中する時期です。デザインや制作に余裕を持てるよう、早めにご注文ください。",
    now: "繁忙期",
    audience: "対象",
    deadline: (date: string) => `${date}までにご注文ください`,
    order: "注文する",
    orderLabel: (title: string) => `${title}に向けてWhatsAppで注文`,
    message: (season: Season) => ({
      opening: `「${season.title.ja}」に向けて注文したいです。`,
      fields: ["製品:", "数量:", "必要な日:"],
    }),
  },
  ko: {
    eyebrow: "인쇄 성수기",
    title: "붐비기 전에 주문하세요",
    description:
      "인쇄 주문이 몰리는 시기입니다. 디자인과 제작을 서두르지 않도록 미리 주문하세요.",
    now: "지금 성수기",
    audience: "대상",
    deadline: (date: string) => `${date}까지 주문`,
    order: "주문하기",
    orderLabel: (title: string) => `WhatsApp으로 ${title} 주문`,
    message: (season: Season) => ({
      opening: `'${season.title.ko}' 시즌에 맞춰 주문하고 싶습니다.`,
      fields: ["제품:", "수량:", "필요한 날짜:"],
    }),
  },
})

/**
 * @param locale - Bahasa halaman.
 * @param seasons - Hasil `upcomingSeasons()`; dihitung oleh halaman agar
 *   tanggal acuannya jelas (lihat `revalidate` di halaman Beranda).
 */
export function SeasonCalendar({
  locale,
  seasons,
  className,
  ...props
}: ComponentProps<"section"> & {
  locale: Locale
  seasons: ReturnType<typeof upcomingSeasons>
}) {
  if (seasons.length === 0) return null
  const text = TEXT[locale]

  return (
    <section
      aria-labelledby="musim-judul"
      className={cn("py-16 sm:py-24", className)}
      {...props}
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <SectionHeading
          id="musim-judul"
          eyebrow={text.eyebrow}
          title={text.title}
          description={text.description}
        />
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {seasons.map((season) => (
            <li
              key={season.id}
              className={cn(
                "flex flex-col rounded-3xl border p-6",
                season.isNow
                  ? "border-yellow-300 bg-yellow-50"
                  : "border-neutral-200 bg-white"
              )}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-sm text-neutral-600">
                  {season.when[locale]}
                </span>
                {season.isNow && (
                  <span className="rounded-full bg-yellow-300 px-2.5 py-0.5 text-xs font-semibold text-neutral-950">
                    {text.now}
                  </span>
                )}
              </div>
              <h3 className="mt-4 font-heading text-xl font-bold tracking-tight text-balance">
                {season.title[locale]}
              </h3>
              <p className="mt-2 text-[0.9375rem] text-pretty text-neutral-700">
                {season.products[locale]}
              </p>
              <p className="mt-1 text-sm text-neutral-500">
                {text.audience}: {season.audience[locale]}
              </p>
              {season.note && (
                <p className="mt-3 text-sm font-semibold text-fuchsia-700">
                  {season.note[locale]}
                </p>
              )}
              {season.deadline && (
                <p className="mt-3 text-sm font-medium text-neutral-900">
                  {text.deadline(season.deadline[locale])}
                </p>
              )}
              {/* `mt-auto` meratakan tombol di dasar kartu; `pt-6` menjaga
                  jarak minimum dari teks di atasnya. */}
              <div className="mt-auto pt-6">
                <a
                  href={whatsappHref(
                    whatsappMessage(locale, (lang) => TEXT[lang].message(season))
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={text.orderLabel(season.title[locale])}
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-neutral-900 px-4 text-sm font-semibold text-white transition-colors outline-none hover:bg-neutral-700 focus-visible:ring-3 focus-visible:ring-neutral-400"
                >
                  <WhatsAppIcon className="size-4 text-[#25D366]" />
                  {text.order}
                </a>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

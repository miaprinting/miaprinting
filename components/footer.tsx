/**
 * Footer — bagian paling bawah di setiap halaman.
 *
 * Berlatar gelap dengan dua cahaya warna samar di belakang kartu kaca
 * (glassmorphism), senada dengan Navbar. Isinya: brand, navigasi, lini
 * layanan, kontak, dan hak cipta.
 */
import type { ComponentProps } from "react"
import Image, { type StaticImageData } from "next/image"
import Link from "next/link"
import { Clock, Mail, MapPin, Phone } from "@/components/icons"

import { CONTACT, formatAddress } from "@/lib/contact"
import {
  HTML_LANG,
  LANGUAGE_NAME,
  LOCALES,
  localized,
  type Locale,
} from "@/lib/i18n"
import { NAV_ITEMS, PAGES } from "@/lib/navigation"
import { summarizeOpeningHours } from "@/lib/opening-hours"
import { SERVICE_LINES, serviceLineHref } from "@/lib/service-lines"
import { cn } from "@/lib/utils"
import logoLatarGelap from "@/public/logo-mia-printing-latar-gelap.svg"

/**
 * Logo lengkap (dengan tagline) untuk latar gelap. Impor `.svg` bertipe
 * `any` di Next.js, jadi tipenya ditegaskan di sini.
 */
const LOGO: StaticImageData = logoLatarGelap

const TEXT = localized({
  id: {
    tagline:
      "Satu tempat untuk semua kebutuhan cetak Anda, untuk perusahaan maupun personal.",
    footerNav: "Navigasi footer",
    nav: "Navigasi",
    services: "Layanan",
    contact: "Kontak",
    address: "Alamat",
    hours: "Jam buka",
    noAddress: "Alamat belum diisi",
    noWhatsapp: "Nomor WhatsApp belum diisi",
    noEmail: "Email belum diisi",
    noHours: "Jam buka belum diisi",
    rights: "Hak cipta dilindungi.",
    languages: "Bahasa",
  },
  en: {
    tagline:
      "One place for all your printing needs, for companies and individuals.",
    footerNav: "Footer navigation",
    nav: "Navigation",
    services: "Services",
    contact: "Contact",
    address: "Address",
    hours: "Opening hours",
    noAddress: "Address not yet added",
    noWhatsapp: "WhatsApp number not yet added",
    noEmail: "Email not yet added",
    noHours: "Opening hours not yet added",
    rights: "All rights reserved.",
    languages: "Languages",
  },
  ms: {
    tagline:
      "Satu tempat untuk semua keperluan cetakan anda, untuk syarikat mahupun individu.",
    footerNav: "Navigasi kaki halaman",
    nav: "Navigasi",
    services: "Perkhidmatan",
    contact: "Hubungi",
    address: "Alamat",
    hours: "Waktu operasi",
    noAddress: "Alamat belum diisi",
    noWhatsapp: "Nombor WhatsApp belum diisi",
    noEmail: "E-mel belum diisi",
    noHours: "Waktu operasi belum diisi",
    rights: "Hak cipta terpelihara.",
    languages: "Bahasa",
  },
  zh: {
    tagline: "一站式满足企业和个人的各种印刷需求。",
    footerNav: "页脚导航",
    nav: "导航",
    services: "服务",
    contact: "联系方式",
    address: "地址",
    hours: "营业时间",
    noAddress: "地址尚未填写",
    noWhatsapp: "WhatsApp 号码尚未填写",
    noEmail: "电子邮箱尚未填写",
    noHours: "营业时间尚未填写",
    rights: "版权所有。",
    languages: "语言",
  },
  ja: {
    tagline: "企業のお客様にも個人のお客様にも、印刷のことならまとめてお任せください。",
    footerNav: "フッターナビゲーション",
    nav: "ナビゲーション",
    services: "サービス",
    contact: "お問い合わせ",
    address: "住所",
    hours: "営業時間",
    noAddress: "住所は未登録です",
    noWhatsapp: "WhatsApp番号は未登録です",
    noEmail: "メールアドレスは未登録です",
    noHours: "営業時間は未登録です",
    rights: "All rights reserved.",
    languages: "言語",
  },
  ko: {
    tagline: "기업과 개인의 모든 인쇄를 한곳에서 해결하세요.",
    footerNav: "푸터 메뉴",
    nav: "메뉴",
    services: "서비스",
    contact: "연락처",
    address: "주소",
    hours: "영업시간",
    noAddress: "주소가 아직 등록되지 않았습니다",
    noWhatsapp: "WhatsApp 번호가 아직 등록되지 않았습니다",
    noEmail: "이메일이 아직 등록되지 않았습니다",
    noHours: "영업시간이 아직 등록되지 않았습니다",
    rights: "All rights reserved.",
    languages: "언어",
  },
})

/**
 * Data kontak yang tampil di kolom Kontak.
 *
 * Diambil dari `lib/contact.ts`, sumber yang sama dengan halaman Kontak,
 * agar alamat, nomor, dan jam buka selalu identik di seluruh situs. Data
 * yang belum diisi di sana tampil sebagai "... belum diisi".
 */
function getContacts(locale: Locale) {
  const text = TEXT[locale]
  return [
    {
      icon: MapPin,
      label: text.address,
      value: CONTACT.address ? formatAddress(CONTACT.address) : text.noAddress,
    },
    {
      icon: Phone,
      label: "WhatsApp",
      value: CONTACT.whatsapp?.display ?? text.noWhatsapp,
    },
    { icon: Mail, label: "Email", value: CONTACT.email ?? text.noEmail },
    {
      icon: Clock,
      label: text.hours,
      value: CONTACT.openingHours
        ? summarizeOpeningHours(CONTACT.openingHours.days, locale)
        : text.noHours,
    },
  ]
}

/** Gaya link di footer: abu-abu, menjadi putih saat di-hover. */
const linkClass =
  "rounded-sm text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"

/**
 * Komponen Footer.
 *
 * Menerima semua props bawaan elemen `<footer>`; `className` dari luar
 * digabung dengan class default melalui `cn()`.
 *
 * @param locale - Bahasa halaman.
 */
export function Footer({
  locale,
  className,
  ...props
}: ComponentProps<"footer"> & { locale: Locale }) {
  // Dihitung saat halaman dirender (saat build untuk halaman statis).
  const year = new Date().getFullYear()
  const text = TEXT[locale]

  return (
    <footer
      className={cn(
        // `dark`: memakai token warna mode gelap, sehingga footer tampil
        // sama di halaman terang maupun gelap. `isolate` + `overflow-hidden`
        // menahan cahaya dekoratif tetap di dalam footer.
        "dark relative isolate overflow-hidden bg-background text-foreground",
        className
      )}
      {...props}
    >
      {/* Cahaya dekoratif (cyan & magenta, warna tinta cetak) yang tampak
          samar di balik kartu kaca. */}
      <div
        aria-hidden
        className="absolute -top-32 left-[10%] -z-10 size-96 rounded-full bg-cyan-500/15 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute right-[10%] -bottom-40 -z-10 size-96 rounded-full bg-fuchsia-500/15 blur-3xl"
      />

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        {/* Kartu kaca. */}
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-md sm:p-10">
          {/* Di bawah `lg`: brand & kontak selebar penuh, navigasi & layanan
              berdampingan. Mulai `lg`: 4 kolom sejajar (kolom brand & kontak
              sedikit lebih lebar). */}
          <div className="grid grid-cols-2 gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
            <div className="col-span-2 max-w-xs lg:col-span-1">
              <Link
                href={PAGES.home[locale]}
                className="inline-block rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <Image src={LOGO} alt="Mia Printing" className="h-20 w-auto" />
              </Link>
              <p className="mt-4 text-sm text-pretty text-muted-foreground">
                {text.tagline}
              </p>
            </div>

            <nav aria-label={text.footerNav}>
              <h2 className="text-sm font-semibold">{text.nav}</h2>
              <ul className="mt-4 flex flex-col gap-3 text-sm">
                {NAV_ITEMS.map((item) => (
                  <li key={item.page}>
                    <Link href={PAGES[item.page][locale]} className={linkClass}>
                      {item.label[locale]}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h2 className="text-sm font-semibold">{text.services}</h2>
              <ul className="mt-4 flex flex-col gap-3 text-sm">
                {/* Tiap lini membuka bagiannya di halaman Produk. */}
                {SERVICE_LINES.map((line) => (
                  <li key={line.id}>
                    <Link
                      href={serviceLineHref(line.id, locale)}
                      className={linkClass}
                    >
                      {line.name[locale]}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 lg:col-span-1">
              <h2 className="text-sm font-semibold">{text.contact}</h2>
              <ul className="mt-4 flex flex-col gap-3 text-sm text-muted-foreground">
                {getContacts(locale).map(({ icon: Icon, label, value }) => (
                  <li key={label} className="flex items-start gap-3">
                    <Icon aria-hidden className="mt-0.5 size-4 shrink-0" />
                    <span>
                      {/* Label hanya untuk screen reader; ikon sudah
                          mewakilinya secara visual. */}
                      <span className="sr-only">{label}: </span>
                      {value}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {year} Mia Printing. {text.rights}{" "}
              {/* Kredit yang diwajibkan lisensi ikon (lihat components/icons.tsx). */}
              <a
                href="https://www.flaticon.com/uicons"
                target="_blank"
                rel="noopener noreferrer"
                lang="en"
                className={linkClass}
              >
                Uicons by Flaticon
              </a>
            </p>
            {/* Beranda setiap bahasa, dengan nama bahasanya sendiri. Tautan
                biasa yang bisa dirayapi mesin pencari, melengkapi pilihan
                bahasa di Navbar. */}
            <nav aria-label={text.languages}>
              <ul className="flex flex-wrap gap-x-4 gap-y-2">
                {LOCALES.map((target) => (
                  <li key={target}>
                    <a
                      href={PAGES.home[target]}
                      hrefLang={HTML_LANG[target]}
                      lang={HTML_LANG[target]}
                      aria-current={target === locale ? "true" : undefined}
                      className={cn(linkClass, "aria-[current=true]:text-foreground")}
                    >
                      {LANGUAGE_NAME[target]}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  )
}

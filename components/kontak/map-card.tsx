"use client"

/**
 * Kartu lokasi toko (diambil dari Konsep C): peta Google Maps, alamat,
 * patokan, dan tombol rute.
 *
 * Peta Google Maps (dari `CONTACT.maps.embedUrl`) disematkan dengan
 * `loading="lazy"`, jadi browser baru memuatnya saat pengunjung menggulir
 * mendekati bagian ini — awal halaman tetap ringan. Rincian alamat diletakkan
 * di bawah peta (tidak menutupinya) agar logo Google, tombol zoom, dan
 * atribusi peta tetap terlihat.
 *
 * Selama kode sematan peta belum diisi, yang tampil ilustrasi peta ringan.
 *
 * Client Component karena menyimpan status "alamat tersalin".
 */
import { useState } from "react"
import { Check, Copy, ExternalLink, Navigation } from "@/components/icons"

import {
  ghostButtonClass,
  glassButtonClass,
} from "@/components/kontak/button-styles"
import { useLocale } from "@/components/locale-provider"
import {
  CONTACT,
  directionsHref,
  formatAddress,
  mapEmbedUrl,
} from "@/lib/contact"
import { localized } from "@/lib/i18n"
import { cn } from "@/lib/utils"

const TEXT = localized({
  id: {
    landmark: "Patokan",
    parking: "Parkir",
    map: (name: string) => `Peta lokasi ${name} di Google Maps`,
    noAddress: "Alamat belum diisi",
    route: "Rute di Google Maps",
    google: "Lihat lokasi di Google",
    copied: "Alamat tersalin",
    copy: "Salin alamat",
  },
  en: {
    landmark: "Landmark",
    parking: "Parking",
    map: (name: string) => `Map of ${name} on Google Maps`,
    noAddress: "Address not yet added",
    route: "Directions on Google Maps",
    google: "View on Google",
    copied: "Address copied",
    copy: "Copy address",
  },
  ms: {
    landmark: "Mercu tanda",
    parking: "Tempat letak kereta",
    map: (name: string) => `Peta lokasi ${name} di Google Maps`,
    noAddress: "Alamat belum diisi",
    route: "Arah di Google Maps",
    google: "Lihat lokasi di Google",
    copied: "Alamat disalin",
    copy: "Salin alamat",
  },
  zh: {
    landmark: "地标",
    parking: "停车",
    map: (name: string) => `${name} 在 Google 地图上的位置`,
    noAddress: "地址尚未填写",
    route: "在 Google 地图中查看路线",
    google: "在 Google 上查看位置",
    copied: "地址已复制",
    copy: "复制地址",
  },
  ja: {
    landmark: "目印",
    parking: "駐車場",
    map: (name: string) => `Googleマップで見る${name}の地図`,
    noAddress: "住所は未登録です",
    route: "Googleマップで経路を見る",
    google: "Googleで場所を見る",
    copied: "住所をコピーしました",
    copy: "住所をコピー",
  },
  ko: {
    landmark: "랜드마크",
    parking: "주차",
    map: (name: string) => `Google 지도의 ${name} 위치`,
    noAddress: "주소가 아직 등록되지 않았습니다",
    route: "Google 지도에서 길찾기",
    google: "Google에서 위치 보기",
    copied: "주소를 복사했습니다",
    copy: "주소 복사",
  },
})

/**
 * @param className - Class tambahan untuk kartu.
 */
export function MapCard({ className }: { className?: string }) {
  const [copied, setCopied] = useState(false)
  const locale = useLocale()
  const text = TEXT[locale]

  const { name, landmark, parking, maps } = CONTACT
  const address = CONTACT.address ? formatAddress(CONTACT.address) : null
  const embedSrc = mapEmbedUrl(locale)
  const routeHref = directionsHref()
  const notes = [
    landmark && `${text.landmark}: ${landmark[locale]}`,
    parking && `${text.parking}: ${parking[locale]}`,
  ]
    .filter(Boolean)
    .join(" · ")

  /** Salin alamat ke clipboard, lalu tampilkan "Alamat tersalin" selama 2 detik. */
  async function copyAddress() {
    if (!address) return
    try {
      await navigator.clipboard.writeText(address)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard tidak tersedia (mis. bukan HTTPS); alamat tetap bisa
      // disalin manual dari teks di kartu.
    }
  }

  return (
    <article
      className={cn(
        "flex flex-col rounded-3xl border border-white/10 bg-white/5 p-3 backdrop-blur-md",
        className
      )}
    >
      {/* Area peta. `isolate` + `overflow-clip`: ilustrasi ber-z-index
          negatif tetap di dalam kotak dan tidak membuatnya ter-scroll. */}
      <div className="relative isolate h-72 overflow-clip rounded-2xl bg-[#0f1112] sm:h-80 lg:h-96">
        {embedSrc ? (
          <iframe
            src={embedSrc}
            title={text.map(name)}
            loading="lazy"
            // Sama dengan kode sematan bawaan Google Maps.
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="absolute inset-0 size-full border-0"
          />
        ) : (
          <MapIllustration label={name} />
        )}
      </div>

      {/* Rincian alamat & tombol, di bawah peta. */}
      <div className="flex flex-col gap-4 px-3 pt-5 pb-3 sm:px-4">
        <div>
          <h3 className="font-heading text-xl font-bold">{name}</h3>
          <p className="mt-2 font-medium text-pretty">
            {address ?? text.noAddress}
          </p>
          {notes && (
            <p className="mt-1 text-sm text-pretty text-muted-foreground">
              {notes}
            </p>
          )}
        </div>

        {(routeHref || maps.url || address) && (
          <div className="flex flex-wrap gap-2">
            {routeHref && (
              <a
                href={routeHref}
                target="_blank"
                rel="noopener noreferrer"
                className={glassButtonClass}
              >
                <Navigation aria-hidden />
                {text.route}
              </a>
            )}
            {maps.url && (
              <a
                href={maps.url}
                target="_blank"
                rel="noopener noreferrer"
                // Jadi tombol utama selama tombol rute belum tersedia.
                className={routeHref ? ghostButtonClass : glassButtonClass}
              >
                <ExternalLink aria-hidden />
                {text.google}
              </a>
            )}
            {address && (
              <button
                type="button"
                onClick={copyAddress}
                className={ghostButtonClass}
              >
                {copied ? <Check aria-hidden /> : <Copy aria-hidden />}
                {copied ? text.copied : text.copy}
              </button>
            )}
          </div>
        )}

        {/* Mengumumkan hasil salin kepada pengguna screen reader. */}
        <p aria-live="polite" className="sr-only">
          {copied ? text.copied : ""}
        </p>
      </div>
    </article>
  )
}

/**
 * Ilustrasi peta ringan (dekoratif), dipakai selama kode sematan Google Maps
 * belum diisi: kisi jalan, taman, dan penanda lokasi berlabel nama toko.
 */
function MapIllustration({ label }: { label: string }) {
  return (
    <div
      aria-hidden
      className="absolute inset-0 -z-10"
      style={{
        backgroundImage:
          "linear-gradient(rgb(255 255 255 / 0.035) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / 0.035) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }}
    >
      {/* Jalan kecil */}
      <span className="absolute top-[20%] -left-[5%] h-1.5 w-[110%] rotate-3 rounded bg-[#1d2022]" />
      <span className="absolute -top-[10%] left-[16%] h-[120%] w-1.5 rotate-[8deg] rounded bg-[#1d2022]" />
      <span className="absolute -top-[10%] left-[80%] h-[120%] w-2 -rotate-[4deg] rounded bg-[#1d2022]" />
      {/* Jalan besar */}
      <span className="absolute top-[58%] -left-[5%] h-4 w-[110%] -rotate-[5deg] rounded bg-[#2a2d2f]" />
      <span className="absolute -top-[10%] left-[52%] h-[120%] w-3.5 rotate-[12deg] rounded bg-[#2a2d2f]" />
      {/* Taman */}
      <span className="absolute top-[8%] left-[62%] h-24 w-44 rounded-[2.5rem] border border-green-400/15 bg-green-400/10" />
      {/* Penanda lokasi */}
      <span className="absolute top-[52%] left-1/2 flex -translate-x-1/2 -translate-y-full flex-col items-center gap-1.5">
        <span className="rounded-full bg-white px-3 py-1 text-[0.8125rem] font-semibold whitespace-nowrap text-neutral-950 shadow-lg shadow-black/40">
          {label}
        </span>
        <span className="size-[18px] rounded-full border-[3px] border-white bg-fuchsia-400 ring-8 ring-fuchsia-400/20" />
      </span>
    </div>
  )
}

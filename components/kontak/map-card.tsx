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
import { Check, Copy, ExternalLink, Navigation } from "lucide-react"

import {
  ghostButtonClass,
  glassButtonClass,
} from "@/components/kontak/button-styles"
import { CONTACT, directionsHref, formatAddress } from "@/lib/contact"
import { cn } from "@/lib/utils"

/**
 * @param className - Class tambahan untuk kartu.
 */
export function MapCard({ className }: { className?: string }) {
  const [copied, setCopied] = useState(false)

  const { name, landmark, parking, maps } = CONTACT
  const address = CONTACT.address ? formatAddress(CONTACT.address) : null
  const embedSrc = maps.embedUrl
  const routeHref = directionsHref()
  const notes = [
    landmark && `Patokan: ${landmark}`,
    parking && `Parkir: ${parking}`,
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
            title={`Peta lokasi ${name} di Google Maps`}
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
            {address ?? "Alamat belum diisi"}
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
                Rute di Google Maps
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
                Lihat lokasi di Google
              </a>
            )}
            {address && (
              <button
                type="button"
                onClick={copyAddress}
                className={ghostButtonClass}
              >
                {copied ? <Check aria-hidden /> : <Copy aria-hidden />}
                {copied ? "Alamat tersalin" : "Salin alamat"}
              </button>
            )}
          </div>
        )}

        {/* Mengumumkan hasil salin kepada pengguna screen reader. */}
        <p aria-live="polite" className="sr-only">
          {copied ? "Alamat tersalin" : ""}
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

"use client"

/**
 * Kartu lokasi toko (diambil dari Konsep C): peta, alamat, patokan, dan
 * tombol rute.
 *
 * Embed Google Maps cukup berat untuk dimuat di awal (bisa menambah ratusan
 * KB), jadi yang tampil pertama adalah ilustrasi peta ringan. Peta asli baru
 * dimuat saat pengunjung menekan "Muat peta interaktif", dan tombol itu hanya
 * muncul bila `CONTACT.maps.embedUrl` sudah diisi.
 *
 * Client Component karena menyimpan state peta dan status "alamat tersalin".
 */
import { useState } from "react"
import { Check, Copy, Map as MapIcon, Navigation } from "lucide-react"

import {
  ghostButtonClass,
  glassButtonClass,
} from "@/components/kontak/button-styles"
import { CONTACT, formatAddress, mapsHref } from "@/lib/contact"
import { cn } from "@/lib/utils"

/**
 * @param className - Class tambahan untuk kartu.
 */
export function MapCard({ className }: { className?: string }) {
  const [mapLoaded, setMapLoaded] = useState(false)
  const [copied, setCopied] = useState(false)

  const { name, landmark, parking, maps } = CONTACT
  const address = CONTACT.address ? formatAddress(CONTACT.address) : null
  const routeHref = mapsHref()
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
        // `isolate`: peta/ilustrasi ber-z-index negatif tetap di dalam kartu.
        // `overflow-clip` (bukan `hidden`) agar ilustrasi yang melebar tidak
        // bisa membuat kartu ter-scroll ke samping.
        "relative isolate flex min-h-[26rem] flex-col justify-end overflow-clip rounded-3xl border border-white/10 p-3 sm:min-h-[30rem] sm:p-4",
        className
      )}
    >
      {mapLoaded && maps.embedUrl ? (
        <iframe
          src={maps.embedUrl}
          title={`Peta lokasi ${name}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="absolute inset-0 -z-10 size-full border-0"
        />
      ) : (
        <MapIllustration label={name} />
      )}

      {maps.embedUrl && !mapLoaded && (
        <button
          type="button"
          onClick={() => setMapLoaded(true)}
          className={cn(
            glassButtonClass,
            "absolute top-4 right-4 h-10 bg-black/40 text-sm hover:bg-black/60"
          )}
        >
          <MapIcon aria-hidden />
          Muat peta interaktif
        </button>
      )}

      {/* Kartu kaca berisi alamat, di atas peta. */}
      <div className="rounded-2xl border border-white/10 bg-background/85 p-5 backdrop-blur-md sm:max-w-xl">
        <h3 className="font-heading text-xl font-bold">{name}</h3>
        <p className="mt-2 font-medium text-pretty">
          {address ?? "Alamat belum diisi"}
        </p>
        {notes && (
          <p className="mt-1 text-sm text-pretty text-muted-foreground">
            {notes}
          </p>
        )}

        {(routeHref || address) && (
          <div className="mt-4 flex flex-wrap gap-2">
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
 * Ilustrasi peta ringan (dekoratif) yang tampil sebelum peta asli dimuat:
 * kisi jalan, taman, dan penanda lokasi berlabel nama toko.
 */
function MapIllustration({ label }: { label: string }) {
  return (
    <div
      aria-hidden
      className="absolute inset-0 -z-10 bg-[#0f1112]"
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
      <span className="absolute top-[42%] -left-[5%] h-4 w-[110%] -rotate-[5deg] rounded bg-[#2a2d2f]" />
      <span className="absolute -top-[10%] left-[52%] h-[120%] w-3.5 rotate-[12deg] rounded bg-[#2a2d2f]" />
      {/* Taman */}
      <span className="absolute top-[8%] left-[62%] h-24 w-44 rounded-[2.5rem] border border-green-400/15 bg-green-400/10" />
      {/* Penanda lokasi */}
      <span className="absolute top-[34%] left-1/2 flex -translate-x-1/2 -translate-y-full flex-col items-center gap-1.5">
        <span className="rounded-full bg-white px-3 py-1 text-[0.8125rem] font-semibold whitespace-nowrap text-neutral-950 shadow-lg shadow-black/40">
          {label}
        </span>
        <span className="size-[18px] rounded-full border-[3px] border-white bg-fuchsia-400 ring-8 ring-fuchsia-400/20" />
      </span>
    </div>
  )
}

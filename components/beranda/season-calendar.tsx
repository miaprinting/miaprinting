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
import type { upcomingSeasons } from "@/lib/seasons"
import { cn } from "@/lib/utils"

/**
 * @param seasons - Hasil `upcomingSeasons()`; dihitung oleh halaman agar
 *   tanggal acuannya jelas (lihat `revalidate` di `app/page.tsx`).
 */
export function SeasonCalendar({
  seasons,
  className,
  ...props
}: ComponentProps<"section"> & {
  seasons: ReturnType<typeof upcomingSeasons>
}) {
  if (seasons.length === 0) return null

  return (
    <section
      aria-labelledby="musim-judul"
      className={cn("py-16 sm:py-24", className)}
      {...props}
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <SectionHeading
          id="musim-judul"
          eyebrow="Musim cetak"
          title="Pesan sebelum ramai"
          description="Momen yang membuat banyak orang mencetak. Pesan lebih awal agar desain dan produksinya tidak terburu-buru."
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
                  {season.when}
                </span>
                {season.isNow && (
                  <span className="rounded-full bg-yellow-300 px-2.5 py-0.5 text-xs font-semibold text-neutral-950">
                    Sedang musim
                  </span>
                )}
              </div>
              <h3 className="mt-4 font-heading text-xl font-bold tracking-tight text-balance">
                {season.title}
              </h3>
              <p className="mt-2 text-[0.9375rem] text-pretty text-neutral-700">
                {season.products}
              </p>
              <p className="mt-1 text-sm text-neutral-500">
                Untuk: {season.audience}
              </p>
              {season.note && (
                <p className="mt-3 text-sm font-semibold text-fuchsia-700">
                  {season.note}
                </p>
              )}
              {season.deadline && (
                <p className="mt-3 text-sm font-medium text-neutral-900">
                  Pesan paling lambat {season.deadline}
                </p>
              )}
              {/* `mt-auto` meratakan tombol di dasar kartu; `pt-6` menjaga
                  jarak minimum dari teks di atasnya. */}
              <div className="mt-auto pt-6">
                <a
                  href={whatsappHref(
                    whatsappMessage(
                      `saya mau pesan untuk ${season.title.toLowerCase()}.`,
                      ["Produk:", "Jumlah:", "Dibutuhkan tanggal:"]
                    )
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Pesan untuk ${season.title} lewat WhatsApp`}
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-neutral-900 px-4 text-sm font-semibold text-white transition-colors outline-none hover:bg-neutral-700 focus-visible:ring-3 focus-visible:ring-neutral-400"
                >
                  <WhatsAppIcon className="size-4 text-[#25D366]" />
                  Pesan
                </a>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

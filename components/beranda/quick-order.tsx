"use client"

/**
 * Pemesan cepat di hero Beranda: pilih produk, isi jumlah & ukuran, pilih
 * tanggal dibutuhkan, lalu kirim pesan WhatsApp yang sudah tersusun rapi.
 *
 * Melanjutkan pola pemilih keperluan di halaman Kontak (`IntentPicker`):
 * admin langsung menerima produk, jumlah, tanggal, dan status file tanpa
 * perlu bertanya ulang. Semua isian boleh kosong; baris yang kosong tetap
 * ada di pesan sebagai isian untuk pelanggan.
 *
 * Client Component karena menyimpan isian formulir di state. Daftar produk
 * dikirim dari server lewat `options` (hanya nama + contoh isian), jadi data
 * katalog dan fotonya tidak ikut masuk ke JavaScript browser.
 */
import { useId, useState } from "react"
import { ArrowRight, ChevronDown } from "lucide-react"

import { whatsappButtonClass } from "@/components/kontak/button-styles"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { whatsappHref, whatsappMessage } from "@/lib/contact"
import { cn } from "@/lib/utils"

/** Satu pilihan produk: nama dan contoh isian jumlah & ukuran. */
export type QuickOrderOption = { title: string; example: string }

/** Pilihan untuk produk di luar daftar. */
const OTHER = "Lainnya"

/** Gaya kolom isian di atas latar gelap. `text-base` mencegah zoom otomatis di iPhone. */
const inputClass =
  "mt-2 h-12 w-full rounded-xl border border-white/15 bg-white/10 px-4 text-base text-white outline-none transition-colors placeholder:text-white/40 hover:border-white/25 focus-visible:border-cyan-300 focus-visible:ring-3 focus-visible:ring-cyan-300/30"

/** Gaya pilihan berbentuk pil (radio asli disembunyikan). */
const chipClass =
  "inline-flex h-10 cursor-pointer items-center rounded-full border border-white/15 bg-white/5 px-3.5 text-sm font-medium text-white/85 transition-colors hover:bg-white/10 has-checked:border-cyan-300 has-checked:bg-cyan-300/15 has-checked:text-white has-focus-visible:ring-3 has-focus-visible:ring-cyan-300/40"

/** "2026-12-11" → "Jumat, 11 Desember 2026". */
function formatDate(value: string): string {
  const [year, month, day] = value.split("-").map(Number)
  if (!year || !month || !day) return ""
  return new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(year, month - 1, day))
}

/**
 * @param options - Produk yang bisa dipilih, urut tampil.
 * @param className - Class tambahan untuk kartu pembungkus.
 */
export function QuickOrder({
  options,
  className,
}: {
  options: QuickOrderOption[]
  className?: string
}) {
  const id = useId()
  const titles = [...options.map((option) => option.title), OTHER]
  const [product, setProduct] = useState(titles[0])
  const [amount, setAmount] = useState("")
  const [date, setDate] = useState("")
  const [hasFile, setHasFile] = useState(true)

  const selected = options.find((option) => option.title === product)
  const message = whatsappMessage("saya mau pesan cetak.", [
    `Produk: ${product === OTHER ? "" : product}`,
    `Jumlah & ukuran: ${amount.trim()}`,
    `Dibutuhkan tanggal: ${date ? formatDate(date) : ""}`,
    `File desain: ${hasFile ? "sudah ada" : "belum ada, perlu dibantu"}`,
  ])

  return (
    <div
      className={cn(
        "rounded-3xl border border-white/15 bg-neutral-950/60 p-5 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-7",
        className
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="font-heading text-xl font-bold text-white">
            Pesan cepat
          </h2>
          <p className="mt-1 text-sm text-white/65">
            Isi tiga hal, pesan WhatsApp tersusun otomatis.
          </p>
        </div>
        <span className="shrink-0 rounded-full bg-[#25D366]/15 px-2.5 py-1 text-xs font-semibold text-[#6ff29b]">
          ± 1 menit
        </span>
      </div>

      {/* 1. Produk. Radio asli disembunyikan agar tetap bisa dipilih dengan
          tombol panah dan dibacakan screen reader sebagai satu grup. */}
      <fieldset className="mt-6 min-w-0">
        <legend className="text-sm font-semibold text-white">
          1. Mau cetak apa?
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {titles.map((title) => (
            <label key={title} className={chipClass}>
              <input
                type="radio"
                name={`${id}-produk`}
                value={title}
                checked={title === product}
                onChange={() => setProduct(title)}
                className="sr-only"
              />
              {title}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-5 grid gap-4 sm:grid-cols-[1.35fr_1fr]">
        <div>
          <label
            htmlFor={`${id}-jumlah`}
            className="text-sm font-semibold text-white"
          >
            2. Jumlah & ukuran
          </label>
          <input
            id={`${id}-jumlah`}
            type="text"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            placeholder={
              selected ? selected.example : "Produk, ukuran, dan jumlah"
            }
            className={inputClass}
          />
        </div>
        <div>
          <label
            htmlFor={`${id}-tanggal`}
            className="text-sm font-semibold text-white"
          >
            3. Dibutuhkan tanggal
          </label>
          {/* `color-scheme: dark` agar ikon kalender bawaan browser terlihat. */}
          <input
            id={`${id}-tanggal`}
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
            className={cn(inputClass, "[color-scheme:dark]")}
          />
        </div>
      </div>

      <fieldset className="mt-5">
        <legend className="sr-only">File desain</legend>
        <div className="grid grid-cols-2 gap-1 rounded-full border border-white/15 bg-white/5 p-1 text-sm">
          {[
            { value: true, label: "File sudah ada" },
            { value: false, label: "Belum ada desain" },
          ].map((option) => (
            <label
              key={option.label}
              className="flex h-10 cursor-pointer items-center justify-center rounded-full text-white/70 transition-colors hover:text-white has-checked:bg-white has-checked:font-semibold has-checked:text-neutral-950 has-focus-visible:ring-3 has-focus-visible:ring-cyan-300/40"
            >
              <input
                type="radio"
                name={`${id}-file`}
                value={option.value ? "ada" : "belum"}
                checked={hasFile === option.value}
                onChange={() => setHasFile(option.value)}
                className="sr-only"
              />
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>

      {/* Pratinjau pesan, tertutup secara bawaan agar kartu tetap ringkas. */}
      <details className="group mt-5 rounded-2xl border border-white/10 bg-black/25">
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-2xl px-4 py-2.5 text-sm font-medium text-white/80 outline-none focus-visible:ring-3 focus-visible:ring-cyan-300/40 [&::-webkit-details-marker]:hidden">
          Lihat pesan yang akan terkirim
          <ChevronDown
            aria-hidden
            className="size-4 shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none"
          />
        </summary>
        <p className="px-4 pb-4 text-sm leading-relaxed whitespace-pre-line text-green-50">
          {message}
        </p>
      </details>

      <a
        href={whatsappHref(message)}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          whatsappButtonClass,
          "mt-5 h-13 w-full has-data-[icon=inline-end]:pr-6"
        )}
      >
        <WhatsAppIcon className="size-5" />
        Kirim ke WhatsApp
        <ArrowRight
          data-icon="inline-end"
          className="transition-transform group-hover/button:translate-x-0.5"
        />
      </a>
      <p className="mt-3 text-center text-xs text-white/55">
        Bertanya dulu tidak mengikat. Pesan masih bisa diubah sebelum dikirim.
      </p>
    </div>
  )
}

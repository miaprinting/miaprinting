/**
 * Blok penyusun isi artikel (dipakai di `content/artikel/*.tsx`).
 *
 * Isi artikel ditulis dengan komponen-komponen ini, bukan tag HTML biasa,
 * supaya gaya teks, jarak antarbagian, dan foto seragam di semua artikel.
 * Ukuran & warna teks dasar diatur oleh pembungkus isi di halaman artikel
 * (`app/artikel/[slug]/page.tsx`).
 */
import type { ReactNode } from "react"
import Image, { type StaticImageData } from "next/image"
import { CircleCheck, CircleMinus, ChevronDown, Clock } from "lucide-react"

import { MapCard } from "@/components/kontak/map-card"
import { OpenStatus } from "@/components/kontak/open-status"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { CONTACT, whatsappHref } from "@/lib/contact"
import { summarizeOpeningHours } from "@/lib/opening-hours"
import { cn } from "@/lib/utils"

/**
 * Lebar tampil foto di kolom isi artikel: ±750px mulai `lg` (kolom isi di
 * samping daftar isi), selebar layar di bawahnya.
 */
const BODY_IMAGE_SIZES = "(min-width: 1024px) 750px, 100vw"

/** Gaya teks bersama untuk paragraf & butir daftar: link dan teks tebal. */
const inlineText =
  "text-pretty [&_a]:font-medium [&_a]:text-foreground [&_a]:underline [&_a]:decoration-white/30 [&_a]:underline-offset-4 [&_a]:transition-colors [&_a:hover]:decoration-white [&_strong]:font-semibold [&_strong]:text-foreground"

/**
 * Judul bagian artikel. `id` dipakai daftar isi (harus sama dengan `toc`
 * di data artikel) dan bisa dibuka langsung lewat `#id`.
 */
export function H2({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2
      id={id}
      // `scroll-mt-28`: judul tidak tertutup Navbar saat dibuka lewat `#id`.
      className="mt-16 scroll-mt-28 font-heading text-2xl font-bold tracking-tight text-balance text-foreground first:mt-0 sm:text-3xl"
    >
      {children}
    </h2>
  )
}

/** Paragraf isi artikel. */
export function P({ children }: { children: ReactNode }) {
  return <p className={cn("mt-5", inlineText)}>{children}</p>
}

/**
 * Kotak ringkasan fakta (mis. "Ringkasan proyek"), biasanya di awal artikel.
 *
 * @param items - Pasangan label & isi, tampil dua kolom mulai `sm`.
 */
export function KeyFacts({
  title,
  items,
}: {
  title: string
  items: { label: string; value: ReactNode }[]
}) {
  return (
    <aside
      aria-label={title}
      className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-md first:mt-0 sm:p-7"
    >
      {/* Sengaja `<p>`, bukan heading: kotak ini pelengkap, bukan bagian
          artikel yang masuk daftar isi. */}
      <p className="text-sm font-medium tracking-widest text-muted-foreground uppercase">
        {title}
      </p>
      <dl className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2">
        {items.map(({ label, value }) => (
          <div key={label} className="flex flex-col gap-1">
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd
              className={cn("leading-snug font-medium text-foreground", inlineText)}
            >
              {value}
            </dd>
          </div>
        ))}
      </dl>
    </aside>
  )
}

/** Foto di dalam isi artikel, dengan keterangan di bawahnya. */
export function Figure({
  image,
  alt,
  caption,
  className,
}: {
  image: StaticImageData
  alt: string
  caption?: ReactNode
  className?: string
}) {
  return (
    <figure className={cn("mt-8", className)}>
      <Image
        src={image}
        alt={alt}
        placeholder="blur"
        sizes={BODY_IMAGE_SIZES}
        className="h-auto w-full rounded-2xl border border-white/10"
      />
      {caption && (
        <figcaption className="mt-3 text-sm text-pretty text-muted-foreground">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}

/**
 * Urutan langkah bernomor dengan garis penghubung (mis. tahapan proses).
 * Isinya berupa beberapa `<Step>`.
 */
export function Steps({ children }: { children: ReactNode }) {
  return <ol className="mt-10 flex list-none flex-col">{children}</ol>
}

/**
 * Satu langkah di dalam `<Steps>`.
 *
 * @param number - Nomor langkah yang tampil di lingkaran.
 * @param last - `true` untuk langkah terakhir (garis penghubung disembunyikan).
 * @param image - Foto langkah ini (opsional), lengkap dengan `alt` & `caption`.
 */
export function Step({
  number,
  title,
  last = false,
  image,
  children,
}: {
  number: number
  title: string
  last?: boolean
  image?: { src: StaticImageData; alt: string; caption?: ReactNode }
  children: ReactNode
}) {
  return (
    <li className="relative grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 sm:gap-x-6">
      {/* Garis vertikal dari lingkaran ini ke langkah berikutnya. */}
      {!last && (
        <span
          aria-hidden
          className="absolute top-12 bottom-2 left-5 w-px -translate-x-1/2 bg-linear-to-b from-white/25 to-white/5"
        />
      )}
      <span
        aria-hidden
        className="flex size-10 items-center justify-center rounded-full border border-white/15 bg-white/10 font-heading font-bold text-foreground"
      >
        {number}
      </span>
      <div className={cn("min-w-0", last ? "pb-0" : "pb-12")}>
        <h3 className="pt-1.5 font-heading text-xl font-bold tracking-tight text-foreground">
          {title}
        </h3>
        <div className={cn("mt-3", inlineText, "[&>p+p]:mt-4")}>
          {children}
        </div>
        {image && (
          <Figure
            image={image.src}
            alt={image.alt}
            caption={image.caption}
            className="mt-6"
          />
        )}
      </div>
    </li>
  )
}

/**
 * Daftar poin dengan judul tebal per poin (mis. keunggulan produk).
 *
 * @param items - Judul singkat & penjelasan setiap poin.
 */
export function FeatureList({
  items,
}: {
  items: { title: string; text: ReactNode }[]
}) {
  return (
    <ul className="mt-8 grid list-none gap-4 sm:grid-cols-2">
      {items.map(({ title, text }) => (
        <li
          key={title}
          className="rounded-2xl border border-white/10 bg-white/5 p-5"
        >
          <p className="font-heading text-lg leading-snug font-bold text-foreground">
            {title}
          </p>
          <p className={cn("mt-2 text-[0.9375rem] leading-7", inlineText)}>
            {text}
          </p>
        </li>
      ))}
    </ul>
  )
}

/** Daftar periksa dengan ikon centang (mis. hal yang perlu disiapkan). */
export function Checklist({ items }: { items: ReactNode[] }) {
  return (
    <ul className="mt-6 flex list-none flex-col gap-3.5">
      {items.map((item, index) => (
        <li key={index} className="flex gap-3">
          <CircleCheck
            aria-hidden
            className="mt-1.5 size-5 shrink-0 text-[#25D366]"
          />
          <span className={inlineText}>{item}</span>
        </li>
      ))}
    </ul>
  )
}

/**
 * Daftar tanya-jawab yang bisa dibuka-tutup (memakai `<details>` bawaan
 * browser, tanpa JavaScript). Jawaban tetap ada di HTML sehingga ikut
 * terbaca mesin pencari. Item pertama terbuka secara default.
 */
export function Faq({
  items,
}: {
  items: { question: string; answer: ReactNode }[]
}) {
  return (
    <div className="mt-6 divide-y divide-white/10 rounded-3xl border border-white/10 bg-white/5 px-6 backdrop-blur-md sm:px-7">
      {items.map(({ question, answer }, index) => (
        <details key={question} open={index === 0} className="group">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-lg py-4 font-medium text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50 [&::-webkit-details-marker]:hidden">
            <h3>{question}</h3>
            <ChevronDown
              aria-hidden
              className="size-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180 motion-reduce:transition-none"
            />
          </summary>
          <p className={cn("pr-8 pb-5 text-[0.9375rem] leading-7", inlineText)}>
            {answer}
          </p>
        </details>
      ))}
    </div>
  )
}

/**
 * Dua foto berdampingan (mulai `sm`), masing-masing dengan keterangan.
 * Cocok untuk foto proses atau sebelum-sesudah.
 *
 * @param portrait - `true` bila kedua fotonya berdiri (mis. foto HP):
 *   bingkainya menjadi 3:4, bukan 4:3, agar sedikit saja yang terpotong.
 */
export function FigureGrid({
  items,
  portrait = false,
}: {
  items: { image: StaticImageData; alt: string; caption?: ReactNode }[]
  portrait?: boolean
}) {
  return (
    <div className="mt-8 grid gap-6 sm:grid-cols-2 sm:gap-4">
      {items.map(({ image, alt, caption }) => (
        <figure key={alt}>
          <Image
            src={image}
            alt={alt}
            placeholder="blur"
            // Setengah kolom isi (±370px) mulai `sm`, selebar layar di mobile.
            sizes="(min-width: 1024px) 370px, (min-width: 640px) 50vw, 100vw"
            className={cn(
              "h-auto w-full rounded-2xl border border-white/10 object-cover",
              portrait ? "aspect-[3/4]" : "aspect-[4/3]"
            )}
          />
          {caption && (
            <figcaption className="mt-3 text-sm leading-6 text-pretty text-muted-foreground">
              {caption}
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  )
}

/**
 * Lokasi toko Mia Printing: peta, alamat & tombol rute (`MapCard` dari
 * halaman Kontak), ditambah jam buka dan ajakan chat bagi yang tidak bisa
 * datang. Semua data dibaca dari `lib/contact.ts`.
 *
 * @param whatsappMessage - Pesan WhatsApp yang otomatis terisi.
 * @param remoteText - Kalimat di kotak "Tidak sempat datang?", disesuaikan
 *   dengan produk yang dibahas artikel.
 */
export function ShopLocation({
  whatsappMessage,
  remoteText,
}: {
  whatsappMessage: string
  remoteText: ReactNode
}) {
  const { openingHours } = CONTACT

  return (
    <div className="mt-8 flex flex-col gap-4">
      <MapCard />
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-3 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-md">
          <p className="flex items-center justify-between gap-3">
            <span className="flex items-center gap-2 font-heading text-lg font-bold text-foreground">
              <Clock aria-hidden className="size-5 text-muted-foreground" />
              Jam buka
            </span>
            <OpenStatus compact />
          </p>
          <p className="text-[0.9375rem] leading-7 text-pretty">
            {openingHours
              ? summarizeOpeningHours(openingHours.days)
              : "Jam buka belum diisi"}
          </p>
        </div>
        <a
          href={whatsappHref(whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col gap-3 rounded-3xl border border-[#25D366]/25 bg-[#25D366]/5 p-6 transition-colors outline-none hover:bg-[#25D366]/10 focus-visible:ring-3 focus-visible:ring-[#25D366]/40"
        >
          <span className="flex items-center gap-2 font-heading text-lg font-bold text-foreground">
            <WhatsAppIcon className="size-5 text-[#25D366]" />
            Tidak sempat datang?
          </span>
          <span className="text-[0.9375rem] leading-7 text-pretty">
            {remoteText}
          </span>
        </a>
      </div>
    </div>
  )
}

/**
 * Kalimat sorotan: satu pesan kunci yang ditampilkan besar dengan garis
 * aksen warna tinta cetak (cyan → magenta → kuning) di kirinya. Pakai
 * secukupnya, satu atau dua kali per artikel, agar tetap menonjol.
 */
export function Highlight({ children }: { children: ReactNode }) {
  return (
    <p className="relative mt-10 pl-6 font-heading text-xl leading-snug font-bold text-balance text-foreground before:absolute before:inset-y-1 before:left-0 before:w-1 before:rounded-full before:bg-linear-to-b before:from-cyan-400 before:via-fuchsia-400 before:to-yellow-400 sm:text-2xl sm:leading-snug">
      {children}
    </p>
  )
}

/**
 * Perbandingan dua pilihan dalam dua kartu berdampingan (mulai `sm`):
 * kartu kiri redup dengan ikon minus, kartu kanan (pilihan yang disarankan)
 * menonjol dengan ikon centang. Butir kedua kartu dibaca berpasangan
 * menurut urutannya, jadi buat jumlahnya sama.
 */
export function Comparison({
  before,
  after,
}: {
  before: { title: string; items: string[] }
  after: { title: string; items: string[] }
}) {
  return (
    <div className="mt-8 grid gap-4 sm:grid-cols-2">
      <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
        <h3 className="font-heading text-lg font-bold text-muted-foreground">
          {before.title}
        </h3>
        <ul className="mt-4 flex list-none flex-col gap-3 text-[0.9375rem] leading-6">
          {before.items.map((item) => (
            <li key={item} className="flex gap-3 text-muted-foreground">
              <CircleMinus
                aria-hidden
                className="mt-0.5 size-5 shrink-0 text-white/30"
              />
              {item}
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-3xl border border-[#25D366]/30 bg-[#25D366]/[0.07] p-6 shadow-lg shadow-[#25D366]/5">
        <h3 className="font-heading text-lg font-bold text-foreground">
          {after.title}
        </h3>
        <ul className="mt-4 flex list-none flex-col gap-3 text-[0.9375rem] leading-6">
          {after.items.map((item) => (
            <li key={item} className="flex gap-3 text-foreground">
              <CircleCheck
                aria-hidden
                className="mt-0.5 size-5 shrink-0 text-[#25D366]"
              />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

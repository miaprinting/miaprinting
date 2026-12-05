/**
 * Halaman satu artikel (route `/artikel/[slug]`).
 *
 * Semua halaman artikel dibuat statis saat build dari `ARTICLES` di
 * `lib/articles.ts`; alamat yang tidak ada di daftar langsung 404. Urutan
 * isi halaman:
 *   1. Breadcrumb, judul, ringkasan, dan info penulis/tanggal.
 *   2. Foto utama.
 *   3. Isi artikel, dengan daftar isi di samping (desktop) atau di atas
 *      isi (mobile).
 *   4. Ajakan chat WhatsApp + tombol bagikan.
 *   5. Artikel lainnya (bila ada).
 */
import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  MapPin,
  Navigation,
} from "lucide-react"

import { ArticleCard } from "@/components/artikel/article-card"
import { JsonLd } from "@/components/json-ld"
import {
  glassButtonClass,
  whatsappButtonClass,
} from "@/components/kontak/button-styles"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import {
  ARTICLES,
  articlePath,
  formatArticleDate,
  getArticle,
  toDateTime,
  type Article,
  type TocItem,
} from "@/lib/articles"
import { CONTACT, directionsHref, whatsappHref } from "@/lib/contact"
import { SERVICE_LINES } from "@/lib/service-lines"
import { BASE_OPEN_GRAPH, pageMetadata, SITE_NAME, SITE_URL } from "@/lib/site"
import { getArticleJsonLd } from "@/lib/structured-data"
import { cn } from "@/lib/utils"

/** Alamat di luar daftar artikel langsung 404, tidak dirender saat diminta. */
export const dynamicParams = false

/** Satu halaman statis untuk setiap artikel. */
export function generateStaticParams() {
  return ARTICLES.map(({ slug }) => ({ slug }))
}

/**
 * Metadata halaman artikel: judul & deskripsi dari data artikel, ditambah
 * Open Graph jenis `article` (tanggal terbit dan gambar pratinjau sendiri).
 */
export async function generateMetadata(
  props: PageProps<"/artikel/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params
  const article = getArticle(slug)
  if (!article) return {}

  const path = articlePath(slug)
  return {
    ...pageMetadata({
      title: article.seoTitle,
      description: article.description,
      path,
    }),
    // Ditulis ulang lengkap: objek `openGraph` halaman menggantikan seluruh
    // milik layout (lihat `pageMetadata()` di `lib/site.ts`).
    openGraph: {
      ...BASE_OPEN_GRAPH,
      type: "article",
      title: `${article.seoTitle} | ${SITE_NAME}`,
      description: article.description,
      url: path,
      publishedTime: toDateTime(article.publishedAt),
      modifiedTime: toDateTime(article.updatedAt ?? article.publishedAt),
      section: article.category,
      images: {
        url: article.ogImage,
        width: 1200,
        height: 630,
        alt: article.cover.alt,
      },
    },
  }
}

export default async function ArtikelDetailPage(
  props: PageProps<"/artikel/[slug]">
) {
  const { slug } = await props.params
  const article = getArticle(slug)
  if (!article) notFound()

  const { title, excerpt, cover, toc, Body } = article
  const others = ARTICLES.filter((item) => item.slug !== slug).slice(0, 3)

  return (
    // Latar gelap (class `dark`) seperti halaman lain, agar teks putih
    // Navbar kaca tetap terbaca. `overflow-clip` (bukan `hidden`) menahan
    // cahaya dekoratif tanpa merusak `position: sticky` daftar isi.
    <main className="dark relative isolate flex flex-1 flex-col overflow-clip bg-background text-foreground">
      <div
        aria-hidden
        className="absolute -top-40 left-[4%] -z-10 size-[34rem] rounded-full bg-cyan-500/10 blur-3xl"
      />

      {/* `pt-32` memberi ruang untuk Navbar yang mengambang (fixed). */}
      <article className="mx-auto w-full max-w-6xl px-4 pt-32 pb-24 sm:px-6">
        <Breadcrumbs title={title} />

        <header className="mt-8 max-w-3xl">
          <p className="flex flex-wrap gap-2 text-sm font-medium">
            <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-foreground/90">
              {article.category}
            </span>
            <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-foreground/90">
              {lineName(article)}
            </span>
            {/* Lokasi toko, ke bagian Lokasi di halaman Kontak. */}
            {CONTACT.area && (
              <Link
                href="/kontak#lokasi"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-foreground/90 transition-colors outline-none hover:bg-white/10 focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <MapPin aria-hidden className="size-3.5 text-fuchsia-300" />
                {CONTACT.area}
              </Link>
            )}
          </p>
          <h1 className="mt-5 font-heading text-3xl leading-tight font-bold tracking-tight text-balance sm:text-5xl sm:leading-tight">
            {title}
          </h1>
          <p className="mt-5 text-lg text-pretty text-muted-foreground sm:text-xl">
            {excerpt}
          </p>
          <ArticleMeta article={article} />
        </header>

        {/* Foto utama, dengan cahaya senada warna foto di belakangnya. */}
        <figure className="relative mt-10 sm:mt-12">
          {/* Sedikit lebih lebar dari foto agar cahayanya tampak di tepi. */}
          <div
            aria-hidden
            className={cn(
              "absolute -inset-x-4 inset-y-[12%] -z-10 rounded-full blur-3xl sm:-inset-x-12",
              article.glow ?? "bg-cyan-500/15"
            )}
          />
          <Image
            src={cover.image}
            alt={cover.alt}
            placeholder="blur"
            // Elemen terbesar di layar pertama (LCP): dimuat lebih dulu.
            preload
            sizes="(min-width: 1152px) 1104px, 100vw"
            className="h-auto w-full rounded-3xl border border-white/10"
          />
          {cover.caption && (
            <figcaption className="mt-3 text-sm text-pretty text-muted-foreground">
              {cover.caption}
            </figcaption>
          )}
        </figure>

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-16">
          <div className="min-w-0">
            {/* Daftar isi versi mobile: bisa dibuka-tutup, di atas isi. */}
            <details className="group mb-10 rounded-3xl border border-white/10 bg-white/5 px-6 backdrop-blur-md lg:hidden">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-lg py-4 font-medium outline-none focus-visible:ring-3 focus-visible:ring-ring/50 [&::-webkit-details-marker]:hidden">
                Daftar isi
                <ChevronDown
                  aria-hidden
                  className="size-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180 motion-reduce:transition-none"
                />
              </summary>
              <TableOfContents items={toc} className="pb-5" />
            </details>

            {/* Ukuran & warna teks dasar isi artikel; blok di
                `components/artikel/article-blocks.tsx` mewarisinya. */}
            <div className="text-[1.0625rem] leading-8 text-foreground/80">
              <Body />
            </div>

            <ArticleCta article={article} />
            <ShareLinks article={article} />
          </div>

          {/* Daftar isi versi desktop: tetap terlihat (sticky) saat
              artikel di-scroll. */}
          <aside className="hidden lg:block">
            <div className="sticky top-28 flex flex-col gap-4">
              <nav
                aria-label="Daftar isi"
                className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-md"
              >
                <p className="text-sm font-medium tracking-widest text-muted-foreground uppercase">
                  Daftar isi
                </p>
                <TableOfContents items={toc} className="mt-4" />
              </nav>
              <a
                href={whatsappHref(article.cta.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-3xl border border-[#25D366]/25 bg-[#25D366]/5 p-5 transition-colors outline-none hover:bg-[#25D366]/10 focus-visible:ring-3 focus-visible:ring-[#25D366]/40"
              >
                <WhatsAppIcon className="size-8 shrink-0 text-[#25D366]" />
                <span className="flex flex-col">
                  <span className="font-medium text-foreground">
                    {article.cta.button ?? "Tanya harga"}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    Chat admin lewat WhatsApp
                  </span>
                </span>
              </a>
              {CONTACT.area && (
                <Link
                  href="/kontak#lokasi"
                  className="group flex items-center gap-3 rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-md transition-colors outline-none hover:bg-white/10 focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-fuchsia-400/15 text-fuchsia-300">
                    <MapPin aria-hidden className="size-4.5" />
                  </span>
                  <span className="flex flex-col">
                    <span className="font-medium text-foreground">
                      Toko kami di {CONTACT.area}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      Lihat lokasi & jam buka
                    </span>
                  </span>
                </Link>
              )}
            </div>
          </aside>
        </div>

        {others.length > 0 && (
          <section
            aria-labelledby="artikel-lainnya"
            className="mt-24 border-t border-white/10 pt-12"
          >
            <h2
              id="artikel-lainnya"
              className="font-heading text-2xl font-bold tracking-tight sm:text-3xl"
            >
              Artikel lainnya
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((item) => (
                <ArticleCard key={item.slug} article={item} headingLevel="h3" />
              ))}
            </div>
          </section>
        )}
      </article>

      {/* Data terstruktur artikel (BlogPosting + breadcrumb). */}
      <JsonLd data={getArticleJsonLd(article)} />
    </main>
  )
}

/** Nama lini layanan yang dibahas artikel, mis. "Reklame". */
function lineName(article: Article): string {
  return (
    SERVICE_LINES.find((line) => line.id === article.line)?.name ??
    article.line
  )
}

/** Jalur Beranda › Artikel › judul artikel. */
function Breadcrumbs({ title }: { title: string }) {
  const linkClass =
    "shrink-0 rounded-sm transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"

  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex min-w-0 items-center gap-1.5 text-sm text-muted-foreground">
        <li className="shrink-0">
          <Link href="/" className={linkClass}>
            Beranda
          </Link>
        </li>
        <li aria-hidden className="shrink-0">
          <ChevronRight className="size-4" />
        </li>
        <li className="shrink-0">
          <Link href="/artikel" className={linkClass}>
            Artikel
          </Link>
        </li>
        <li aria-hidden className="shrink-0">
          <ChevronRight className="size-4" />
        </li>
        {/* Judul panjang dipotong dengan "..." agar tetap satu baris. */}
        <li aria-current="page" className="min-w-0 truncate text-foreground/90">
          {title}
        </li>
      </ol>
    </nav>
  )
}

/** Baris penulis, tanggal terbit (dan diperbarui), serta waktu baca. */
function ArticleMeta({ article }: { article: Article }) {
  return (
    <div className="mt-8 flex items-center gap-3.5">
      {/* Inisial "MP" sebagai avatar penulis. */}
      <span
        aria-hidden
        className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 font-heading text-sm font-bold"
      >
        MP
      </span>
      <div className="flex flex-col text-sm">
        <span className="font-medium text-foreground">
          Tim {CONTACT.name}
        </span>
        <span className="flex flex-wrap gap-x-2 text-muted-foreground">
          <time dateTime={article.publishedAt}>
            {formatArticleDate(article.publishedAt)}
          </time>
          {article.updatedAt && (
            <span>
              · Diperbarui{" "}
              <time dateTime={article.updatedAt}>
                {formatArticleDate(article.updatedAt)}
              </time>
            </span>
          )}
          <span>· {article.readingMinutes} menit baca</span>
        </span>
      </div>
    </div>
  )
}

/** Daftar link ke setiap bagian (`<H2>`) artikel. */
function TableOfContents({
  items,
  className,
}: {
  items: TocItem[]
  className?: string
}) {
  return (
    <ol className={cn("flex flex-col gap-1", className)}>
      {items.map(({ id, title }, index) => (
        <li key={id}>
          <a
            href={`#${id}`}
            className="flex gap-3 rounded-lg py-1.5 text-[0.9375rem] leading-snug text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <span className="w-4 shrink-0 font-heading text-foreground/50 tabular-nums">
              {index + 1}
            </span>
            {title}
          </a>
        </li>
      ))}
    </ol>
  )
}

/**
 * Kotak ajakan chat WhatsApp di akhir artikel, ditutup dengan lokasi toko
 * dan link rute Google Maps.
 */
function ArticleCta({ article }: { article: Article }) {
  const { title, text, whatsappMessage, button, note } = article.cta
  const routeHref = directionsHref()

  return (
    <section
      aria-labelledby="ajakan-judul"
      className="relative mt-16 overflow-hidden rounded-3xl border border-[#25D366]/25 bg-[#25D366]/5 p-7 sm:p-10"
    >
      <div
        aria-hidden
        className="absolute -top-24 -right-24 -z-10 size-72 rounded-full bg-[#25D366]/15 blur-3xl"
      />
      <h2
        id="ajakan-judul"
        className="font-heading text-2xl font-bold tracking-tight text-balance sm:text-3xl"
      >
        {title}
      </h2>
      <p className="mt-3 max-w-xl text-pretty text-muted-foreground">{text}</p>
      <div className="mt-7 flex flex-wrap gap-3">
        <a
          href={whatsappHref(whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className={whatsappButtonClass}
        >
          <WhatsAppIcon className="size-5" />
          {button ?? "Chat WhatsApp"}
        </a>
        <Link
          href={`/produk#${article.line}`}
          className={cn(glassButtonClass, "h-12 px-5")}
        >
          Lihat produk {lineName(article)}
          <ArrowRight aria-hidden />
        </Link>
      </div>
      {note && <p className="mt-3 text-sm text-muted-foreground">{note}</p>}
      {CONTACT.area && (
        <p className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-white/10 pt-5 text-sm text-muted-foreground">
          <MapPin aria-hidden className="size-4 shrink-0 text-fuchsia-300" />
          <span>
            Atau datang ke toko kami di{" "}
            <span className="font-medium text-foreground">{CONTACT.area}</span>
          </span>
          {routeHref && (
            <a
              href={routeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-sm font-medium text-foreground underline decoration-white/30 underline-offset-4 transition-colors outline-none hover:decoration-white focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <Navigation aria-hidden className="size-3.5" />
              Rute di Google Maps
            </a>
          )}
        </p>
      )}
    </section>
  )
}

/** Tombol bagikan artikel ke WhatsApp dan Facebook (link biasa, tanpa skrip). */
function ShareLinks({ article }: { article: Article }) {
  const url = `${SITE_URL}${articlePath(article.slug)}`
  const linkClass =
    "inline-flex h-10 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 text-sm font-medium text-foreground/90 transition-colors outline-none hover:bg-white/10 focus-visible:ring-3 focus-visible:ring-ring/50"

  return (
    <div className="mt-8 flex flex-wrap items-center gap-2">
      <p className="mr-1 text-sm text-muted-foreground">Bagikan artikel:</p>
      <a
        href={`https://wa.me/?text=${encodeURIComponent(`${article.title} ${url}`)}`}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClass}
      >
        <WhatsAppIcon className="size-4 text-[#25D366]" />
        WhatsApp
      </a>
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClass}
      >
        Facebook
      </a>
    </div>
  )
}

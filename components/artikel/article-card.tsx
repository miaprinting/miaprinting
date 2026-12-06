/**
 * Kartu ringkas satu artikel (foto, label, judul, ringkasan, dan tanggal)
 * beserta grid-nya. Seluruh kartu adalah link ke halaman artikelnya.
 *
 * Dipakai di daftar `/artikel` dan bagian "Artikel lainnya" di halaman
 * artikel.
 */
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import {
  articlePath,
  formatArticleDate,
  type Article,
} from "@/lib/articles"
import { cn } from "@/lib/utils"

/**
 * Komponen kartu artikel.
 *
 * @param featured - Tampilan besar, mis. untuk artikel terbaru: mulai `lg`,
 *   foto di kiri dan teks di kanan.
 * @param headingLevel - Tingkat heading judul kartu, disesuaikan dengan
 *   struktur halaman yang memakainya.
 */
export function ArticleCard({
  article,
  featured = false,
  headingLevel = "h2",
  className,
}: {
  article: Article
  featured?: boolean
  headingLevel?: "h2" | "h3"
  className?: string
}) {
  const Heading = headingLevel

  return (
    <Link
      href={articlePath(article.slug)}
      className={cn(
        "group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md transition-colors outline-none hover:border-white/20 hover:bg-white/[0.07] focus-visible:ring-3 focus-visible:ring-ring/50",
        featured && "lg:grid lg:grid-cols-[1.35fr_1fr]",
        className
      )}
    >
      <div className="overflow-hidden">
        <Image
          src={article.cover.image}
          alt={article.cover.alt}
          placeholder="blur"
          sizes={
            featured
              ? "(min-width: 1152px) 640px, (min-width: 1024px) 55vw, 100vw"
              : "(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
          }
          className={cn(
            "aspect-video h-auto w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none",
            featured && "lg:aspect-auto lg:h-full"
          )}
        />
      </div>

      <div
        className={cn(
          "flex flex-1 flex-col p-6 sm:p-7",
          featured && "lg:justify-center lg:p-10"
        )}
      >
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
          <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-medium text-foreground/90">
            {article.category}
          </span>
          <time dateTime={article.publishedAt}>
            {formatArticleDate(article.publishedAt)}
          </time>
          {/* Titik pemisah ikut baris waktu baca saat teks turun baris. */}
          <span>· {article.readingMinutes} menit baca</span>
        </p>
        <Heading
          className={cn(
            "mt-4 font-heading font-bold tracking-tight text-balance text-foreground",
            featured ? "text-2xl sm:text-3xl" : "text-xl"
          )}
        >
          {article.title}
        </Heading>
        <p className="mt-3 text-pretty text-muted-foreground">
          {article.excerpt}
        </p>
        <span className="mt-6 inline-flex items-center gap-1.5 font-medium text-foreground">
          Baca selengkapnya
          <ArrowRight
            aria-hidden
            className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
          />
        </span>
      </div>
    </Link>
  )
}

/**
 * Grid kartu artikel, sampai tiga kolom mulai `lg`. Bila artikelnya hanya
 * satu, kartunya tampil besar (`featured`) agar barisnya tidak hampir kosong.
 *
 * @param headingLevel - Diteruskan ke setiap kartu.
 */
export function ArticleGrid({
  articles,
  headingLevel,
  className,
}: {
  articles: Article[]
  headingLevel?: "h2" | "h3"
  className?: string
}) {
  const single = articles.length === 1

  return (
    <div
      className={cn(
        "grid gap-6",
        !single && "sm:grid-cols-2 lg:grid-cols-3",
        className
      )}
    >
      {articles.map((article) => (
        <ArticleCard
          key={article.slug}
          article={article}
          featured={single}
          headingLevel={headingLevel}
        />
      ))}
    </div>
  )
}

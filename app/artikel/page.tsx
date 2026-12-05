/**
 * Halaman daftar artikel (route `/artikel`).
 *
 * Artikel terbaru tampil sebagai kartu besar, sisanya dalam grid. Daftar
 * artikel diambil dari `ARTICLES` di `lib/articles.ts`.
 */
import { ArticleCard } from "@/components/artikel/article-card"
import { ARTICLES } from "@/lib/articles"
import { pageMetadata } from "@/lib/site"

export const metadata = pageMetadata({
  title: "Artikel Reklame & Percetakan di Tangerang",
  description:
    "Panduan layanan, contoh hasil kerja, dan tips memesan reklame dan produk cetak dari Mia Printing, percetakan di Pasar Kemis, Tangerang.",
  path: "/artikel",
})

export default function ArtikelPage() {
  const [latest, ...others] = ARTICLES

  return (
    // Latar gelap (class `dark`) seperti halaman lain, agar teks putih
    // Navbar kaca tetap terbaca. `overflow-clip` menahan cahaya dekoratif.
    <main className="dark relative isolate flex flex-1 flex-col overflow-clip bg-background text-foreground">
      {/* Cahaya dekoratif cyan & magenta (warna tinta cetak). */}
      <div
        aria-hidden
        className="absolute -top-40 left-[4%] -z-10 size-[34rem] rounded-full bg-cyan-500/15 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute top-[24rem] -right-24 -z-10 size-[32rem] rounded-full bg-fuchsia-500/10 blur-3xl"
      />

      {/* `pt-32` memberi ruang untuk Navbar yang mengambang (fixed). */}
      <div className="mx-auto w-full max-w-6xl px-4 pt-32 pb-24 sm:px-6">
        <header className="max-w-2xl">
          <p className="text-sm font-medium tracking-widest text-muted-foreground uppercase">
            Artikel
          </p>
          <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-balance sm:text-5xl">
            Panduan & Hasil Kerja Kami
          </h1>
          <p className="mt-5 text-lg text-pretty text-muted-foreground">
            Kenali layanan reklame dan cetak Mia Printing di Pasar Kemis,
            Tangerang, lengkap dengan contoh hasil kerja nyata dan tips sebelum
            memesan.
          </p>
        </header>

        {latest && <ArticleCard article={latest} featured className="mt-14" />}

        {others.length > 0 && (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        )}
      </div>
    </main>
  )
}

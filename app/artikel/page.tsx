/**
 * Halaman daftar artikel (route `/artikel`).
 *
 * Artikel tampil sebagai deretan toko di satu jalan, terbaru di kiri. Daftar
 * artikelnya diambil dari `ARTICLES` di `lib/articles.ts`.
 */
import { ArticleStreet, EmptyShop } from "@/components/artikel/article-card"
import { ArticleShell } from "@/components/artikel/article-shell"
import { LampSwitch } from "@/components/artikel/lamp-switch"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { ARTICLES } from "@/lib/articles"
import { whatsappHref, whatsappMessage } from "@/lib/contact"
import { pageMetadata } from "@/lib/site"

export const metadata = pageMetadata({
  title: "Artikel Reklame & Percetakan di Tangerang",
  description:
    "Panduan layanan, contoh hasil kerja, dan tips memesan reklame dan produk cetak dari Mia Printing, percetakan di Pasar Kemis, Tangerang.",
  path: "/artikel",
})

/** Chat untuk yang pertanyaannya belum ada artikelnya. */
const CHAT_HREF = whatsappHref(
  whatsappMessage("saya mau bertanya soal cetak.")
)

export default function ArtikelPage() {
  return (
    <ArticleShell wall="gelap" light="putih">
      {/* Cahaya dekoratif cyan & magenta (warna tinta cetak). */}
      <div
        aria-hidden
        className="absolute -top-40 left-[4%] -z-10 size-136 rounded-full bg-cyan-500/15 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute top-72 -right-24 -z-10 size-128 rounded-full bg-fuchsia-500/10 blur-3xl"
      />

      {/* `pt-28` memberi ruang untuk Navbar yang mengambang (fixed). */}
      <div className="mx-auto w-full max-w-6xl px-4 pt-28 sm:px-6 sm:pt-32">
        <header className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <div className="max-w-2xl">
            <h1 className="font-heading text-4xl leading-[1.1] font-bold tracking-tight text-balance sm:text-5xl sm:leading-[1.1]">
              Contoh pekerjaan kami dan cara memesannya
            </h1>
            <p className="mt-5 text-lg text-pretty text-muted-foreground">
              Setiap artikel membahas satu layanan dari pekerjaan yang sudah
              jadi: bahannya, lamanya, dan apa yang membuat harganya beda.
            </p>
          </div>
          <LampSwitch className="max-sm:flex-row-reverse" />
        </header>

        <ArticleStreet articles={ARTICLES} eager className="mt-12 sm:mt-14">
          <EmptyShop chatHref={CHAT_HREF} />
        </ArticleStreet>
      </div>
      <div aria-hidden className="pavement" />
      <div aria-hidden className="road" />

      {/* Di HP bar ini menggantikan tombol WhatsApp bulat (lihat
          `WhatsAppButton`), yang menutupi judul artikel. */}
      <div
        className="fixed inset-x-0 bottom-0 z-30 border-t border-white/10 bg-neutral-950/75 px-4 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] backdrop-blur-md sm:hidden"
      >
        <a
          href={CHAT_HREF}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-12 items-center justify-center gap-2.5 rounded-full bg-[#25D366] font-semibold text-[#03200d] outline-none focus-visible:ring-3 focus-visible:ring-white/70"
        >
          <WhatsAppIcon className="size-5" />
          Tanya lewat WhatsApp
        </a>
      </div>
    </ArticleShell>
  )
}

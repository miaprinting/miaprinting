/**
 * Gaya kontrol yang dipakai bersama di halaman artikel: tombol, isian, dan
 * pilihan.
 *
 * Padanan `components/kontak/button-styles.ts`, tetapi warnanya dari token
 * `.article-page` di `sign.css`, jadi tampil benar di mode malam dan siang.
 */

/** Cincin fokus cyan, sama dengan pemesan cepat di Beranda. */
const focusRing =
  "outline-none focus-visible:ring-3 focus-visible:ring-cyan-600/45 dark:focus-visible:ring-cyan-300/45"

/** Tombol kaca (sekunder). */
export const glassButtonClass = `inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full border border-(--field-line) bg-(--field) px-5 py-2 text-[0.9375rem] leading-tight font-medium text-foreground transition-colors hover:bg-foreground/10 ${focusRing} [&_svg]:size-4.5 [&_svg]:shrink-0`

/** Kolom isian. `text-base` mencegah zoom otomatis di iPhone. */
export const inputClass = `h-12 w-full rounded-xl border border-(--field-line) bg-(--field) px-4 text-base text-foreground transition-colors placeholder:text-muted-foreground hover:border-foreground/50 focus-visible:border-(--accent-ink) ${focusRing}`

/** Judul kolom isian dan kelompok pilihan. */
export const labelClass = "text-[0.9375rem] font-semibold text-foreground"

/** Pilihan berbentuk pil (radio aslinya disembunyikan dengan `sr-only`). */
export const chipClass =
  "inline-flex min-h-11 cursor-pointer items-center rounded-full border border-(--field-line) bg-(--field) px-4 text-[0.9375rem] font-medium text-foreground transition-colors hover:bg-foreground/10 has-checked:border-(--accent-ink) has-checked:bg-(--accent-fill) has-focus-visible:ring-3 has-focus-visible:ring-cyan-600/45 dark:has-focus-visible:ring-cyan-300/45"

/** Link di dalam teks. */
export const inlineLinkClass = `rounded-sm font-medium text-foreground underline decoration-foreground/35 underline-offset-4 transition-colors hover:decoration-foreground ${focusRing}`

/** Link dan teks tebal di dalam paragraf, tanpa memberi class satu per satu. */
export const proseClass =
  "text-pretty [&_a]:rounded-sm [&_a]:font-medium [&_a]:text-foreground [&_a]:underline [&_a]:decoration-foreground/35 [&_a]:underline-offset-4 [&_a]:transition-colors [&_a]:outline-none [&_a:hover]:decoration-foreground [&_a:focus-visible]:ring-3 [&_a:focus-visible]:ring-cyan-600/45 dark:[&_a:focus-visible]:ring-cyan-300/45 [&_strong]:font-semibold [&_strong]:text-foreground"

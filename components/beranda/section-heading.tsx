/**
 * Judul bagian Beranda: label kecil, judul, dan deskripsi singkat.
 */
import { cn } from "@/lib/utils"

/**
 * @param id - Id judul, untuk `aria-labelledby` pada `<section>`-nya.
 * @param dark - Warna teks untuk bagian berlatar gelap.
 *
 * @example
 * <SectionHeading id="produk-judul" eyebrow="Produk" title="Produk pilihan" />
 */
export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  dark = false,
  className,
}: {
  id: string
  eyebrow: string
  title: string
  description?: string
  dark?: boolean
  className?: string
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <p
        className={cn(
          "text-sm font-semibold tracking-widest uppercase",
          dark ? "text-cyan-300" : "text-cyan-700"
        )}
      >
        {eyebrow}
      </p>
      <h2
        id={id}
        className="mt-2 font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl"
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-3 text-lg text-pretty",
            dark ? "text-muted-foreground" : "text-neutral-600"
          )}
        >
          {description}
        </p>
      )}
    </div>
  )
}

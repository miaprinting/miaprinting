"use client"

/**
 * Baris kecil di bawah tombol alat bantu. Sebelum dipakai berisi catatan
 * alatnya; setelah tombolnya ditekan berisi hasilnya, dan dibacakan screen
 * reader.
 */
import type { ReactNode } from "react"

import { inlineLinkClass } from "@/components/artikel/styles"
import { useLocale } from "@/components/locale-provider"
import { localized } from "@/lib/i18n"
import { ORDER_SECTION_ID } from "@/lib/order"

const TEXT = localized(
  { added: "Sudah masuk. Pesannya ada di bagian", section: "Cara pesan" },
  { added: "Added. The message is in the", section: "How to order" }
)

/**
 * @param added - `true` setelah hasilnya dimasukkan ke pesan.
 * @param children - Catatan selama belum dipakai.
 */
export function ToolStatus({
  added,
  children,
}: {
  added: boolean
  children?: ReactNode
}) {
  const locale = useLocale()
  const text = TEXT[locale]

  return (
    <p
      role="status"
      className="text-[0.9375rem] leading-snug text-pretty text-muted-foreground empty:hidden"
    >
      {added ? (
        <>
          {text.added}{" "}
          <a href={`#${ORDER_SECTION_ID[locale]}`} className={inlineLinkClass}>
            {text.section}
          </a>
          {locale === "en" ? " section." : "."}
        </>
      ) : (
        children
      )}
    </p>
  )
}

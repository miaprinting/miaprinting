/**
 * Baris kecil di bawah tombol alat bantu. Sebelum dipakai berisi catatan
 * alatnya; setelah tombolnya ditekan berisi hasilnya, dan dibacakan screen
 * reader.
 */
import type { ReactNode } from "react"

import { inlineLinkClass } from "@/components/artikel/styles"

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
  return (
    <p
      role="status"
      className="text-[0.9375rem] leading-snug text-pretty text-muted-foreground empty:hidden"
    >
      {added ? (
        <>
          Sudah masuk. Pesannya ada di bagian{" "}
          <a href="#cara-pesan" className={inlineLinkClass}>
            Cara pesan
          </a>
          .
        </>
      ) : (
        children
      )}
    </p>
  )
}

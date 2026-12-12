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

const TEXT = localized({
  id: {
    added: "Sudah masuk. Pesannya ada di bagian ",
    section: "Cara pesan",
    after: ".",
  },
  en: {
    added: "Added. The message is in the ",
    section: "How to order",
    after: " section.",
  },
  ms: {
    added: "Sudah ditambah. Mesejnya ada di bahagian ",
    section: "Cara tempah",
    after: ".",
  },
  zh: { added: "已加入。消息在“", section: "下单方式", after: "”部分。" },
  ja: {
    added: "追加しました。メッセージは「",
    section: "ご注文方法",
    after: "」にあります。",
  },
  ko: {
    added: "추가했습니다. 메시지는 '",
    section: "주문 방법",
    after: "' 부분에 있습니다.",
  },
})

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
          {text.added}
          <a href={`#${ORDER_SECTION_ID[locale]}`} className={inlineLinkClass}>
            {text.section}
          </a>
          {text.after}
        </>
      ) : (
        children
      )}
    </p>
  )
}

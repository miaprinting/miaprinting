"use client"

/**
 * Penghitung huruf: jumlah huruf nama perusahaan pembaca, disandingkan dengan
 * nama proyek di artikel. Jumlah huruf yang paling berpengaruh ke harga.
 */
import { useId } from "react"

import { useOrder } from "@/components/artikel/order-context"
import { inputClass, labelClass } from "@/components/artikel/styles"
import { useLocale } from "@/components/locale-provider"
import { localized } from "@/lib/i18n"
import { lettersOf } from "@/lib/sign"
import { cn } from "@/lib/utils"

const TEXT = localized<{ label: string; letters: (count: number) => string }>({
  id: { label: "Nama perusahaan Anda", letters: () => "huruf" },
  en: {
    label: "Your company name",
    letters: (count) => (count === 1 ? "letter" : "letters"),
  },
  ms: { label: "Nama syarikat anda", letters: () => "huruf" },
  zh: { label: "贵公司名称", letters: () => "个字" },
  ja: { label: "御社の会社名", letters: () => "文字" },
  ko: { label: "회사명", letters: () => "글자" },
})

/**
 * @param example - Nama yang dihitung selama isiannya kosong.
 * @param reference - Nama proyek pembanding.
 */
export function LetterCount({
  example,
  reference,
}: {
  example: string
  reference: string
}) {
  const id = useId()
  const text = TEXT[useLocale()]
  const { values, setValue } = useOrder()
  const name = values.name ?? ""

  return (
    <div className="wide glass mt-9 flex flex-col gap-6 rounded-3xl p-5 sm:p-7">
      <div className="w-full max-w-md">
        <label htmlFor={id} className={labelClass}>
          {text.label}
        </label>
        <input
          id={id}
          type="text"
          value={name}
          maxLength={40}
          autoComplete="organization"
          placeholder={example}
          onChange={(event) => setValue("name", event.target.value)}
          className={cn(inputClass, "mt-2")}
        />
      </div>
      <LetterRow name={name.trim() || example} unit={text.letters} lit />
      <LetterRow name={reference} unit={text.letters} />
    </div>
  )
}

/**
 * @param unit - Kata satuannya menurut jumlah huruf, mis. "huruf".
 */
function LetterRow({
  name,
  unit,
  lit = false,
}: {
  name: string
  unit: (count: number) => string
  lit?: boolean
}) {
  const letters = lettersOf(name)

  return (
    <div className="grid gap-x-6 gap-y-2.5 sm:grid-cols-[6.5rem_minmax(0,1fr)] sm:items-center">
      <p className="leading-none">
        <span className="font-heading text-4xl font-bold tabular-nums">
          {letters.length}
        </span>{" "}
        {unit(letters.length)}
        <span className="sr-only">: {name}</span>
      </p>
      <ol aria-hidden className="flex list-none flex-wrap gap-1.5">
        {letters.map((letter, index) => (
          <li
            key={index}
            className={cn(
              "flex size-9 items-center justify-center rounded-lg border text-lg",
              lit
                ? "sign border-(--glass-line) bg-(--field)"
                : "border-(--line) font-heading font-bold text-muted-foreground"
            )}
          >
            {letter}
          </li>
        ))}
      </ol>
    </div>
  )
}

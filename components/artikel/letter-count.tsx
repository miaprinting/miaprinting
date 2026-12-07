"use client"

/**
 * Penghitung huruf: jumlah huruf nama perusahaan pembaca, disandingkan dengan
 * nama proyek di artikel. Jumlah huruf yang paling berpengaruh ke harga.
 */
import { useId } from "react"

import { useOrder } from "@/components/artikel/order-context"
import { inputClass, labelClass } from "@/components/artikel/styles"
import { lettersOf } from "@/lib/sign"
import { cn } from "@/lib/utils"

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
  const { values, setValue } = useOrder()
  const name = values.name ?? ""

  return (
    <div className="wide glass mt-9 flex flex-col gap-6 rounded-3xl p-5 sm:p-7">
      <div className="w-full max-w-md">
        <label htmlFor={id} className={labelClass}>
          Nama perusahaan Anda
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
      <LetterRow name={name.trim() || example} lit />
      <LetterRow name={reference} />
    </div>
  )
}

function LetterRow({ name, lit = false }: { name: string; lit?: boolean }) {
  const letters = lettersOf(name)

  return (
    <div className="grid gap-x-6 gap-y-2.5 sm:grid-cols-[6.5rem_minmax(0,1fr)] sm:items-center">
      <p className="leading-none">
        <span className="font-heading text-4xl font-bold tabular-nums">
          {letters.length}
        </span>{" "}
        huruf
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

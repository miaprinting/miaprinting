"use client"

/**
 * Coba nama: pembaca mengetik nama tokonya dan langsung melihatnya sebagai
 * huruf timbul, di dinding dan warna nyala pilihannya. Sakelar di sini sama
 * dengan sakelar di kepala artikel.
 */
import { useId, useRef, useState, type CSSProperties } from "react"
import { MessageSquarePlus } from "@/components/icons"

import { LampSwitch } from "@/components/artikel/lamp-switch"
import { useOrder } from "@/components/artikel/order-context"
import {
  chipClass,
  glassButtonClass,
  inputClass,
  labelClass,
} from "@/components/artikel/styles"
import { ToolStatus } from "@/components/artikel/tool-status"
import { WallSeams } from "@/components/artikel/wall-seams"
import { useLocale } from "@/components/locale-provider"
import { localized, type Locale, type Localized } from "@/lib/i18n"
import { LIGHTS, textWidth, WALLS, type LightId, type WallId } from "@/lib/sign"
import { cn } from "@/lib/utils"

const TEXT = localized({
  id: {
    wall: "Dinding",
    light: "Nyalanya",
    add: "Masukkan ke pesan",
    empty: "Tulis dulu namanya.",
    note: "Gambaran saja. Bentuk hurufnya nanti mengikuti logo Anda.",
  },
  en: {
    wall: "Wall",
    light: "Light colour",
    add: "Add to message",
    empty: "Type the name first.",
    note: "Just a preview. The real letters will follow your logo.",
  },
  ms: {
    wall: "Dinding",
    light: "Warna lampu",
    add: "Masukkan ke mesej",
    empty: "Tulis namanya dahulu.",
    note: "Gambaran sahaja. Bentuk hurufnya nanti mengikut logo anda.",
  },
  zh: {
    wall: "墙面",
    light: "灯光颜色",
    add: "加入消息",
    empty: "请先输入名称。",
    note: "仅供参考。实际字体会按照您的标志制作。",
  },
  ja: {
    wall: "壁",
    light: "光の色",
    add: "メッセージに追加",
    empty: "先に名前を入力してください。",
    note: "イメージです。実際の文字はロゴに合わせて作ります。",
  },
  ko: {
    wall: "벽",
    light: "불빛 색",
    add: "메시지에 추가",
    empty: "먼저 이름을 입력하세요.",
    note: "예시일 뿐입니다. 실제 글자는 로고에 맞춰 만듭니다.",
  },
})

/**
 * @param title - Judul kotaknya, mis. "Coba nama toko Anda".
 * @param label - Label isian namanya, mis. "Nama toko".
 * @param example - Nama yang tampil selama isiannya kosong.
 * @param wall - Dinding awal.
 * @param light - Warna nyala awal.
 */
export function TryName({
  title,
  label,
  example,
  wall: initialWall,
  light: initialLight,
}: {
  title: string
  label: string
  example: string
  wall: WallId
  light: LightId
}) {
  const id = useId()
  const locale = useLocale()
  const text = TEXT[locale]
  const inputRef = useRef<HTMLInputElement>(null)
  const { values, setValue, setExtra } = useOrder()
  const name = values.name ?? ""
  const [wall, setWall] = useState(initialWall)
  const [light, setLight] = useState(initialLight)
  const [status, setStatus] = useState<"idle" | "empty" | "added">("idle")
  const shown = name.trim() || example

  function addToMessage() {
    if (!name.trim()) {
      setStatus("empty")
      inputRef.current?.focus()
      return
    }
    // Baris pesannya memakai label pilihan ini, mis. "Nyalanya: putih".
    setExtra("light", (lang) => ({
      line: TEXT[lang].light,
      value: LIGHTS[light][lang].toLowerCase(),
    }))
    setStatus("added")
  }

  return (
    <section
      aria-labelledby={`${id}-judul`}
      // `overflow-clip`, bukan `hidden`, supaya dindingnya bisa `sticky`.
      className="wide glass mt-20 grid overflow-clip rounded-3xl lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]"
    >
      <div
        data-wall={wall}
        data-light={light}
        // Di layar kecil dindingnya tetap kelihatan selama pilihannya diganti.
        className="wall @container grid min-h-52 place-items-center p-6 [--light-x:50%] [--light-y:50%] max-lg:sticky max-lg:top-0 max-lg:z-1 sm:min-h-72 lg:min-h-110"
      >
        <WallSeams />
        {/* Ukuran hurufnya mengecil sendiri supaya nama panjang tetap muat
            satu baris: 86% lebar dinding dibagi lebar tulisannya. */}
        <p
          style={{ "--em": textWidth(shown) } as CSSProperties}
          className="sign text-[min(6.5rem,86cqw/var(--em))] leading-tight whitespace-nowrap"
        >
          {shown}
        </p>
      </div>

      <div className="flex flex-col gap-5 border-(--line) p-5 max-lg:border-t sm:p-7 lg:border-l">
        <h2
          id={`${id}-judul`}
          className="font-heading text-2xl leading-tight font-bold tracking-tight text-balance text-foreground"
        >
          {title}
        </h2>
        <div>
          <label htmlFor={`${id}-nama`} className={labelClass}>
            {label}
          </label>
          <input
            ref={inputRef}
            id={`${id}-nama`}
            type="text"
            value={name}
            maxLength={28}
            autoComplete="off"
            placeholder={example}
            onChange={(event) => {
              setValue("name", event.target.value)
              setStatus("idle")
            }}
            className={cn(inputClass, "mt-2")}
          />
        </div>
        <Choice
          locale={locale}
          legend={text.wall}
          name={`${id}-dinding`}
          options={WALLS}
          value={wall}
          onChange={setWall}
        />
        <Choice
          locale={locale}
          legend={text.light}
          name={`${id}-nyala`}
          options={LIGHTS}
          value={light}
          onChange={(value) => {
            setLight(value)
            setStatus("idle")
          }}
        />
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <LampSwitch className="max-w-38 flex-row-reverse text-left" />
          <button
            type="button"
            onClick={addToMessage}
            className={glassButtonClass}
          >
            <MessageSquarePlus aria-hidden />
            {text.add}
          </button>
        </div>
        <ToolStatus added={status === "added"}>
          {status === "empty" ? text.empty : text.note}
        </ToolStatus>
      </div>
    </section>
  )
}

/** Satu baris pilihan berbentuk pil, dari daftar `id → nama`. */
function Choice<Id extends string>({
  locale,
  legend,
  name,
  options,
  value,
  onChange,
}: {
  locale: Locale
  legend: string
  name: string
  options: Record<Id, Localized>
  value: Id
  onChange: (value: Id) => void
}) {
  return (
    <fieldset className="min-w-0">
      <legend className={labelClass}>{legend}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {(Object.entries(options) as [Id, Localized][]).map(([id, label]) => (
          <label key={id} className={chipClass}>
            <input
              type="radio"
              name={name}
              value={id}
              checked={id === value}
              onChange={() => onChange(id)}
              className="sr-only"
            />
            {label[locale]}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

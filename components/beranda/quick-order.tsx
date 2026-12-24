"use client"

/**
 * Pemesan cepat di hero Beranda: pilih produk, isi ukuran, jumlah, dan
 * tanggal, lalu kirim pesan WhatsApp yang sudah tersusun rapi. Barangnya
 * digambar berskala menurut ukuran yang diisi (`SizeDrawing`), supaya
 * pengunjung yang belum terbiasa dengan ukuran cetak bisa membayangkannya.
 *
 * Isian awal setiap produk adalah contoh yang bisa diganti. Semua isian
 * boleh kosong; baris yang kosong tetap ada di pesan sebagai isian untuk
 * pelanggan.
 *
 * Client Component karena menyimpan isian formulir di state. Daftar produk
 * dikirim dari server lewat `options`, jadi data katalog dan fotonya tidak
 * ikut masuk ke JavaScript browser.
 */
import { useId, useState, type ComponentProps } from "react"

import {
  comparesWithPerson,
  SizeDrawing,
} from "@/components/beranda/size-drawing"
import { ChevronDown } from "@/components/icons"
import { whatsappButtonClass } from "@/components/kontak/button-styles"
import { useLocale } from "@/components/locale-provider"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { whatsappHref, whatsappMessage } from "@/lib/contact"
import { parseDateInput } from "@/lib/dates"
import { INTL_LOCALE, localized, type Locale } from "@/lib/i18n"
import type { OrderDefaults } from "@/lib/products"
import { cn } from "@/lib/utils"

/**
 * Satu pilihan produk: nama dalam bahasa halaman, isian awalnya, dan nama
 * Indonesianya untuk terjemahan pesan.
 */
export type QuickOrderOption = {
  title: string
  order: OrderDefaults
  indonesian: string
}

const TEXT = localized({
  id: {
    title: "Pesan cepat",
    product: "Mau cetak apa?",
    other: "Lainnya",
    name: "Nama barang",
    namePlaceholder: "Misalnya undangan",
    length: "Panjang",
    width: "Lebar",
    height: "Tinggi",
    quantity: "Jumlah",
    date: "Dibutuhkan",
    file: "File desain",
    hasFile: "Sudah ada",
    noFile: "Perlu dibantu",
    card: "kartu ATM",
    person: "orang setinggi 170 cm",
    compared: "dibandingkan dengan",
    send: "Kirim ke WhatsApp",
    note: "Belum yakin ukurannya? Kirim saja, nanti dibantu admin.",
    opening: "saya mau pesan cetak.",
    lines: {
      product: "Produk",
      size: "Ukuran",
      quantity: "Jumlah",
      date: "Dibutuhkan tanggal",
      file: "File desain",
      ready: "sudah ada",
      help: "belum ada, perlu dibantu",
    },
  },
  en: {
    title: "Quick order",
    product: "What would you like to print?",
    other: "Other",
    name: "Item",
    namePlaceholder: "For example invitations",
    length: "Length",
    width: "Width",
    height: "Height",
    quantity: "Quantity",
    date: "Needed by",
    file: "Design file",
    hasFile: "I have it",
    noFile: "I need help",
    card: "bank card",
    person: "a person 170 cm tall",
    compared: "compared with",
    send: "Send to WhatsApp",
    note: "Not sure about the size? Send it anyway and our admin will help.",
    opening: "I would like to place a print order.",
    lines: {
      product: "Product",
      size: "Size",
      quantity: "Quantity",
      date: "Needed by",
      file: "Design file",
      ready: "ready",
      help: "not yet, I need help",
    },
  },
  ms: {
    title: "Tempahan pantas",
    product: "Mahu cetak apa?",
    other: "Lain-lain",
    name: "Nama barang",
    namePlaceholder: "Contohnya kad jemputan",
    length: "Panjang",
    width: "Lebar",
    height: "Tinggi",
    quantity: "Kuantiti",
    date: "Diperlukan",
    file: "Fail reka bentuk",
    hasFile: "Sudah ada",
    noFile: "Perlu bantuan",
    card: "kad ATM",
    person: "orang setinggi 170 cm",
    compared: "berbanding dengan",
    send: "Hantar ke WhatsApp",
    note: "Belum pasti saiznya? Hantar sahaja, admin akan membantu.",
    opening: "saya ingin membuat tempahan cetakan.",
    lines: {
      product: "Produk",
      size: "Saiz",
      quantity: "Kuantiti",
      date: "Diperlukan pada",
      file: "Fail reka bentuk",
      ready: "sudah ada",
      help: "belum ada, perlukan bantuan",
    },
  },
  zh: {
    title: "快速下单",
    product: "想印什么？",
    other: "其他",
    name: "物品名称",
    namePlaceholder: "例如请柬",
    length: "长",
    width: "宽",
    height: "高",
    quantity: "数量",
    date: "需要日期",
    file: "设计文件",
    hasFile: "已有",
    noFile: "需要协助",
    card: "银行卡",
    person: "身高170 cm的人",
    compared: "对比",
    send: "发送到 WhatsApp",
    note: "不确定尺寸？直接发送，客服会帮您。",
    opening: "我想下一个印刷订单。",
    lines: {
      product: "产品",
      size: "尺寸",
      quantity: "数量",
      date: "需要日期",
      file: "设计文件",
      ready: "已有",
      help: "还没有，需要协助",
    },
  },
  ja: {
    title: "かんたん注文",
    product: "何を印刷しますか？",
    other: "その他",
    name: "品名",
    namePlaceholder: "例：招待状",
    length: "長さ",
    width: "幅",
    height: "高さ",
    quantity: "数量",
    date: "必要な日",
    file: "デザインデータ",
    hasFile: "あり",
    noFile: "相談したい",
    card: "カード",
    person: "身長170 cmの人",
    compared: "比較対象：",
    send: "WhatsAppに送る",
    note: "サイズが未定でも、そのまま送ってください。担当者がお手伝いします。",
    opening: "印刷を注文したいです。",
    lines: {
      product: "製品",
      size: "サイズ",
      quantity: "数量",
      date: "必要な日",
      file: "デザインデータ",
      ready: "あり",
      help: "まだない（サポート希望）",
    },
  },
  ko: {
    title: "빠른 주문",
    product: "무엇을 인쇄하시나요?",
    other: "기타",
    name: "품목",
    namePlaceholder: "예: 초대장",
    length: "길이",
    width: "너비",
    height: "높이",
    quantity: "수량",
    date: "필요한 날짜",
    file: "디자인 파일",
    hasFile: "있음",
    noFile: "도움 필요",
    card: "카드",
    person: "키 170 cm인 사람",
    compared: "비교 대상:",
    send: "WhatsApp으로 보내기",
    note: "크기를 아직 모르셔도 보내 주세요. 담당자가 도와드립니다.",
    opening: "인쇄 주문을 하고 싶습니다.",
    lines: {
      product: "제품",
      size: "크기",
      quantity: "수량",
      date: "필요한 날짜",
      file: "디자인 파일",
      ready: "있음",
      help: "없음, 도움 필요",
    },
  },
})

/**
 * Bentuk untuk produk di luar daftar. Ukurannya hanya dipakai gambar;
 * isiannya dibiarkan kosong karena barangnya belum diketahui.
 */
const OTHER: OrderDefaults = {
  shape: "sheet",
  unit: "cm",
  size: [50, 50],
  quantity: 1,
}

const SHIRT_SIZES = ["S", "M", "L", "XL"]

/** Lebar kolom di kisi 12 kolom, menurut banyaknya isian sebaris. */
const CELL_SPAN: Record<number, string> = {
  3: "col-span-4",
  4: "col-span-3",
}

const controlClass =
  "block h-10.5 w-full min-w-0 appearance-none bg-transparent pr-2.5 pb-1 text-lg font-medium text-white outline-none placeholder:font-normal placeholder:text-white/50 sm:text-xl"

/** "2026-12-11" → "Jumat, 11 Desember 2026" (atau "Friday 11 December 2026"). */
function formatDate(value: string, locale: Locale): string {
  const date = parseDateInput(value)
  if (!date) return ""
  return new Intl.DateTimeFormat(INTL_LOCALE[locale], {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date)
}

/** Angka yang diketik ("5,5" atau "5.5") → bilangan; 0 bila bukan angka. */
function parseNumber(value: string): number {
  const number = Number(value.trim().replace(",", "."))
  return Number.isFinite(number) && number > 0 ? number : 0
}

/** "500 box"; Mandarin, Jepang, dan Korea ditulis tanpa spasi ("500盒"). */
function withCounter(
  quantity: string,
  order: OrderDefaults,
  locale: Locale
): string {
  const counter = order.counter?.[locale]
  if (!quantity || !counter) return quantity
  const gap = locale === "zh" || locale === "ja" || locale === "ko" ? "" : " "
  return `${quantity}${gap}${counter}`
}

/**
 * @param options - Produk yang bisa dipilih, urut tampil.
 * @param className - Class tambahan untuk kartu pembungkus.
 */
export function QuickOrder({
  options,
  className,
}: {
  options: QuickOrderOption[]
  className?: string
}) {
  const id = useId()
  const locale = useLocale()
  const text = TEXT[locale]

  /** Isian ukuran & jumlah awal sebuah produk; kosong untuk "Lainnya". */
  const initialValues = (option: QuickOrderOption | undefined) => {
    const format = (value: number) => value.toLocaleString(INTL_LOCALE[locale])
    return option
      ? {
          size: option.order.size.map(format),
          quantity: format(option.order.quantity),
        }
      : { size: OTHER.size.map(() => ""), quantity: "" }
  }

  // Indeks produk di `options`; sama dengan panjangnya berarti "Lainnya".
  const [index, setIndex] = useState(0)
  const [values, setValues] = useState(() => initialValues(options[0]))
  const [name, setName] = useState("")
  const [date, setDate] = useState("")
  const [hasFile, setHasFile] = useState(true)

  const selected = options.at(index)
  const order = selected?.order ?? OTHER
  const isShirt = order.shape === "shirt"
  const isBox = order.shape === "box"
  const titles = [...options.map((option) => option.title), text.other]

  const numbers = values.size.map(parseNumber)
  const shirtTotal = numbers.reduce((sum, value) => sum + value, 0)
  const sizeText = values.size.some((value) => value.trim())
    ? `${values.size.map((value) => value.trim() || "…").join(" × ")} ${order.unit}`
    : ""
  const shirtText = SHIRT_SIZES.map((size, i) =>
    numbers[i] > 0 ? `${size} ${values.size[i].trim()}` : ""
  )
    .filter(Boolean)
    .join(", ")

  // Untuk terjemahan Indonesianya (`lang` "id"), nama produknya diambil dari
  // `indonesian`; yang diketik pengunjung tetap apa adanya.
  const message = whatsappMessage(
    locale,
    (lang) => {
      const labels = TEXT[lang].lines
      const title = lang === locale ? selected?.title : selected?.indonesian
      const quantity = isShirt
        ? shirtText
        : withCounter(values.quantity.trim(), order, lang)
      return {
        opening: TEXT[lang].opening,
        fields: [
          `${labels.product}: ${title ?? name.trim()}`,
          ...(isShirt ? [] : [`${labels.size}: ${sizeText}`]),
          `${labels.quantity}: ${quantity}`,
          `${labels.date}: ${date ? formatDate(date, lang) : ""}`,
          `${labels.file}: ${hasFile ? labels.ready : labels.help}`,
        ],
      }
    },
    { translateValues: true }
  )

  // Ukuran yang kosong digambar dengan ukuran contoh, tanpa tulisan ukuran.
  const factor = order.unit === "m" ? 100 : 1
  const cm = order.size.map((value, i) => (numbers[i] || value) * factor)
  const sizeLabel = (i: number) =>
    numbers[i] ? `${values.size[i].trim()} ${order.unit}` : ""
  const shirtLabel = withCounter(
    shirtTotal.toLocaleString(INTL_LOCALE[locale]),
    order,
    locale
  )
  const drawingLabel = isShirt
    ? `${titles[index]}: ${shirtLabel}`
    : `${`${titles[index]} ${sizeText}`.trim()}, ${text.compared} ${
        comparesWithPerson(order.shape, cm) ? text.person : text.card
      }`

  const sizeNames = isShirt
    ? SHIRT_SIZES
    : isBox
      ? [text.length, text.width, text.height]
      : [text.width, text.height]
  const span = CELL_SPAN[sizeNames.length + (isShirt ? 0 : 1)]

  const setSize = (i: number, value: string) =>
    setValues((current) => ({
      ...current,
      size: current.size.map((old, j) => (j === i ? value : old)),
    }))

  return (
    <div
      className={cn(
        "overflow-hidden rounded-3xl border border-white/15 bg-neutral-950/60 shadow-2xl shadow-black/40 backdrop-blur-xl",
        className
      )}
    >
      <h2 className="sr-only">{text.title}</h2>
      <SizeDrawing
        shape={order.shape}
        cm={cm}
        widthLabel={sizeLabel(0)}
        heightLabel={sizeLabel(isBox ? 2 : 1)}
        personLabel="170 cm"
        cardLabel={text.card}
        shirtLabel={shirtLabel}
        label={drawingLabel}
      />

      <div className="px-4.5 pt-3 pb-5 sm:px-7 sm:pt-4.5 sm:pb-6.5">
        {/* Radio asli disembunyikan agar tetap bisa dipilih dengan tombol
            panah dan dibacakan screen reader sebagai satu grup. */}
        <fieldset className="min-w-0">
          <legend className="sr-only">{text.product}</legend>
          <div className="flex flex-wrap gap-x-4.5 sm:gap-x-5.5">
            {titles.map((title, i) => (
              <label
                key={title}
                className="group relative flex h-11 cursor-pointer items-center text-base text-white/70 transition-colors hover:text-white has-checked:font-semibold has-checked:text-white sm:text-[1.0625rem]"
              >
                <input
                  type="radio"
                  name={`${id}-produk`}
                  value={title}
                  checked={i === index}
                  onChange={() => {
                    setIndex(i)
                    setValues(initialValues(options.at(i)))
                  }}
                  className="sr-only"
                />
                <span className="rounded-xs border-b-2 border-transparent py-0.5 group-has-checked:border-cyan-300 group-has-focus-visible:ring-3 group-has-focus-visible:ring-cyan-300/40">
                  {title}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="mt-3.5 grid grid-cols-12 overflow-hidden rounded-xl border border-white/20">
          {!selected && (
            <Cell label={text.name} className="col-span-12">
              <input
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder={text.namePlaceholder}
                autoComplete="off"
                className={controlClass}
              />
            </Cell>
          )}
          {sizeNames.map((label, i) => (
            <Cell
              key={label}
              label={label}
              suffix={isShirt ? undefined : order.unit}
              className={span}
            >
              <input
                type="text"
                inputMode={isShirt ? "numeric" : "decimal"}
                maxLength={7}
                value={values.size[i]}
                onChange={(event) => setSize(i, event.target.value)}
                autoComplete="off"
                className={controlClass}
              />
            </Cell>
          ))}
          {!isShirt && (
            <Cell
              label={text.quantity}
              suffix={order.counter?.[locale]}
              // Empat isian sebaris terlalu sempit untuk satuan di HP.
              suffixClassName={isBox ? "max-sm:hidden" : undefined}
              className={span}
            >
              <input
                type="text"
                inputMode="numeric"
                maxLength={9}
                value={values.quantity}
                onChange={(event) =>
                  setValues((current) => ({
                    ...current,
                    quantity: event.target.value,
                  }))
                }
                autoComplete="off"
                className={controlClass}
              />
            </Cell>
          )}
          <Cell label={text.date} className="col-span-6">
            {/* `color-scheme: dark` agar ikon kalender bawaan browser terlihat. */}
            <input
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
              className={cn(controlClass, "text-base [color-scheme:dark]")}
            />
          </Cell>
          <Cell label={text.file} className="col-span-6">
            <select
              value={hasFile ? "ada" : "belum"}
              onChange={(event) => setHasFile(event.target.value === "ada")}
              className={cn(
                controlClass,
                "cursor-pointer pr-8 text-ellipsis *:bg-neutral-900"
              )}
            >
              <option value="ada">{text.hasFile}</option>
              <option value="belum">{text.noFile}</option>
            </select>
            <ChevronDown
              aria-hidden
              className="pointer-events-none absolute right-3 bottom-4 size-3.5"
            />
          </Cell>
        </div>

        <a
          href={whatsappHref(message)}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(whatsappButtonClass, "mt-4.5 h-14.5 w-full text-lg")}
        >
          <WhatsAppIcon className="size-5" />
          {text.send}
        </a>
        <p className="mt-3 text-center text-sm text-balance text-white/65">
          {text.note}
        </p>
      </div>
    </div>
  )
}

/** Satu sel isian: label kecil di atas, isian di bawah, satuan di kanan. */
function Cell({
  label,
  suffix,
  suffixClassName,
  className,
  children,
  ...props
}: ComponentProps<"label"> & {
  label: string
  suffix?: string
  suffixClassName?: string
}) {
  return (
    <label
      className={cn(
        "relative block min-w-0 pt-2.5 pl-3 shadow-[1px_0_#ffffff33,0_1px_#ffffff33] has-focus-visible:bg-cyan-300/15 has-focus-visible:inset-ring-2 has-focus-visible:inset-ring-cyan-300/70 sm:pl-4",
        className
      )}
      {...props}
    >
      <span className="block truncate text-sm text-white/70">{label}</span>
      {children}
      {suffix && (
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute right-2.5 bottom-3.25 text-sm text-white/70 sm:right-3 sm:text-base",
            suffixClassName
          )}
        >
          {suffix}
        </span>
      )}
    </label>
  )
}

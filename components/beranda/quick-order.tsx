"use client"

/**
 * Pemesan cepat di hero Beranda: pilih produk, isi jumlah & ukuran, pilih
 * tanggal dibutuhkan, lalu kirim pesan WhatsApp yang sudah tersusun rapi.
 *
 * Melanjutkan pola pemilih keperluan di halaman Kontak (`IntentPicker`):
 * admin langsung menerima produk, jumlah, tanggal, dan status file tanpa
 * perlu bertanya ulang. Semua isian boleh kosong; baris yang kosong tetap
 * ada di pesan sebagai isian untuk pelanggan.
 *
 * Client Component karena menyimpan isian formulir di state. Daftar produk
 * dikirim dari server lewat `options` (hanya nama + contoh isian), jadi data
 * katalog dan fotonya tidak ikut masuk ke JavaScript browser.
 */
import { useId, useState } from "react"
import { ArrowRight, ChevronDown } from "lucide-react"

import { whatsappButtonClass } from "@/components/kontak/button-styles"
import { useLocale } from "@/components/locale-provider"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { whatsappHref, whatsappMessage } from "@/lib/contact"
import { parseDateInput } from "@/lib/dates"
import { INTL_LOCALE, localized, type Locale } from "@/lib/i18n"
import { cn } from "@/lib/utils"

/**
 * Satu pilihan produk: nama dan contoh isian jumlah & ukuran dalam bahasa
 * halaman, dan nama Indonesianya untuk terjemahan pesan.
 */
export type QuickOrderOption = {
  title: string
  example: string
  indonesian: string
}

const TEXT = localized({
  id: {
    title: "Pesan cepat",
    lead: "Isi tiga hal, pesan WhatsApp tersusun otomatis.",
    time: "± 1 menit",
    product: "1. Mau cetak apa?",
    // Pilihan untuk produk di luar daftar.
    other: "Lainnya",
    amount: "2. Jumlah & ukuran",
    amountPlaceholder: "Produk, ukuran, dan jumlah",
    date: "3. Dibutuhkan tanggal",
    file: "File desain",
    hasFile: "File sudah ada",
    noFile: "Belum ada desain",
    preview: "Lihat pesan yang akan terkirim",
    send: "Kirim ke WhatsApp",
    note: "Bertanya dulu tidak mengikat. Pesan masih bisa diubah sebelum dikirim.",
    opening: "saya mau pesan cetak.",
    lines: {
      product: "Produk",
      amount: "Jumlah & ukuran",
      date: "Dibutuhkan tanggal",
      file: "File desain",
      ready: "sudah ada",
      help: "belum ada, perlu dibantu",
    },
  },
  en: {
    title: "Quick order",
    lead: "Fill in three things, and the WhatsApp message is written for you.",
    time: "± 1 minute",
    product: "1. What would you like to print?",
    other: "Other",
    amount: "2. Quantity & size",
    amountPlaceholder: "Product, size and quantity",
    date: "3. Needed by",
    file: "Design file",
    hasFile: "I have the file",
    noFile: "No design yet",
    preview: "See the message that will be sent",
    send: "Send to WhatsApp",
    note: "Asking first is no obligation. You can still edit the message before sending it.",
    opening: "I would like to place a print order.",
    lines: {
      product: "Product",
      amount: "Quantity & size",
      date: "Needed by",
      file: "Design file",
      ready: "ready",
      help: "not yet, I need help",
    },
  },
  ms: {
    title: "Tempahan pantas",
    lead: "Isi tiga perkara, mesej WhatsApp tersusun secara automatik.",
    time: "± 1 minit",
    product: "1. Mahu cetak apa?",
    other: "Lain-lain",
    amount: "2. Kuantiti & saiz",
    amountPlaceholder: "Produk, saiz dan kuantiti",
    date: "3. Diperlukan pada",
    file: "Fail reka bentuk",
    hasFile: "Fail sudah ada",
    noFile: "Belum ada reka bentuk",
    preview: "Lihat mesej yang akan dihantar",
    send: "Hantar ke WhatsApp",
    note: "Bertanya dahulu tidak mengikat. Mesej masih boleh diubah sebelum dihantar.",
    opening: "saya ingin membuat tempahan cetakan.",
    lines: {
      product: "Produk",
      amount: "Kuantiti & saiz",
      date: "Diperlukan pada",
      file: "Fail reka bentuk",
      ready: "sudah ada",
      help: "belum ada, perlukan bantuan",
    },
  },
  zh: {
    title: "快速下单",
    lead: "填写三项，WhatsApp 消息自动生成。",
    time: "约 1 分钟",
    product: "1. 想印什么？",
    other: "其他",
    amount: "2. 数量和尺寸",
    amountPlaceholder: "产品、尺寸和数量",
    date: "3. 需要日期",
    file: "设计文件",
    hasFile: "已有文件",
    noFile: "还没有设计",
    preview: "查看将要发送的消息",
    send: "发送到 WhatsApp",
    note: "咨询不代表必须下单。发送前仍可修改消息。",
    opening: "我想下一个印刷订单。",
    lines: {
      product: "产品",
      amount: "数量和尺寸",
      date: "需要日期",
      file: "设计文件",
      ready: "已有",
      help: "还没有，需要协助",
    },
  },
  ja: {
    title: "かんたん注文",
    lead: "3つの項目を入力すると、WhatsAppのメッセージが自動で作成されます。",
    time: "約1分",
    product: "1. 何を印刷しますか？",
    other: "その他",
    amount: "2. 数量とサイズ",
    amountPlaceholder: "製品、サイズ、数量",
    date: "3. 必要な日",
    file: "デザインデータ",
    hasFile: "データあり",
    noFile: "デザインはまだ",
    preview: "送信されるメッセージを見る",
    send: "WhatsAppに送る",
    note: "お問い合わせだけでも大丈夫です。送信前にメッセージを編集できます。",
    opening: "印刷を注文したいです。",
    lines: {
      product: "製品",
      amount: "数量・サイズ",
      date: "必要な日",
      file: "デザインデータ",
      ready: "あり",
      help: "まだない（サポート希望）",
    },
  },
  ko: {
    title: "빠른 주문",
    lead: "세 가지만 입력하면 WhatsApp 메시지가 자동으로 작성됩니다.",
    time: "약 1분",
    product: "1. 무엇을 인쇄하시나요?",
    other: "기타",
    amount: "2. 수량 및 크기",
    amountPlaceholder: "제품, 크기, 수량",
    date: "3. 필요한 날짜",
    file: "디자인 파일",
    hasFile: "파일 있음",
    noFile: "디자인 없음",
    preview: "보낼 메시지 보기",
    send: "WhatsApp으로 보내기",
    note: "문의만 하셔도 괜찮습니다. 보내기 전에 메시지를 수정할 수 있습니다.",
    opening: "인쇄 주문을 하고 싶습니다.",
    lines: {
      product: "제품",
      amount: "수량 및 크기",
      date: "필요한 날짜",
      file: "디자인 파일",
      ready: "있음",
      help: "없음, 도움 필요",
    },
  },
})

/** Gaya kolom isian di atas latar gelap. `text-base` mencegah zoom otomatis di iPhone. */
const inputClass =
  "mt-2 h-12 w-full rounded-xl border border-white/15 bg-white/10 px-4 text-base text-white outline-none transition-colors placeholder:text-white/40 hover:border-white/25 focus-visible:border-cyan-300 focus-visible:ring-3 focus-visible:ring-cyan-300/30"

/** Gaya pilihan berbentuk pil (radio asli disembunyikan). */
const chipClass =
  "inline-flex h-10 cursor-pointer items-center rounded-full border border-white/15 bg-white/5 px-3.5 text-sm font-medium text-white/85 transition-colors hover:bg-white/10 has-checked:border-cyan-300 has-checked:bg-cyan-300/15 has-checked:text-white has-focus-visible:ring-3 has-focus-visible:ring-cyan-300/40"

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
  const titles = [...options.map((option) => option.title), text.other]
  const [product, setProduct] = useState(titles[0])
  const [amount, setAmount] = useState("")
  const [date, setDate] = useState("")
  const [hasFile, setHasFile] = useState(true)

  const selected = options.find((option) => option.title === product)
  // Untuk terjemahan Indonesianya (`lang` "id"), nama produknya diambil dari
  // `indonesian`; jumlah & ukuran yang diketik pengunjung tetap apa adanya.
  const message = whatsappMessage(
    locale,
    (lang) => {
      const labels = TEXT[lang].lines
      const name = lang === locale ? product : (selected?.indonesian ?? "")
      return {
        opening: TEXT[lang].opening,
        fields: [
          `${labels.product}: ${selected ? name : ""}`,
          `${labels.amount}: ${amount.trim()}`,
          `${labels.date}: ${date ? formatDate(date, lang) : ""}`,
          `${labels.file}: ${hasFile ? labels.ready : labels.help}`,
        ],
      }
    },
    { translateValues: true }
  )

  return (
    <div
      className={cn(
        "rounded-3xl border border-white/15 bg-neutral-950/60 p-5 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-7",
        className
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="font-heading text-xl font-bold text-white">
            {text.title}
          </h2>
          <p className="mt-1 text-sm text-white/65">{text.lead}</p>
        </div>
        <span className="shrink-0 rounded-full bg-[#25D366]/15 px-2.5 py-1 text-xs font-semibold text-[#6ff29b]">
          {text.time}
        </span>
      </div>

      {/* 1. Produk. Radio asli disembunyikan agar tetap bisa dipilih dengan
          tombol panah dan dibacakan screen reader sebagai satu grup. */}
      <fieldset className="mt-6 min-w-0">
        <legend className="text-sm font-semibold text-white">
          {text.product}
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {titles.map((title) => (
            <label key={title} className={chipClass}>
              <input
                type="radio"
                name={`${id}-produk`}
                value={title}
                checked={title === product}
                onChange={() => setProduct(title)}
                className="sr-only"
              />
              {title}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-5 grid gap-4 sm:grid-cols-[1.35fr_1fr]">
        <div>
          <label
            htmlFor={`${id}-jumlah`}
            className="text-sm font-semibold text-white"
          >
            {text.amount}
          </label>
          <input
            id={`${id}-jumlah`}
            type="text"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            placeholder={
              selected ? selected.example : text.amountPlaceholder
            }
            className={inputClass}
          />
        </div>
        <div>
          <label
            htmlFor={`${id}-tanggal`}
            className="text-sm font-semibold text-white"
          >
            {text.date}
          </label>
          {/* `color-scheme: dark` agar ikon kalender bawaan browser terlihat. */}
          <input
            id={`${id}-tanggal`}
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
            className={cn(inputClass, "[color-scheme:dark]")}
          />
        </div>
      </div>

      <fieldset className="mt-5">
        <legend className="sr-only">{text.file}</legend>
        <div className="grid grid-cols-2 gap-1 rounded-full border border-white/15 bg-white/5 p-1 text-sm">
          {[
            { value: true, label: text.hasFile },
            { value: false, label: text.noFile },
          ].map((option) => (
            <label
              key={option.label}
              className="flex h-10 cursor-pointer items-center justify-center rounded-full text-white/70 transition-colors hover:text-white has-checked:bg-white has-checked:font-semibold has-checked:text-neutral-950 has-focus-visible:ring-3 has-focus-visible:ring-cyan-300/40"
            >
              <input
                type="radio"
                name={`${id}-file`}
                value={option.value ? "ada" : "belum"}
                checked={hasFile === option.value}
                onChange={() => setHasFile(option.value)}
                className="sr-only"
              />
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>

      {/* Pratinjau pesan, tertutup secara bawaan agar kartu tetap ringkas. */}
      <details className="group mt-5 rounded-2xl border border-white/10 bg-black/25">
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-2xl px-4 py-2.5 text-sm font-medium text-white/80 outline-none focus-visible:ring-3 focus-visible:ring-cyan-300/40 [&::-webkit-details-marker]:hidden">
          {text.preview}
          <ChevronDown
            aria-hidden
            className="size-4 shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none"
          />
        </summary>
        <p className="px-4 pb-4 text-sm leading-relaxed whitespace-pre-line text-green-50">
          {message}
        </p>
      </details>

      <a
        href={whatsappHref(message)}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          whatsappButtonClass,
          "mt-5 h-13 w-full has-data-[icon=inline-end]:pr-6"
        )}
      >
        <WhatsAppIcon className="size-5" />
        {text.send}
        <ArrowRight
          data-icon="inline-end"
          className="transition-transform group-hover/button:translate-x-0.5"
        />
      </a>
      <p className="mt-3 text-center text-xs text-white/55">
        {text.note}
      </p>
    </div>
  )
}

"use client"

/**
 * Pemilih keperluan + pratinjau pesan WhatsApp (bagian kanan hero halaman
 * Kontak, dari Konsep A "Chat Dulu").
 *
 * Pengunjung memilih keperluannya, lalu tombol "Kirim lewat WhatsApp" membuka
 * chat dengan pesan yang sudah terisi format rapi. Admin langsung menerima
 * informasi yang dibutuhkan (produk, jumlah, tanggal) tanpa bertanya ulang.
 *
 * Client Component karena menyimpan pilihan keperluan di state.
 */
import { useState } from "react"
import {
  ArrowRight,
  Building,
  Ellipsis,
  Package,
  PenLine,
  Tag,
  type LucideIcon,
} from "lucide-react"

import { whatsappButtonClass } from "@/components/kontak/button-styles"
import { useLocale } from "@/components/locale-provider"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import {
  CONTACT,
  emailHref,
  phoneHref,
  whatsappHref,
  whatsappMessage,
} from "@/lib/contact"
import { localized, type Localized } from "@/lib/i18n"
import { cn } from "@/lib/utils"

/** Satu pilihan keperluan beserta templat pesan WhatsApp-nya. */
type Intent = {
  id: string
  label: Localized
  icon: LucideIcon
  /**
   * Kalimat pembuka dan baris isian yang otomatis terisi di WhatsApp.
   * Isian dalam (kurung) adalah contoh untuk pelanggan.
   */
  opening: Localized
  fields: Localized<string[]>
}

const INTENTS: Intent[] = [
  {
    id: "harga",
    label: { id: "Minta harga", en: "Ask for a price" },
    icon: Tag,
    opening: { id: "saya mau minta harga.", en: "I would like a price." },
    fields: {
      id: [
        "Produk: (contoh: spanduk 3 × 1 m)",
        "Jumlah:",
        "Bahan / ukuran:",
        "Dibutuhkan tanggal:",
        "File desain: sudah ada / belum",
      ],
      en: [
        "Product: (e.g. banner 3 × 1 m)",
        "Quantity:",
        "Material / size:",
        "Needed by:",
        "Design file: ready / not yet",
      ],
    },
  },
  {
    id: "desain",
    label: { id: "Konsultasi desain", en: "Design advice" },
    icon: PenLine,
    opening: {
      id: "saya mau konsultasi desain.",
      en: "I would like some advice on a design.",
    },
    fields: {
      id: [
        "Untuk produk:",
        "Ide atau contoh referensi:",
        "Sudah punya logo: ya / belum",
        "Dibutuhkan tanggal:",
      ],
      en: [
        "For which product:",
        "Idea or reference example:",
        "Have a logo: yes / no",
        "Needed by:",
      ],
    },
  },
  {
    id: "status",
    label: { id: "Cek status pesanan", en: "Check an order" },
    icon: Package,
    opening: {
      id: "saya mau cek status pesanan.",
      en: "I would like to check the status of my order.",
    },
    fields: {
      id: ["Nama pemesan:", "Nomor nota / referensi:", "Tanggal pesan:"],
      en: ["Name on the order:", "Receipt / reference number:", "Order date:"],
    },
  },
  {
    id: "perusahaan",
    label: { id: "Pesanan perusahaan", en: "Company order" },
    icon: Building,
    opening: {
      id: "saya dari (nama perusahaan / instansi).",
      en: "I am from (company / institution name).",
    },
    fields: {
      id: [
        "Kebutuhan cetak:",
        "Perkiraan jumlah:",
        "Perlu penawaran resmi (PDF) & invoice: ya / tidak",
      ],
      en: [
        "What we need printed:",
        "Estimated quantity:",
        "Need a formal quotation (PDF) & invoice: yes / no",
      ],
    },
  },
  {
    id: "lainnya",
    label: { id: "Lainnya", en: "Other" },
    icon: Ellipsis,
    opening: {
      id: "saya ingin bertanya tentang:",
      en: "I would like to ask about:",
    },
    fields: { id: [], en: [] },
  },
]

const TEXT = localized(
  {
    pick: "1. Pilih keperluan",
    check: "2. Periksa pesan Anda",
    admin: `Admin ${CONTACT.name}`,
    replies: (time: string) => `Biasanya membalas ± ${time}`,
    channel: "Lewat WhatsApp",
    editable: "Pesan tetap bisa Anda ubah sebelum dikirim",
    send: "Kirim lewat WhatsApp",
    noWhatsapp: "Tidak memakai WhatsApp?",
    call: "Telepon",
    or: "atau",
    email: "kirim email",
  },
  {
    pick: "1. Choose what you need",
    check: "2. Check your message",
    admin: `${CONTACT.name} admin`,
    replies: (time: string) => `Usually replies in ± ${time}`,
    channel: "On WhatsApp",
    editable: "You can still edit the message before sending it",
    send: "Send on WhatsApp",
    noWhatsapp: "Not on WhatsApp?",
    call: "Call",
    or: "or",
    email: "send an email",
  }
)

/** Inisial nama usaha untuk avatar admin, mis. "Mia Printing" → "MP". */
const INITIALS = CONTACT.name
  .split(" ")
  .map((word) => word[0])
  .join("")
  .slice(0, 2)
  .toUpperCase()

/**
 * Komponen pemilih keperluan.
 *
 * @param className - Class tambahan untuk kartu pembungkus.
 */
export function IntentPicker({ className }: { className?: string }) {
  const locale = useLocale()
  const text = TEXT[locale]
  const [selectedId, setSelectedId] = useState(INTENTS[0].id)
  const selected =
    INTENTS.find((intent) => intent.id === selectedId) ?? INTENTS[0]
  const message = whatsappMessage(
    locale,
    selected.opening[locale],
    selected.fields[locale]
  )
  const { phone, email, responseTime } = CONTACT

  return (
    <div
      className={cn(
        "rounded-3xl border border-white/10 bg-white/5 p-6 shadow-lg shadow-black/10 backdrop-blur-md sm:p-7",
        className
      )}
    >
      {/* Langkah 1: pilihan keperluan. Memakai radio asli yang disembunyikan,
          agar bisa dipilih dengan keyboard (tombol panah) dan dibacakan
          screen reader sebagai satu grup pilihan. */}
      <fieldset className="min-w-0">
        <legend className="text-sm font-semibold">{text.pick}</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {INTENTS.map(({ id, label, icon: Icon }) => (
            <label
              key={id}
              className="group/chip inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 text-[0.9375rem] font-medium text-foreground/85 transition-colors hover:bg-white/10 hover:text-foreground has-checked:border-cyan-400 has-checked:bg-cyan-400/15 has-checked:text-foreground has-focus-visible:ring-3 has-focus-visible:ring-cyan-300/50"
            >
              <input
                type="radio"
                name="keperluan"
                value={id}
                checked={id === selectedId}
                onChange={() => setSelectedId(id)}
                className="sr-only"
              />
              <Icon
                aria-hidden
                className="size-4.5 shrink-0 text-muted-foreground group-has-checked/chip:text-cyan-300"
              />
              {label[locale]}
            </label>
          ))}
        </div>
      </fieldset>

      {/* Langkah 2: pratinjau pesan yang akan terisi di WhatsApp. */}
      <figure className="mt-6" aria-labelledby="pratinjau-pesan">
        <p id="pratinjau-pesan" className="text-sm font-semibold">
          {text.check}
        </p>
        <div className="mt-3 rounded-2xl border border-white/10 bg-black/30 p-4">
          <div className="flex items-center gap-3">
            <span
              aria-hidden
              className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white font-heading text-sm font-bold text-neutral-950"
            >
              {INITIALS}
            </span>
            <div className="min-w-0">
              <p className="text-[0.9375rem] font-semibold">{text.admin}</p>
              <p className="text-[0.8125rem] text-muted-foreground">
                {responseTime
                  ? text.replies(responseTime[locale])
                  : text.channel}
              </p>
            </div>
          </div>
          {/* Gelembung chat; `whitespace-pre-line` menampilkan baris baru
              dari templat pesan. */}
          <p className="mt-3 ml-auto w-fit max-w-[94%] rounded-[18px_18px_6px_18px] border border-[#25D366]/30 bg-[#25D366]/15 px-4 py-3 text-[0.9375rem] leading-relaxed whitespace-pre-line text-green-50">
            {message}
          </p>
        </div>
        <figcaption className="mt-2 text-right text-xs text-muted-foreground">
          {text.editable}
        </figcaption>
      </figure>

      {/* CTA utama halaman. */}
      <a
        href={whatsappHref(message)}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          whatsappButtonClass,
          "mt-6 h-14 w-full has-data-[icon=inline-end]:pr-6"
        )}
      >
        <WhatsAppIcon className="size-5.5" />
        {text.send}
        <ArrowRight
          data-icon="inline-end"
          className="transition-transform group-hover/button:translate-x-0.5"
        />
      </a>

      {/* Jalur cadangan, hanya tampil bila nomor telepon/email sudah diisi. */}
      {(phone || email) && (
        <p className="mt-4 text-center text-sm text-muted-foreground">
          {text.noWhatsapp}{" "}
          {phone && (
            <a
              href={phoneHref(phone)}
              className="font-medium text-cyan-300 underline-offset-4 hover:underline"
            >
              {text.call} {phone.display}
            </a>
          )}
          {phone && email && ` ${text.or} `}
          {email && (
            <a
              href={emailHref(email)}
              className="font-medium text-cyan-300 underline-offset-4 hover:underline"
            >
              {text.email}
            </a>
          )}
          .
        </p>
      )}
    </div>
  )
}

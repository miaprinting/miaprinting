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
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { CONTACT, emailHref, phoneHref, whatsappHref } from "@/lib/contact"
import { cn } from "@/lib/utils"

/** Satu pilihan keperluan beserta templat pesan WhatsApp-nya. */
type Intent = {
  id: string
  label: string
  icon: LucideIcon
  /**
   * Teks yang otomatis terisi di WhatsApp. Isian dalam (kurung) adalah
   * contoh untuk pelanggan.
   */
  message: string
}

const INTENTS: Intent[] = [
  {
    id: "harga",
    label: "Minta harga",
    icon: Tag,
    message: `Halo ${CONTACT.name}, saya mau minta harga.\n\nProduk: (contoh: spanduk 3 × 1 m)\nJumlah:\nBahan / ukuran:\nDibutuhkan tanggal:\nFile desain: sudah ada / belum`,
  },
  {
    id: "desain",
    label: "Konsultasi desain",
    icon: PenLine,
    message: `Halo ${CONTACT.name}, saya mau konsultasi desain.\n\nUntuk produk:\nIde atau contoh referensi:\nSudah punya logo: ya / belum\nDibutuhkan tanggal:`,
  },
  {
    id: "status",
    label: "Cek status pesanan",
    icon: Package,
    message: `Halo ${CONTACT.name}, saya mau cek status pesanan.\n\nNama pemesan:\nNomor nota / referensi:\nTanggal pesan:`,
  },
  {
    id: "perusahaan",
    label: "Pesanan perusahaan",
    icon: Building,
    message: `Halo ${CONTACT.name}, saya dari (nama perusahaan / instansi).\n\nKebutuhan cetak:\nPerkiraan jumlah:\nPerlu penawaran resmi (PDF) & invoice: ya / tidak`,
  },
  {
    id: "lainnya",
    label: "Lainnya",
    icon: Ellipsis,
    message: `Halo ${CONTACT.name}, saya ingin bertanya tentang:`,
  },
]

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
  const [selectedId, setSelectedId] = useState(INTENTS[0].id)
  const selected =
    INTENTS.find((intent) => intent.id === selectedId) ?? INTENTS[0]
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
        <legend className="text-sm font-semibold">1. Pilih keperluan</legend>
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
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      {/* Langkah 2: pratinjau pesan yang akan terisi di WhatsApp. */}
      <figure className="mt-6" aria-labelledby="pratinjau-pesan">
        <p id="pratinjau-pesan" className="text-sm font-semibold">
          2. Periksa pesan Anda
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
              <p className="text-[0.9375rem] font-semibold">
                Admin {CONTACT.name}
              </p>
              <p className="text-[0.8125rem] text-muted-foreground">
                {responseTime
                  ? `Biasanya membalas ± ${responseTime}`
                  : "Lewat WhatsApp"}
              </p>
            </div>
          </div>
          {/* Gelembung chat; `whitespace-pre-line` menampilkan baris baru
              dari templat pesan. */}
          <p className="mt-3 ml-auto w-fit max-w-[94%] rounded-[18px_18px_6px_18px] border border-[#25D366]/30 bg-[#25D366]/15 px-4 py-3 text-[0.9375rem] leading-relaxed whitespace-pre-line text-green-50">
            {selected.message}
          </p>
        </div>
        <figcaption className="mt-2 text-right text-xs text-muted-foreground">
          Pesan tetap bisa Anda ubah sebelum dikirim
        </figcaption>
      </figure>

      {/* CTA utama halaman. */}
      <a
        href={whatsappHref(selected.message)}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          whatsappButtonClass,
          "mt-6 h-14 w-full has-data-[icon=inline-end]:pr-6"
        )}
      >
        <WhatsAppIcon className="size-5.5" />
        Kirim lewat WhatsApp
        <ArrowRight
          data-icon="inline-end"
          className="transition-transform group-hover/button:translate-x-0.5"
        />
      </a>

      {/* Jalur cadangan, hanya tampil bila nomor telepon/email sudah diisi. */}
      {(phone || email) && (
        <p className="mt-4 text-center text-sm text-muted-foreground">
          Tidak memakai WhatsApp?{" "}
          {phone && (
            <a
              href={phoneHref(phone)}
              className="font-medium text-cyan-300 underline-offset-4 hover:underline"
            >
              Telepon {phone.display}
            </a>
          )}
          {phone && email && " atau "}
          {email && (
            <a
              href={emailHref(email)}
              className="font-medium text-cyan-300 underline-offset-4 hover:underline"
            >
              kirim email
            </a>
          )}
          .
        </p>
      )}
    </div>
  )
}

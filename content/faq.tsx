/**
 * Tanya jawab umum, dipakai bersama halaman Kontak dan Beranda agar
 * jawabannya selalu sama di kedua halaman. Versi Inggrisnya ada di bawah
 * versi Indonesia; ubah keduanya bersamaan.
 *
 * TODO: sesuaikan jawaban dengan kebijakan Mia Printing (format file yang
 * diterima, layanan cetak kilat, dan minimal pemesanan).
 */
import type { ReactNode } from "react"

import type { Localized } from "@/lib/i18n"

/** Satu pertanyaan beserta jawabannya (boleh berisi teks tebal atau link). */
export type FaqItem = { question: string; answer: ReactNode }

/** Teks tebal di dalam jawaban. */
function Strong({ children }: { children: ReactNode }) {
  return <strong className="font-semibold text-foreground">{children}</strong>
}

export const GENERAL_FAQ: Localized<FaqItem[]> = {
  id: [
    {
      question: "Format file apa yang diterima?",
      answer: (
        <>
          PDF, CDR, AI, PSD, atau JPG/PNG resolusi tinggi. Lewat WhatsApp, kirim
          sebagai <Strong>Dokumen</Strong> (bukan Foto) agar kualitasnya tidak
          turun. File berukuran besar bisa dikirim lewat link Google Drive.
        </>
      ),
    },
    {
      question: "Bisa selesai hari ini?",
      answer:
        "Tergantung jenis produk dan antrean produksi. Sebutkan tanggal dibutuhkan saat chat, admin akan memastikan jadwalnya.",
    },
    {
      question: "Berapa minimal pemesanan?",
      answer:
        "Berbeda untuk setiap produk. Cetak digital cocok untuk jumlah sedikit, sedangkan offset lebih hemat untuk jumlah banyak. Sebutkan perkiraan jumlah saat chat agar admin bisa menyarankan cara cetak yang paling hemat.",
    },
  ],
  en: [
    {
      question: "Which file formats do you accept?",
      answer: (
        <>
          PDF, CDR, AI, PSD, or high-resolution JPG/PNG. On WhatsApp, send it
          as a <Strong>Document</Strong> (not a Photo) so the quality does not
          drop. Large files can be sent through a Google Drive link.
        </>
      ),
    },
    {
      question: "Can it be ready today?",
      answer:
        "It depends on the product and the production queue. Tell us the date you need it when you chat, and our admin will confirm the schedule.",
    },
    {
      question: "What is the minimum order?",
      answer:
        "It is different for each product. Digital printing suits small quantities, while offset is cheaper for large ones. Give us a rough quantity when you chat, so our admin can suggest the cheapest way to print it.",
    },
  ],
}

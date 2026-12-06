/**
 * Tanya jawab umum, dipakai bersama halaman Kontak dan Beranda agar
 * jawabannya selalu sama di kedua halaman.
 *
 * TODO: sesuaikan jawaban dengan kebijakan Mia Printing (format file yang
 * diterima, layanan cetak kilat, dan minimal pemesanan).
 */
import type { ReactNode } from "react"

/** Satu pertanyaan beserta jawabannya (boleh berisi teks tebal atau link). */
export type FaqItem = { question: string; answer: ReactNode }

export const GENERAL_FAQ: FaqItem[] = [
  {
    question: "Format file apa yang diterima?",
    answer: (
      <>
        PDF, CDR, AI, PSD, atau JPG/PNG resolusi tinggi. Lewat WhatsApp, kirim
        sebagai{" "}
        <strong className="font-semibold text-foreground">Dokumen</strong>{" "}
        (bukan Foto) agar kualitasnya tidak turun. File berukuran besar bisa
        dikirim lewat link Google Drive.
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
]

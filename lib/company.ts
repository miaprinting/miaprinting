/**
 * Data usaha untuk pelanggan perusahaan: legalitas dan ketentuan
 * pembayaran, yang biasa diminta tim pengadaan saat pendaftaran vendor.
 *
 * Dipakai bagian "Siap jadi rekanan" dan langkah "Cara pesan" di Beranda.
 *
 * TODO: isi sesuai dokumen asli. Selama `null`, baris yang membutuhkannya
 * otomatis disembunyikan, jadi situs tidak pernah menampilkan data karangan.
 */
import type { Localized } from "@/lib/i18n"

export type CompanyInfo = {
  /** Nomor Induk Berusaha (OSS), 13 digit. */
  nib: string | null
  /** NPWP badan usaha atau pemilik, mis. "00.000.000.0-000.000". */
  npwp: string | null
  /** `true` bila berstatus PKP, sehingga bisa menerbitkan faktur pajak. */
  taxableEntrepreneur: boolean | null
  /**
   * Tempo pembayaran untuk perusahaan, dalam setiap bahasa, mis.
   * `{ id: "14 hari setelah invoice", en: "14 days after invoice" }`.
   */
  paymentTerms: Localized | null
  /**
   * Ketentuan pembayaran pelanggan umum, ditulis sebagai kalimat lengkap
   * dalam setiap bahasa, mis. `{ id: "DP 50% saat pesanan disetujui,
   * pelunasan saat diambil.", en: "50% deposit when the order is approved,
   * the rest on collection." }`.
   */
  downPayment: Localized | null
  /**
   * Alamat file company profile (PDF), mis. "/company-profile.pdf" di
   * `public/`, atau tautan Google Drive.
   */
  companyProfileUrl: string | null
}

export const COMPANY: CompanyInfo = {
  nib: null,
  npwp: null,
  taxableEntrepreneur: null,
  paymentTerms: null,
  downPayment: null,
  companyProfileUrl: null,
}

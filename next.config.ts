/**
 * Konfigurasi Next.js.
 *
 * Tambahkan opsi lain di sini bila diperlukan, misalnya
 * `images.remotePatterns` untuk gambar dari domain luar.
 */
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /**
   * Pengalihan alamat lama. Halaman Portofolio berganti nama menjadi Produk
   * dan isi halaman Layanan digabung ke dalamnya. `permanent: true` (kode
   * 308) memberi tahu browser dan mesin pencari bahwa alamatnya pindah
   * permanen, sehingga link lama tetap berfungsi.
   */
  async redirects() {
    return [
      { source: "/portofolio", destination: "/produk", permanent: true },
      { source: "/layanan", destination: "/produk", permanent: true },
    ];
  },
};

export default nextConfig;

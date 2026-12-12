/**
 * Penangkap semua alamat yang tidak cocok dengan halaman mana pun (di luar
 * awalan bahasa lain seperti `/en` dan `/ja`), supaya halaman 404-nya tampil
 * di dalam root layout Indonesia: lengkap dengan Navbar, Footer, dan
 * bahasanya. Situs ini punya beberapa root layout, jadi tanpa ini Next.js
 * memakai halaman 404 polos bawaannya.
 *
 * Isi halaman 404-nya dari `not-found.tsx` di folder induk, digambar di
 * browser. Metadata di sini menjaga judul tabnya tetap "Halaman Tidak
 * Ditemukan" setelah halaman aktif.
 */
import { notFound } from "next/navigation"

import { notFoundMetadata } from "@/components/not-found-page"

export const metadata = notFoundMetadata("id")

export default function CatchAll() {
  notFound()
}

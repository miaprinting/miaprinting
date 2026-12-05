/**
 * Halaman beranda (route `/`).
 *
 * Saat ini halaman hanya berisi section Hero. Section lain (layanan, galeri,
 * kontak, dll.) cukup ditambahkan sebagai komponen di dalam `<main>`.
 */
import type { Metadata } from "next";

import { Hero } from "@/components/hero";
import {
  BASE_OPEN_GRAPH,
  SITE_DESCRIPTION,
  SITE_TITLE,
} from "@/lib/site";

/**
 * Judul & deskripsi beranda memakai default dari root layout; di sini hanya
 * ditambah URL canonical dan URL Open Graph.
 */
export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    ...BASE_OPEN_GRAPH,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: "/",
  },
};

export default function Home() {
  return (
    // `flex-1` membuat <main> mengisi sisa tinggi <body> (lihat app/layout.tsx).
    <main className="flex flex-1 flex-col">
      <Hero />
    </main>
  );
}

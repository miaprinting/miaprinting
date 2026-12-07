/**
 * Mode halaman artikel: "malam" (bawaan, latar gelap seperti halaman lain)
 * atau "siang" (latar terang, untuk yang lebih nyaman membaca teks gelap).
 *
 * Pilihannya disimpan di browser, jadi berlaku di semua halaman artikel dan
 * masih diingat saat pengunjung kembali. Di server dan saat hydration
 * nilainya selalu "malam"; skrip kecil di `ArticleShell` memasang pilihan
 * yang tersimpan sebelum halaman digambar, supaya tidak berkedip.
 */
import { useSyncExternalStore } from "react"

export type ArticleMode = "malam" | "siang"

export const ARTICLE_MODE_KEY = "artikel-mode"

const listeners = new Set<() => void>()

/** Cadangan bila penyimpanan browser diblokir. */
let current: ArticleMode | null = null

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

function getSnapshot(): ArticleMode {
  if (current === null) {
    try {
      current =
        localStorage.getItem(ARTICLE_MODE_KEY) === "siang" ? "siang" : "malam"
    } catch {
      current = "malam"
    }
  }
  return current
}

function getServerSnapshot(): ArticleMode {
  return "malam"
}

/** Mode yang sedang dipakai. */
export function useArticleMode(): ArticleMode {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}

/** Ganti malam menjadi siang, atau sebaliknya, lalu simpan pilihannya. */
export function toggleArticleMode(): ArticleMode {
  current = getSnapshot() === "malam" ? "siang" : "malam"
  try {
    localStorage.setItem(ARTICLE_MODE_KEY, current)
  } catch {
    // Penyimpanan diblokir: pilihannya berlaku sampai halaman dimuat ulang.
  }
  listeners.forEach((listener) => listener())
  return current
}

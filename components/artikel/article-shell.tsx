"use client"

/**
 * Pembungkus halaman artikel dan daftar artikel (`<main>`).
 *
 * Memasang mode malam atau siang. Mode malam memakai class `dark`, sama
 * seperti halaman lain, jadi semua token warna mengikuti tanpa diatur satu
 * per satu. Gaya papan nama, kaca, dan dindingnya ada di `sign.css`.
 *
 * Client Component karena modenya disimpan di browser. Isi halaman tetap
 * dirender di server dan masuk lewat `children`.
 */
import type { ReactNode } from "react"

import { ARTICLE_MODE_KEY, useArticleMode } from "@/hooks/use-article-mode"
import type { LightId, WallId } from "@/lib/sign"
import { cn } from "@/lib/utils"

import "./sign.css"

/**
 * Memasang mode siang yang tersimpan sebelum halaman digambar pertama kali.
 * Tanpa ini, pembaca yang memilih siang melihat halaman gelap sesaat.
 */
const RESTORE_MODE = `try{if(localStorage.getItem(${JSON.stringify(
  ARTICLE_MODE_KEY
)})==="siang"){var m=document.currentScript.parentElement;m.classList.remove("dark");m.dataset.mode="siang"}}catch(e){}`

/**
 * @param wall - Dinding bawaan untuk semua `.wall` di halaman ini.
 * @param light - Warna nyala huruf; cahaya di latar mengikuti.
 */
export function ArticleShell({
  wall,
  light,
  className,
  children,
}: {
  wall: WallId
  light: LightId
  className?: string
  children: ReactNode
}) {
  const mode = useArticleMode()

  return (
    <main
      data-mode={mode}
      data-wall={wall}
      data-light={light}
      // Class dan `data-mode` bisa sudah diubah `RESTORE_MODE` sebelum
      // hydration, dan itu disengaja.
      suppressHydrationWarning
      className={cn(
        // `overflow-clip` (bukan `hidden`) menahan cahaya dekoratif tanpa
        // merusak elemen `sticky` di dalamnya.
        "article-page relative isolate flex flex-1 flex-col overflow-clip bg-background text-foreground transition-[background-color] duration-500 motion-reduce:transition-none",
        mode === "malam" && "dark",
        className
      )}
    >
      {/* Di browser jenisnya `text/plain`: skripnya hanya perlu jalan dari
          HTML server, dan React memperingatkan tag skrip yang dirender di
          browser. */}
      <script
        type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: RESTORE_MODE }}
      />
      {children}
    </main>
  )
}

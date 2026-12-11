"use client"

/**
 * Bahasa halaman untuk Client Component.
 *
 * `LocaleProvider` dipasang sekali di root layout setiap bahasa (lewat
 * `RootDocument`), jadi Client Component di mana pun cukup memanggil
 * `useLocale()` tanpa menerima prop `locale`. Server Component tidak bisa
 * membaca context, jadi menerima `locale` lewat prop.
 */
import { createContext, useContext, type ReactNode } from "react"

import type { Locale } from "@/lib/i18n"

const LocaleContext = createContext<Locale>("id")

export function LocaleProvider({
  locale,
  children,
}: {
  locale: Locale
  children: ReactNode
}) {
  return <LocaleContext value={locale}>{children}</LocaleContext>
}

/** Bahasa halaman yang sedang tampil. */
export function useLocale(): Locale {
  return useContext(LocaleContext)
}

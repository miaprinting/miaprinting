"use client"

/**
 * Isian pesan WhatsApp yang dipakai bersama di satu artikel.
 *
 * Alat bantu (Coba nama, kalkulator, jadwal) mengisi nilai dari tempatnya
 * masing-masing, dan `OrderForm` di bagian "Cara pesan" menampilkan pesan
 * jadinya. Nama toko atau perusahaan (`values.name`) sama di semua alat, jadi
 * cukup diketik sekali.
 */
import { createContext, useContext, useState, type ReactNode } from "react"

import { initialValues, type Order, type OrderExtra } from "@/lib/order"

type OrderContextValue = {
  order: Order
  /** Isi setiap isian, menurut `id`-nya. */
  values: Record<string, string>
  /**
   * Baris tambahan dari alat bantu, menurut kuncinya (mis. `"distance"`).
   * Disimpan sebagai fungsi bahasa, supaya pesan bisa diberi terjemahan.
   */
  extras: Record<string, OrderExtra>
  setValue: (id: string, value: string) => void
  setExtra: (key: string, extra: OrderExtra) => void
}

const OrderContext = createContext<OrderContextValue | null>(null)

export function OrderProvider({
  order,
  children,
}: {
  order: Order
  children: ReactNode
}) {
  const [values, setValues] = useState(() => initialValues(order))
  const [extras, setExtras] = useState<Record<string, OrderExtra>>({})

  return (
    <OrderContext
      value={{
        order,
        values,
        extras,
        setValue: (id, value) =>
          setValues((current) => ({ ...current, [id]: value })),
        setExtra: (key, extra) =>
          setExtras((current) => ({ ...current, [key]: extra })),
      }}
    >
      {children}
    </OrderContext>
  )
}

/** Isian pesan artikel ini. Hanya bisa dipakai di dalam `OrderProvider`. */
export function useOrder(): OrderContextValue {
  const value = useContext(OrderContext)
  if (!value) throw new Error("useOrder dipakai di luar OrderProvider")
  return value
}

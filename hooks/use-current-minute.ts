/**
 * Hook waktu "sekarang" yang aman untuk hydration.
 *
 * Di server dan saat hydration nilainya `null`, karena jam pengunjung belum
 * diketahui. Kalau server langsung merender jam, HTML server dan browser bisa
 * berbeda dan memicu hydration error. Setelah halaman aktif di browser, hook
 * mengembalikan waktu saat ini (dibulatkan ke menit) dan memperbarui komponen
 * setiap pergantian menit.
 *
 * Dibangun di atas `useSyncExternalStore` (bukan `useEffect` + `setState`),
 * jadi tidak ada render ganda yang tidak perlu.
 */
import { useSyncExternalStore } from "react"

const MINUTE = 60_000

/** Periksa jam tiap 30 detik; komponen hanya dirender ulang bila menitnya berganti. */
function subscribe(onTick: () => void) {
  const id = window.setInterval(onTick, MINUTE / 2)
  return () => window.clearInterval(id)
}

/** Nomor menit sejak epoch; tetap sama selama menitnya belum berganti. */
function getSnapshot() {
  return Math.floor(Date.now() / MINUTE)
}

function getServerSnapshot() {
  return null
}

/**
 * @returns Waktu saat ini (dibulatkan ke menit), atau `null` di server dan
 *   saat hydration.
 */
export function useCurrentMinute(): Date | null {
  const minute = useSyncExternalStore<number | null>(
    subscribe,
    getSnapshot,
    getServerSnapshot
  )
  return minute === null ? null : new Date(minute * MINUTE)
}

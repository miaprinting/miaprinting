/**
 * Empat lini layanan Mia Printing, urut sesuai tampilan di situs.
 *
 * Dipakai bersama oleh halaman Produk (satu bagian per lini) dan Footer
 * (link ke bagian tersebut). `id` sekaligus menjadi id elemen bagian itu di
 * halaman Produk, sehingga link seperti `/produk#offset` langsung menggulir
 * ke lini Offset.
 *
 * TODO: sesuaikan deskripsi dengan keunggulan tiap lini Mia Printing.
 */
export const SERVICE_LINES = [
  {
    id: "digital-printing",
    name: "Digital Printing",
    description:
      "Cetak langsung dari file tanpa pelat, cocok untuk jumlah sedikit hingga media besar seperti spanduk dan baliho.",
  },
  {
    id: "offset",
    name: "Offset",
    description:
      "Lebih hemat untuk cetakan dalam jumlah banyak, dengan warna yang konsisten dari lembar pertama sampai terakhir.",
  },
  {
    id: "sablon",
    name: "Sablon",
    description:
      "Sablon kaos, seragam, totebag, dan merchandise dengan desain Anda sendiri.",
  },
  {
    id: "reklame",
    name: "Reklame",
    description:
      "Papan nama, neon box, dan reklame luar ruang agar usaha Anda mudah dikenali dari kejauhan.",
  },
] as const

/** Id salah satu lini layanan, mis. `"offset"`. */
export type ServiceLineId = (typeof SERVICE_LINES)[number]["id"]

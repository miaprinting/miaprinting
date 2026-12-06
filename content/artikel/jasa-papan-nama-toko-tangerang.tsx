/**
 * Artikel layanan: papan nama toko dari huruf timbul LED, di fasad dan di
 * tiang (pole sign), oleh Mia Printing di Pasar Kemis, Tangerang.
 *
 * Pembaca: pemilik toko yang mau memasang atau mengganti papan nama. Yang
 * paling sering ia tanyakan lewat WhatsApp: harganya, berapa lama, dan apakah
 * sekalian dipasang. Ketiganya dijawab di pembuka dan kotak Ringkasnya.
 *
 * Gaya tulisannya menjadi contoh untuk artikel lain (lihat `PANDUAN.md` di
 * folder ini). Bahan, lama pengerjaan, garansi, dan lingkup kerja berasal dari
 * pemilik; cerita proyeknya dari yang terlihat di foto. Angka harga sengaja
 * tidak ditulis.
 *
 * Artikel `jasa-huruf-timbul-led-tangerang.tsx` membahas logo di dalam
 * kantor, jadi kata kuncinya tidak berebut dengan artikel ini.
 */
import Link from "next/link"

import type { Article } from "@/lib/articles"
import {
  Checklist,
  Faq,
  FigureGrid,
  H2,
  KeyFacts,
  P,
  ShopLocation,
} from "@/components/artikel/article-blocks"
import { CONTACT, emailHref, whatsappMessage } from "@/lib/contact"

import fasadMalam from "@/public/artikel/jasa-papan-nama-toko-tangerang/huruf-timbul-toko-menyala-malam.webp"
import papanFasad from "@/public/artikel/jasa-papan-nama-toko-tangerang/papan-nama-toko-huruf-timbul.webp"
import poleSign from "@/public/artikel/jasa-papan-nama-toko-tangerang/pole-sign-optik-tangsel.webp"

/** Pesan WhatsApp untuk semua tombol chat di artikel ini. */
const WHATSAPP_MESSAGE = whatsappMessage(
  "saya mau tanya harga papan nama untuk toko saya.",
  ["Nama toko:", "Dipasang di (fasad / tiang):", "Alamat toko:"]
)

export const article: Article = {
  slug: "jasa-papan-nama-toko-tangerang",
  title: "Jasa Papan Nama Toko di Tangerang, dari Huruf sampai Tiangnya",
  seoTitle: "Jasa Papan Nama Toko & Pole Sign Tangerang",
  description:
    "Huruf timbul LED dan pole sign untuk toko. Huruf, papan, sampai tiangnya dikerjakan Mia Printing di Pasar Kemis, Tangerang. Estimasi 2 sampai 4 minggu.",
  excerpt:
    "Untuk Optik Tangsel, kami membuat hurufnya, papannya, sampai mendirikan tiangnya. Papan nama toko seperti ini biasanya butuh 2 sampai 4 minggu sejak harganya disetujui, jadi kalau toko Anda punya tanggal buka, pesannya jangan mepet. Toko kami di Pasar Kemis, Tangerang. Di bawah ini cerita dua proyeknya dan apa yang membuat harganya beda.",
  category: "Layanan",
  line: "reklame",
  publishedAt: "2026-12-06",
  updatedAt: "2026-12-07",
  readingMinutes: 3,
  cover: {
    image: papanFasad,
    alt: "Huruf timbul putih Bright Eyewear dengan ikon kacamata di fasad toko berwarna cokelat keemasan, hasil kerja Mia Printing",
    caption:
      "Bright Eyewear. Dindingnya bergelombang, jadi hurufnya dipasang di rangka.",
  },
  ogImage: "/artikel/jasa-papan-nama-toko-tangerang/og.jpg",
  // Senada dengan fasad cokelat keemasan di foto utama.
  glow: "bg-amber-500/20",
  cta: {
    title: "Kirim foto tokonya, kami taksir harganya",
    text: "Sertakan logo dan alamatnya. Kami balas dengan saran ukuran dan harganya, sudah termasuk pasang.",
    whatsappMessage: WHATSAPP_MESSAGE,
    button: "Tanya harga",
    note: "Tanya dulu juga boleh.",
  },
  toc: [
    { id: "optik-tangsel", title: "Optik Tangsel, di fasad dan di tiang" },
    { id: "bright-eyewear", title: "Bright Eyewear, dindingnya bergelombang" },
    { id: "harga", title: "Yang membuat harganya beda" },
    {
      id: "kapan-tidak-perlu-pole-sign",
      title: "Kapan tidak perlu pole sign",
    },
    { id: "cara-pesan", title: "Cara pesan" },
    { id: "lokasi", title: "Toko kami di Pasar Kemis, Tangerang" },
    { id: "tanya-jawab", title: "Tanya jawab" },
  ],
  Body,
}

function Body() {
  const { email } = CONTACT

  return (
    <>
      <KeyFacts
        title="Ringkasnya"
        items={[
          {
            label: "Harga",
            value: <a href="#harga">Ditaksir per proyek, ini yang memengaruhi</a>,
          },
          {
            label: "Lama pengerjaan",
            value: "Biasanya 2 sampai 4 minggu, sampai terpasang",
          },
          {
            label: "Pemasangan",
            value: "Oleh tim kami, termasuk mendirikan tiang",
          },
          { label: "Bahan huruf", value: "Akrilik, sisinya pelat galvanis" },
          { label: "Garansi", value: "3 bulan" },
          {
            label: "Lokasi kami",
            value: <a href="#lokasi">Pasar Kemis, Kabupaten Tangerang</a>,
          },
        ]}
      />

      <H2 id="optik-tangsel">Optik Tangsel, di fasad dan di tiang</H2>
      <P>
        Nama Optik Tangsel dipasang di dua tempat. Yang di fasad lengkap dengan
        garis oval dari logonya. Yang di tiang hanya nama, jadi hurufnya bisa
        dibuat sebesar papannya.
      </P>
      <FigureGrid
        portrait
        items={[
          {
            image: poleSign,
            alt: "Pole sign Optik Tangsel dengan huruf timbul putih di atas papan merah, buatan Mia Printing, difoto siang hari",
            caption:
              "Pole sign-nya di siang hari. Huruf, papan, dan tiangnya kami yang buat.",
          },
          {
            image: fasadMalam,
            alt: "Huruf timbul LED Optik Tangsel dan garis ovalnya menyala putih di fasad toko pada malam hari",
            caption: "Fasadnya di malam hari.",
          },
        ]}
      />
      <P>
        Paling merepotkan waktu memasang di ketinggian. Untuk fasadnya perlu
        scaffolding, masih kelihatan di pojok kiri foto siang.
      </P>
      <P>
        Lalu coba lihat foto malamnya. Panel merahnya hampir tidak kelihatan,
        yang terbaca tinggal bagian yang menyala. Garis ovalnya ikut diberi
        lampu, jadi bentuk logonya tetap utuh. Kalau di logo Anda ada bagian
        yang penting selain nama, bilang dari awal supaya bagian itu ikut
        dibuat menyala.
      </P>

      <H2 id="bright-eyewear">Bright Eyewear, dindingnya bergelombang</H2>
      <P>
        Fotonya yang paling atas. Kalau ditempel langsung ke dinding seperti
        itu, hurufnya ada yang maju dan ada yang mundur. Jadi kami pasang di
        rangka yang berdiri di depan dinding. Rangkanya tipis dan gelap, baru
        kelihatan kalau fotonya diperbesar. Ikon kacamatanya dibuat dari bahan
        yang sama dengan huruf.
      </P>

      <H2 id="harga">Yang membuat harganya beda</H2>
      <P>
        Harganya kami taksir per proyek, dari jumlah huruf, tingginya, dan
        seberapa repot memasangnya.
      </P>
      <P>
        Yang paling hemat itu nama pendek di fasad yang masih terjangkau
        tangga. Di lantai dua atau tiga lebih mahal, karena perlu scaffolding
        dan pasangnya lebih lama. Pole sign paling mahal, karena papan dan
        tiangnya ikut dibuat.
      </P>
      <P>
        Kalau anggarannya terbatas, pasang nama tokonya saja. Nomor telepon dan
        daftar layanan tidak akan terbaca dari jalan, jadi lebih pas dibuat{" "}
        <Link href="/produk#digital-printing">stiker</Link> untuk kaca depan.
        Sebutkan juga anggarannya waktu chat, supaya kami langsung menyarankan
        ukuran yang masuk.
      </P>
      {email && (
        <P>
          Penawaran resmi dan invoice untuk perusahaan kami kirim lewat email{" "}
          <a href={emailHref(email)}>{email}</a>.
        </P>
      )}

      <H2 id="kapan-tidak-perlu-pole-sign">Kapan tidak perlu pole sign</H2>
      <P>
        Kalau toko Anda di deretan ruko dan orang lewat persis di depannya,
        jangan pasang pole sign dulu. Papan nama di fasad sudah cukup, dan
        uangnya lebih berguna untuk memperbesar huruf.
      </P>
      <P>
        Pole sign baru terasa gunanya kalau bangunannya agak masuk dari jalan
        atau tertutup pohon, sehingga tulisan di fasad baru terbaca setelah
        orang sampai di depan.
      </P>
      <P>
        Untuk ukuran hurufnya, patokannya jarak baca. Tiap 10 meter butuh
        tinggi sekitar 8 cm, jadi supaya terbaca jelas dari 30 meter kira-kira
        25 cm.
      </P>

      <H2 id="cara-pesan">Cara pesan</H2>
      <P>Kirim ini lewat WhatsApp:</P>
      <Checklist
        items={[
          "Foto depan toko. Ambil dari seberang jalan supaya kelihatan apa saja yang menghalangi.",
          "Logo, kalau bisa file aslinya (CDR, AI, atau PDF).",
          "Alamat toko, supaya biaya pasangnya bisa dihitung sekalian.",
        ]}
      />
      <P>
        Kami balas dengan saran ukuran dan harganya. Setelah Anda setuju,
        hurufnya kami buat, lalu tim kami datang memasang. Semua lampu dicoba
        dulu sebelum kami pulang.
      </P>
      <P>
        Dari harga disetujui sampai terpasang biasanya 2 sampai 4 minggu. Kalau
        toko Anda sudah punya tanggal buka, lebih aman chat kami sebulan
        sebelumnya.
      </P>

      <H2 id="lokasi">Toko kami di Pasar Kemis, Tangerang</H2>
      <P>
        Silakan datang untuk melihat contoh bahan atau konsultasi ukuran. Kalau
        toko Anda tidak bisa ditinggal, kirim saja semuanya lewat WhatsApp,
        nanti tim kami yang datang memasang.
      </P>
      <ShopLocation
        whatsappMessage={WHATSAPP_MESSAGE}
        remoteText="Kirim foto depan toko, logo, dan alamatnya lewat WhatsApp."
      />

      <H2 id="tanya-jawab">Tanya jawab</H2>
      <Faq
        items={[
          {
            question: "Hurufnya dibuat dari apa?",
            answer:
              "Bagian depannya akrilik, sisinya pelat galvanis, dan lampu LED-nya di dalam huruf. Bahan ini yang dipakai di Optik Tangsel dan Bright Eyewear. Garansinya 3 bulan.",
          },
          {
            question: "Belum punya logo, bisa dibantu?",
            answer:
              "Bisa. Kirim nama tokonya dan contoh tulisan yang Anda suka, nanti admin kami bantu siapkan.",
          },
          {
            question: "Papan nama toko kena pajak reklame?",
            answer:
              "Tergantung aturan daerahnya. Nama usaha yang menempel di bangunan atau berada di area usaha sendiri bisa bebas pajak reklame kalau ukurannya sesuai ketentuan setempat. Sebelum pesan, terutama pole sign, tanyakan dulu ke Bapenda.",
          },
          {
            question: "Bisa pasang di luar Tangerang?",
            answer:
              "Kirim dulu alamatnya, nanti admin cek jadwal dan biayanya.",
          },
          {
            question: "Bisa untuk di dalam kantor?",
            answer: (
              <>
                Bisa. Contohnya logo PT Global Inti Solusindo, ceritanya ada di
                artikel{" "}
                <Link href="/artikel/jasa-huruf-timbul-led-tangerang">
                  huruf timbul LED untuk kantor
                </Link>
                .
              </>
            ),
          },
        ]}
      />
    </>
  )
}

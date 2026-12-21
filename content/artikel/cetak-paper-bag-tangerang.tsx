/**
 * Artikel layanan: cetak paper bag berlogo untuk klinik, apotek, dan acara
 * kantor, oleh Mia Printing di Pasar Kemis, Tangerang.
 *
 * Pembaca: pengelola klinik atau apotek, dan staf kantor yang menyiapkan tas
 * untuk acara. Yang paling sering mereka tanyakan: harga per pcs, minimal
 * pesan, dan berapa lama. Semuanya dijawab di kepala artikel (`answers`).
 *
 * Gambarnya ilustrasi buatan AI (Gemini), bukan foto pesanan pelanggan, atas
 * permintaan pemilik. Label "Ilustrasi AI" tampil otomatis dari `ai: true`,
 * dan teks alternatif serta keterangannya juga menyebutnya. Kontak karangan
 * AI di tasnya diburamkan.
 *
 * Gayanya mengikuti `PANDUAN.md` di folder ini. Kertas, tali, laminasi, lama
 * pengerjaan, sebab harga, dan cara membuatnya berasal dari pemilik. Angka
 * harga sengaja tidak ditulis.
 */
import Link from "next/link"

import type { Article } from "@/lib/articles"
import {
  Checklist,
  Faq,
  H2,
  MarginNote,
  P,
  Photo,
} from "@/components/artikel/article-blocks"
import { OrderForm } from "@/components/artikel/order-form"
import { PaperBagCostDrawing } from "@/components/artikel/paper-bag-cost-drawing"
import { CONTACT, emailHref } from "@/lib/contact"
import { UNKNOWN } from "@/lib/order"

import tas from "@/public/artikel/cetak-paper-bag-tangerang/ilustrasi-paper-bag-klinik.webp"
import tasDekat from "@/public/artikel/cetak-paper-bag-tangerang/ilustrasi-paper-bag-klinik-dekat.webp"
import tasSampul from "@/public/artikel/cetak-paper-bag-tangerang/ilustrasi-paper-bag-klinik-sampul.webp"
import tali from "@/public/artikel/cetak-paper-bag-tangerang/ilustrasi-tali-kur-dan-ring.webp"

const ALT_TAS =
  "Ilustrasi buatan AI: paper bag putih bertuliskan Klinik Medika Utama, dengan tali kur tosca dan ring logam, di meja resepsionis klinik"

export const article: Article = {
  slug: "cetak-paper-bag-tangerang",
  locale: "id",
  title: "Cetak Paper Bag di Tangerang, untuk Klinik dan Acara Kantor",
  name: "Paper bag",
  seoTitle: "Cetak Paper Bag Tangerang untuk Klinik & Kantor",
  description:
    "Paper bag berlogo untuk klinik, apotek, dan acara kantor. Ukurannya bebas, pesan sedikit bisa, biasanya jadi 3 sampai 5 hari kerja. Pasar Kemis, Tangerang.",
  intro:
    "Paper bag seperti di gambar ini kami kerjakan dari cetak sampai jadi, dan setiap tasnya dilipat dan dilem dengan tangan. Gambarnya sendiri dibuat dengan AI sebagai contoh, bukan foto pesanan pelanggan. Klinik, apotek, dan kantor sudah pernah memesan ke kami. Biasanya tasnya jadi dalam 3 sampai 5 hari kerja.",
  category: "layanan",
  line: "offset",
  publishedAt: "2026-12-21",
  readingMinutes: 3,
  // Dinding gelap seperti tulisan biru tua di tas, huruf putih seperti
  // kertasnya. Dinding ini belum dipakai artikel lain.
  sign: { wall: "gelap", light: "putih" },
  answers: [
    {
      question: "Harga per pcs-nya berapa?",
      answer: "Dihitung per pesanan",
      detail: "Jumlah, ukuran, kertas, dan talinya yang menentukan.",
    },
    {
      question: "Minimal pesan berapa?",
      answer: "Sedikit pun bisa",
      detail: "Hanya saja harga per pcs-nya lebih mahal.",
    },
    {
      question: "Berapa lama?",
      answer: "3 sampai 5 hari kerja",
      detail: "Biasanya, sejak desain dan harganya disetujui.",
    },
  ],
  hero: {
    image: tasDekat,
    full: tas,
    alt: ALT_TAS,
    subject: "Ilustrasi AI, bukan pesanan pelanggan",
    ai: true,
    points: [
      { x: 45.1, y: 19.8, labelX: 31, labelY: 20, text: "Tali kur" },
      { x: 43, y: 31.4, labelX: 24, labelY: 35, text: "Ring logam" },
      {
        x: 64,
        y: 58.5,
        labelX: 81,
        labelY: 47,
        labelWidth: 12,
        text: "Lipatan samping, dilem dengan tangan",
      },
      {
        x: 47.8,
        y: 88,
        labelX: 24,
        labelY: 88,
        text: "Kontak sengaja diburamkan",
      },
    ],
  },
  cover: { image: tasSampul, alt: ALT_TAS, ai: true },
  ogImage: "/artikel/cetak-paper-bag-tangerang/og.jpg",
  service: {
    price: "dihitung per pesanan, dari jumlah, ukuran, kertas, dan talinya",
    duration: "3 sampai 5 hari kerja",
    durationNote: "sejak desain dan harganya disetujui",
    material: "Art carton, ivory, kraft cokelat, atau duplex",
    extra: { label: "Ukuran", value: "Bebas, sesuai pesanan" },
    examples: "ilustrasi paper bag klinik buatan AI",
  },
  order: {
    opening: "saya mau tanya harga paper bag.",
    files: "Logo dan desainnya",
    fields: [
      {
        id: "use",
        type: "choice",
        label: "Untuk apa",
        line: "Untuk",
        options: ["Klinik atau apotek", "Acara kantor", "Toko", "Lainnya"],
      },
      {
        id: "qty",
        type: "text",
        label: "Jumlah",
        line: "Jumlah",
        placeholder: "300 pcs",
      },
      {
        id: "size",
        type: "text",
        label: "Ukuran (P × L × T), kalau sudah tahu",
        line: "Ukuran",
        placeholder: "25 × 10 × 35 cm",
      },
      {
        id: "paper",
        type: "choice",
        label: "Kertas",
        line: "Kertas",
        options: ["Art carton", "Ivory", "Kraft cokelat", "Duplex", UNKNOWN.id],
      },
      {
        id: "handle",
        type: "choice",
        label: "Tali",
        line: "Tali",
        options: [
          "Tali kur dengan ring",
          "Tali kertas pilin",
          "Tali pita atau katun",
          "Tanpa tali",
          UNKNOWN.id,
        ],
      },
      {
        id: "laminate",
        type: "choice",
        label: "Laminasi",
        line: "Laminasi",
        options: ["Doff", "Glossy", UNKNOWN.id],
      },
      {
        id: "date",
        type: "date",
        label: "Dibutuhkan tanggal, kalau ada",
        line: "Dibutuhkan",
      },
    ],
  },
  cta: {
    title: "Kirim logo dan jumlahnya, kami hitung harganya",
    text: "Sebutkan juga ukurannya, atau barang yang mau dimasukkan ke tas. Kertas dan talinya boleh diputuskan belakangan.",
    visit:
      "Silakan datang untuk melihat contoh kertasnya. Paper bag yang sudah jadi juga diambil di sini.",
    note: "Tanya dulu juga boleh.",
  },
  toc: [
    { id: "dilipat-tangan", title: "Setiap tas dilipat dan dilem dengan tangan" },
    { id: "harga", title: "Kenapa pesan sedikit lebih mahal per pcs" },
    { id: "kertas-dan-tali", title: "Memilih kertas dan tali" },
    { id: "kapan-tidak", title: "Kapan paper bag kurang pas" },
    { id: "cara-pesan", title: "Cara pesan" },
    { id: "tanya-jawab", title: "Tanya jawab" },
  ],
  Body,
}

function Body() {
  const { email } = CONTACT

  return (
    <>
      <H2 id="dilipat-tangan">Setiap tas dilipat dan dilem dengan tangan</H2>
      <P>
        Kertasnya dicetak dulu, lalu dipotong dengan pisau pond yang dibuat
        khusus untuk ukuran tas Anda. Sesudah itu bagian yang paling
        merepotkan: setiap tas dilipat dan dilem dengan tangan, satu per satu,
        termasuk lipatan di samping dan alasnya.
      </P>
      <P>
        Karena dirakit dengan tangan, pesanan ratusan tas lebih lama selesai
        daripada pesanan puluhan. Kalau tasnya untuk acara, sebutkan jumlah dan
        tanggalnya dari awal supaya jadwalnya bisa dihitung.
      </P>

      <H2 id="harga">Kenapa pesan sedikit lebih mahal per pcs</H2>
      <P>
        Pesan sedikit bisa, hanya saja harga per pcs-nya lebih mahal. Ada biaya
        yang besarnya sama, mau pesan 50 atau 1.000 tas: setting mesin dan
        pelat cetaknya, serta pisau pond untuk ukuran tas Anda. Kertasnya juga
        dibeli per lembar plano, yaitu lembaran besar yang belum dipotong, jadi
        sisa yang tidak terpakai tetap terhitung. Makin banyak tasnya, biaya
        itu makin tipis terbagi.
      </P>
      <PaperBagCostDrawing
        locale="id"
        levels={[
          {
            note: "Paling hemat",
            title: "Duplex tanpa tali, pesan banyak",
            text: "Kertasnya paling hemat, dan tidak ada tali yang dipasang.",
          },
          {
            note: "Lebih mahal",
            title: "Putih dengan tali kur, pesan banyak",
            text: "Kertasnya art carton, dan lubang talinya diberi ring logam.",
          },
          {
            note: "Paling mahal per pcs",
            title: "Tas yang sama, pesan sedikit",
            text: "Biaya setting, pisau, dan sisa kertasnya terbagi ke sedikit tas.",
          },
        ]}
        caption="Dibandingkan pada ukuran tas yang sama. Tas yang lebih besar memakai kertas lebih banyak, jadi harganya ikut naik."
      />
      <P>
        Jadi kalau tasnya untuk beberapa acara dalam setahun, lebih hemat
        dipesan sekaligus. Kalau butuh dua ukuran, ingat bahwa setiap ukuran
        perlu pisau pond sendiri.
      </P>
      {email && (
        <MarginNote>
          Penawaran resmi dan invoice untuk perusahaan kami kirim lewat email{" "}
          <a href={emailHref(email)}>{email}</a>.
        </MarginNote>
      )}

      <H2 id="kertas-dan-tali">Memilih kertas dan tali</H2>
      <P>
        Kertasnya ada empat pilihan. Art carton dan ivory sama-sama putih; art
        carton permukaannya licin, ivory lebih kaku. Di kraft cokelat, warna
        logo ikut lebih gelap karena dasarnya cokelat, jadi logo yang warnanya
        muda kurang kelihatan. Duplex putih di luar dan abu-abu
        di dalam, dan paling hemat di antara keempatnya. Lapisannya bisa
        laminasi doff yang tidak mengilap, atau glossy yang mengilap.
      </P>
      <P>
        Talinya juga ada empat pilihan: tali kur dengan ring logam seperti di
        gambar, tali kertas pilin, tali pita atau katun, dan tanpa tali, yaitu
        lubang pegangan yang dipotong di kertasnya. Yang paling hemat tanpa
        tali.
      </P>
      <Photo
        ai
        image={tali}
        alt="Ilustrasi buatan AI: tali kur tosca masuk ke ring logam di bibir paper bag putih"
        caption="Ilustrasi buatan AI, diperbesar dari gambar di atas."
        points={[
          { x: 38.9, y: 35.7, labelX: 18, labelY: 16, text: "Tali kur" },
          { x: 34.1, y: 56.4, labelX: 15, labelY: 66, text: "Ring logam" },
        ]}
      />
      <P>
        Untuk klinik, ukur dulu barang terbesar yang akan dimasukkan, misalnya
        map hasil laboratorium atau kotak obat. Ukuran tasnya bebas, jadi bisa
        dibuat pas dengan barang itu.
      </P>

      <H2 id="kapan-tidak">Kapan paper bag kurang pas</H2>
      <P>
        Untuk barang yang berat atau basah, seperti botol, cairan, atau barang
        dingin, kami tidak menyarankan paper bag. Kertasnya bisa lembap lalu
        sobek. <Link href="/produk#sablon">Totebag kain</Link> atau kantong
        plastik lebih pas untuk barang seperti itu.
      </P>

      <H2 id="cara-pesan">Cara pesan</H2>
      <P>Kirim ini lewat WhatsApp:</P>
      <Checklist
        items={[
          "Logo atau desainnya, lebih baik CDR, AI, atau PDF.",
          "Jumlah tasnya.",
          "Ukurannya dalam panjang × lebar × tinggi, atau barang yang mau dimasukkan ke tas.",
          "Kertas, tali, dan laminasi yang Anda mau, kalau sudah ada pilihan.",
          "Tanggal tasnya dibutuhkan.",
        ]}
      />
      <OrderForm />
      <P>
        Kami balas dengan harganya. Setelah desain dan harganya disetujui,
        paper bag biasanya jadi dalam 3 sampai 5 hari kerja. Tasnya diambil di
        toko kami.
      </P>

      <H2 id="tanya-jawab">Tanya jawab</H2>
      <Faq
        items={[
          {
            question: "Gambar di artikel ini foto asli?",
            answer:
              "Bukan. Gambarnya dibuat dengan Gemini, AI buatan Google, sebagai contoh paper bag untuk klinik. Klinik Medika Utama hanya nama karangan AI, bukan pelanggan kami, dan kontak di tasnya kami buramkan.",
          },
          {
            question: "Belum punya desain, bisa dibantu?",
            answer:
              "Bisa. Kirim logo dan tulisan yang mau dicetak, nanti admin kami bantu siapkan.",
          },
          {
            question: "Boleh lihat contoh kertasnya dulu?",
            answer:
              "Boleh. Datang saja ke toko kami, contoh kertasnya bisa dipegang langsung.",
          },
        ]}
      />
    </>
  )
}

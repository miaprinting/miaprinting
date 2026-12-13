/**
 * Artikel layanan: papan nama toko dari huruf timbul LED, di fasad dan di
 * tiang (pole sign), oleh Mia Printing di Pasar Kemis, Tangerang.
 *
 * Pembaca: pemilik toko yang mau memasang atau mengganti papan nama. Yang
 * paling sering ia tanyakan lewat WhatsApp: harganya, berapa lama, dan apakah
 * sekalian dipasang. Ketiganya dijawab di kepala artikel (`answers`).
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
  H2,
  MarginNote,
  P,
  Photo,
  PhotoPair,
} from "@/components/artikel/article-blocks"
import { CostDrawing } from "@/components/artikel/cost-drawing"
import { LetterHeightTool } from "@/components/artikel/letter-height-tool"
import { OrderForm } from "@/components/artikel/order-form"
import { PoleSignDrawing } from "@/components/artikel/pole-sign-drawing"
import { Schedule } from "@/components/artikel/schedule"
import { TryName } from "@/components/artikel/try-name"
import { CONTACT, emailHref } from "@/lib/contact"
import { UNKNOWN } from "@/lib/order"

import bright from "@/public/artikel/jasa-papan-nama-toko-tangerang/bright-eyewear.webp"
import brightDekat from "@/public/artikel/jasa-papan-nama-toko-tangerang/bright-eyewear-dekat.webp"
import brightRangka from "@/public/artikel/jasa-papan-nama-toko-tangerang/bright-eyewear-rangka.webp"
import fasadMalam from "@/public/artikel/jasa-papan-nama-toko-tangerang/huruf-timbul-toko-menyala-malam.webp"
import neonBoxBpjs from "@/public/artikel/jasa-papan-nama-toko-tangerang/neon-box-bpjs-optik-joy.webp"
import papanFasad from "@/public/artikel/jasa-papan-nama-toko-tangerang/papan-nama-toko-huruf-timbul.webp"
import poleSign from "@/public/artikel/jasa-papan-nama-toko-tangerang/pole-sign-optik-tangsel.webp"
import poleSignDekat from "@/public/artikel/jasa-papan-nama-toko-tangerang/pole-sign-optik-tangsel-dekat.webp"

const ALT_BRIGHT =
  "Huruf timbul putih Bright Eyewear dengan ikon kacamata di fasad toko berwarna cokelat keemasan, hasil kerja Mia Printing"

export const article: Article = {
  slug: "jasa-papan-nama-toko-tangerang",
  locale: "id",
  title: "Jasa Papan Nama Toko di Tangerang, dari Huruf sampai Tiangnya",
  name: "Papan nama toko",
  seoTitle: "Jasa Papan Nama Toko & Pole Sign Tangerang",
  description:
    "Huruf timbul LED dan pole sign untuk toko. Huruf, papan, sampai tiangnya dikerjakan Mia Printing di Pasar Kemis, Tangerang. Estimasi 2 sampai 4 minggu.",
  intro:
    "Untuk Optik Tangsel, kami membuat hurufnya, papannya, sampai mendirikan tiangnya. Papan nama toko seperti ini biasanya butuh 2 sampai 4 minggu sejak harganya disetujui, jadi kalau toko Anda punya tanggal buka, pesannya jangan mepet. Toko kami di Pasar Kemis, Tangerang.",
  category: "layanan",
  line: "reklame",
  publishedAt: "2026-12-06",
  updatedAt: "2026-12-13",
  readingMinutes: 3,
  // Senada dengan fasad cokelat dan huruf putih Bright Eyewear.
  sign: { wall: "cokelat", light: "putih" },
  answers: [
    {
      question: "Harganya berapa?",
      answer: "Ditaksir per proyek",
      detail: "Sudah termasuk pasang.",
    },
    {
      question: "Berapa lama?",
      answer: "2 sampai 4 minggu",
      detail: "Biasanya, sejak harga disetujui sampai terpasang.",
    },
    {
      question: "Sekalian dipasang?",
      answer: "Ya, oleh tim kami",
      detail: "Termasuk mendirikan tiangnya.",
    },
  ],
  hero: {
    image: brightDekat,
    full: bright,
    alt: ALT_BRIGHT,
    subject: "Bright Eyewear",
    points: [
      {
        x: 49.4,
        y: 75,
        labelX: 29,
        labelY: 21,
        labelWidth: 12,
        text: "Hurufnya di rangka, tidak menempel ke dinding",
      },
      {
        x: 55.5,
        y: 32,
        labelX: 66,
        labelY: 13,
        text: "Dindingnya bergelombang",
      },
      {
        x: 69,
        y: 70,
        labelX: 80,
        labelY: 47,
        text: "Ikon kacamata dari bahan yang sama dengan huruf",
      },
    ],
  },
  cover: { image: papanFasad, alt: ALT_BRIGHT },
  ogImage: "/artikel/jasa-papan-nama-toko-tangerang/og.jpg",
  service: {
    price: "ditaksir per proyek, sudah termasuk pasang",
    duration: "2 sampai 4 minggu",
    durationNote: "sampai terpasang",
    material: "Akrilik, sisinya pelat galvanis",
    extra: { label: "Garansi", value: "3 bulan" },
    examples: "Optik Tangsel dan Bright Eyewear",
  },
  order: {
    opening: "saya mau tanya harga papan nama untuk toko saya.",
    fields: [
      {
        id: "name",
        type: "text",
        label: "Nama toko",
        line: "Nama toko",
        placeholder: "Optik Tangsel",
      },
      {
        id: "place",
        type: "choice",
        label: "Dipasang di",
        line: "Dipasang di",
        options: ["Fasad", "Tiang", UNKNOWN.id],
      },
      {
        id: "address",
        type: "text",
        label: "Alamat toko",
        line: "Alamat toko",
        placeholder: "Jalan dan kecamatannya",
      },
      {
        id: "date",
        type: "date",
        label: "Tanggal buka toko, kalau ada",
        line: "Tanggal buka",
      },
    ],
  },
  cta: {
    title: "Kirim foto tokonya, kami taksir harganya",
    text: "Sertakan logo dan alamatnya. Kami balas dengan saran ukuran dan harganya, sudah termasuk pasang.",
    visit:
      "Silakan datang untuk melihat contoh bahan atau konsultasi ukuran. Kalau toko Anda tidak bisa ditinggal, kirim saja semuanya lewat WhatsApp, nanti tim kami yang datang memasang.",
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
    { id: "tanya-jawab", title: "Tanya jawab" },
  ],
  Body,
}

function Body() {
  const { email } = CONTACT

  return (
    <>
      <H2 id="optik-tangsel">Optik Tangsel, di fasad dan di tiang</H2>
      <P>
        Nama Optik Tangsel dipasang di dua tempat. Yang di fasad lengkap dengan
        garis oval dari logonya. Yang di tiang hanya nama, jadi hurufnya bisa
        dibuat sebesar papannya.
      </P>
      <PhotoPair
        photos={[
          {
            image: poleSignDekat,
            full: poleSign,
            alt: "Pole sign Optik Tangsel dengan huruf timbul putih di atas papan merah, buatan Mia Printing, difoto siang hari",
            caption:
              "Pole sign-nya di siang hari. Huruf, papan, dan tiangnya kami yang buat.",
            zoomClassName: "top-auto bottom-3",
            points: [
              { x: 40, y: 24, labelX: 22, labelY: 12, text: "Huruf" },
              { x: 91, y: 14, labelX: 74, labelY: 6, text: "Papan" },
              { x: 58, y: 63, labelX: 78, labelY: 63, text: "Tiang" },
              {
                x: 9,
                y: 80,
                labelX: 29,
                labelY: 92,
                text: "Scaffolding untuk fasad",
              },
            ],
          },
          {
            image: fasadMalam,
            full: fasadMalam,
            alt: "Huruf timbul LED Optik Tangsel dan garis ovalnya menyala putih di fasad toko pada malam hari",
            caption: "Fasadnya di malam hari.",
            zoomClassName: "top-auto bottom-3",
            points: [
              {
                x: 55,
                y: 28.5,
                labelX: 34,
                labelY: 13,
                text: "Garis oval ikut menyala",
              },
              {
                x: 93,
                y: 62,
                labelX: 58,
                labelY: 80,
                text: "Panel merah, hampir hilang",
              },
            ],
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
        lampu, jadi bentuk logonya tetap utuh.
      </P>
      <MarginNote>
        Kalau di logo Anda ada bagian yang penting selain nama, bilang dari
        awal supaya bagian itu ikut dibuat menyala.
      </MarginNote>

      <H2 id="bright-eyewear">Bright Eyewear, dindingnya bergelombang</H2>
      <P>
        Kalau ditempel langsung ke dinding seperti itu, hurufnya ada yang maju
        dan ada yang mundur. Jadi kami pasang di rangka yang berdiri di depan
        dinding.
      </P>
      <Photo
        image={brightRangka}
        alt="Huruf Bright Eyewear dari dekat, dengan rangka tipis dan gelap di belakangnya"
        caption="Foto yang sama dengan di atas, diperbesar."
        points={[
          {
            x: 29,
            y: 35,
            labelX: 29,
            labelY: 12,
            text: "Rangka di belakang huruf",
          },
          { x: 51.7, y: 94, labelX: 64, labelY: 94, text: "Kaki rangkanya" },
          { x: 78, y: 23, labelX: 62, labelY: 12, text: "Ikon kacamata" },
        ]}
      />
      <P>
        Rangkanya tipis dan gelap, baru kelihatan kalau fotonya diperbesar.
        Ikon kacamatanya dibuat dari bahan yang sama dengan huruf.
      </P>

      <TryName
        title="Coba nama toko Anda"
        label="Nama toko"
        example="Toko Anda"
        wall="cokelat"
        light="putih"
      />

      <H2 id="harga">Yang membuat harganya beda</H2>
      <P>
        Harganya kami taksir per proyek, dari jumlah huruf, tingginya, dan
        seberapa repot memasangnya.
      </P>
      <CostDrawing
        locale="id"
        levels={[
          {
            note: "Paling hemat",
            title: "Nama pendek di fasad",
            text: "Yang masih terjangkau tangga.",
          },
          {
            note: "Lebih mahal",
            title: "Di lantai dua atau tiga",
            text: "Perlu scaffolding dan pasangnya lebih lama.",
          },
          {
            note: "Paling mahal",
            title: "Pole sign",
            text: "Papan dan tiangnya ikut dibuat.",
          },
        ]}
      />
      <P>
        Neon box BPJS di Optik JOY Express termasuk yang di tengah. Letaknya
        setinggi lantai dua, di atas kanopi, jadi kami pasang dengan
        scaffolding.
      </P>
      <Photo
        image={neonBoxBpjs}
        alt="Neon box putih bertuliskan Melayani Peserta BPJS Kesehatan di fasad Optik JOY Express, buatan Mia Printing, dengan kanopi merah di bawahnya"
        caption="Lebar neon box-nya pas dari pilar ke pilar."
        plainOnPhone
        points={[
          { x: 80, y: 66, labelX: 80, labelY: 90, text: "Neon box" },
          { x: 40, y: 85, labelX: 30, labelY: 92, text: "Kanopi" },
          { x: 4, y: 35, labelX: 11, labelY: 90, text: "Pilar" },
        ]}
      />
      <P>
        Kalau anggarannya terbatas, pasang nama tokonya saja. Nomor telepon dan
        daftar layanan tidak akan terbaca dari jalan, jadi lebih pas dibuat{" "}
        <Link href="/artikel/jasa-cutting-sticker-tangerang">stiker</Link>{" "}
        untuk kaca depan. Sebutkan juga anggarannya waktu chat, supaya kami
        langsung menyarankan ukuran yang masuk.
      </P>
      {email && (
        <MarginNote>
          Penawaran resmi dan invoice untuk perusahaan kami kirim lewat email{" "}
          <a href={emailHref(email)}>{email}</a>.
        </MarginNote>
      )}

      <H2 id="kapan-tidak-perlu-pole-sign">Kapan tidak perlu pole sign</H2>
      <PoleSignDrawing
        locale="id"
        facade="Kalau toko Anda di deretan ruko dan orang lewat persis di depannya, jangan pasang pole sign dulu. Papan nama di fasad sudah cukup, dan uangnya lebih berguna untuk memperbesar huruf."
        pole="Pole sign baru terasa gunanya kalau bangunannya agak masuk dari jalan atau tertutup pohon, sehingga tulisan di fasad baru terbaca setelah orang sampai di depan."
      />
      <LetterHeightTool>
        Untuk ukuran hurufnya, patokannya jarak baca. Tiap 10 meter butuh
        tinggi sekitar 8 cm, jadi supaya terbaca jelas dari 30 meter kira-kira
        25 cm.
      </LetterHeightTool>

      <H2 id="cara-pesan">Cara pesan</H2>
      <P>Kirim ini lewat WhatsApp:</P>
      <Checklist
        items={[
          "Foto depan toko. Ambil dari seberang jalan supaya kelihatan apa saja yang menghalangi.",
          "Logo, kalau bisa file aslinya (CDR, AI, atau PDF).",
          "Alamat toko, supaya biaya pasangnya bisa dihitung sekalian.",
        ]}
      />
      <OrderForm />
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
      <Schedule
        question="Tokonya buka tanggal berapa?"
        done="Toko buka"
        weeks={[2, 4]}
        chatMonthBefore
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

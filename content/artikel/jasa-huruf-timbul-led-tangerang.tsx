/**
 * Artikel layanan: huruf timbul LED untuk logo di dalam kantor, oleh
 * Mia Printing di Pasar Kemis, Tangerang.
 *
 * Pembaca: pemilik usaha atau staf kantor yang diminta memasang logo
 * perusahaan. Yang paling sering mereka tanyakan: harganya dan berapa lama.
 * Keduanya dijawab di kepala artikel (`answers`).
 *
 * Gayanya mengikuti `PANDUAN.md` di folder ini. Bahan, lama pengerjaan,
 * garansi, dan cara memasang kabelnya berasal dari pemilik; sisanya dari yang
 * terlihat di foto. Angka harga sengaja tidak ditulis.
 *
 * Papan nama di depan toko dibahas di `jasa-papan-nama-toko-tangerang.tsx`,
 * jadi kata kuncinya tidak berebut dengan artikel ini.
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
import { LetterCount } from "@/components/artikel/letter-count"
import { OrderForm } from "@/components/artikel/order-form"
import { Schedule } from "@/components/artikel/schedule"
import { TryName } from "@/components/artikel/try-name"
import { WallFitTool } from "@/components/artikel/wall-fit-tool"
import { CONTACT, emailHref } from "@/lib/contact"
import { UNKNOWN } from "@/lib/order"

import hasil from "@/public/artikel/jasa-huruf-timbul-led-tangerang/huruf-timbul-led-menyala.webp"
import hasilDekat from "@/public/artikel/jasa-huruf-timbul-led-tangerang/huruf-timbul-led-menyala-dekat.webp"
import jalurKabel from "@/public/artikel/jasa-huruf-timbul-led-tangerang/jalur-kabel-huruf-timbul.webp"
import pemasangan from "@/public/artikel/jasa-huruf-timbul-led-tangerang/pemasangan-huruf-timbul.webp"
import pemasanganDekat from "@/public/artikel/jasa-huruf-timbul-led-tangerang/pemasangan-huruf-timbul-dekat.webp"
import pola from "@/public/artikel/jasa-huruf-timbul-led-tangerang/pola-posisi-huruf-timbul.webp"
import polaDekat from "@/public/artikel/jasa-huruf-timbul-led-tangerang/pola-posisi-huruf-timbul-dekat.webp"

const ALT_HASIL =
  "Huruf timbul LED hijau menyala berbentuk logo GIS dan tulisan PT. Global Inti Solusindo, hasil kerja Mia Printing"

export const article: Article = {
  slug: "jasa-huruf-timbul-led-tangerang",
  locale: "id",
  title: "Jasa Huruf Timbul LED di Tangerang: 21 Huruf Terpasang Setengah Hari",
  name: "Huruf timbul LED untuk kantor",
  seoTitle: "Jasa Huruf Timbul LED Tangerang untuk Kantor",
  description:
    "Huruf timbul LED untuk logo kantor, dibuat dan dipasang Mia Printing di Pasar Kemis, Tangerang. Estimasi 1 sampai 2 minggu, bisa pasang malam hari.",
  intro:
    "Nama PT Global Inti Solusindo ada 21 huruf, dan setiap hurufnya punya kabel sendiri. Di foto ini kabelnya tidak kelihatan karena semuanya kami masukkan ke dalam dinding. Memasangnya setengah hari, dan dari harga disetujui sampai terpasang biasanya 1 sampai 2 minggu. Toko kami di Pasar Kemis, Tangerang.",
  category: "layanan",
  line: "reklame",
  publishedAt: "2026-12-06",
  updatedAt: "2026-12-07",
  readingMinutes: 3,
  // Senada dengan dinding kantor dan nyala hijau di foto utama.
  sign: { wall: "putih", light: "hijau" },
  answers: [
    {
      question: "Harganya berapa?",
      answer: "Ditaksir per proyek",
      detail: "Sudah termasuk pasang.",
    },
    {
      question: "Berapa lama?",
      answer: "1 sampai 2 minggu",
      detail: "Biasanya, sejak harga disetujui sampai terpasang.",
    },
    {
      question: "Kantornya sedang dipakai?",
      answer: "Bisa malam atau akhir pekan",
      detail: "Dipasang oleh tim kami.",
    },
  ],
  hero: {
    image: hasilDekat,
    full: hasil,
    alt: ALT_HASIL,
    subject: "PT Global Inti Solusindo",
    points: [
      {
        x: 36,
        y: 38,
        labelX: 19,
        labelY: 14,
        text: "Logo dan hurufnya akrilik",
      },
      {
        x: 83,
        y: 67.5,
        labelX: 85,
        labelY: 45,
        // Cukup sempit supaya tidak menutupi logonya.
        labelWidth: 10,
        text: "Setiap huruf punya lampu sendiri",
      },
      { x: 42, y: 94, labelX: 57.5, labelY: 94, text: "Jalur kabelnya" },
    ],
  },
  cover: { image: hasil, alt: ALT_HASIL },
  ogImage: "/artikel/jasa-huruf-timbul-led-tangerang/og.jpg",
  service: {
    price: "ditaksir per proyek, sudah termasuk pasang",
    duration: "1 sampai 2 minggu",
    durationNote: "sampai terpasang",
    material: "Akrilik, lampu LED di dalam huruf",
    extra: { label: "Garansi", value: "3 bulan" },
    examples: "PT Global Inti Solusindo",
  },
  order: {
    opening: "saya mau tanya harga huruf timbul LED untuk kantor.",
    fields: [
      {
        id: "name",
        type: "text",
        label: "Nama perusahaan",
        line: "Nama perusahaan",
        placeholder: "PT Global Inti Solusindo",
      },
      {
        id: "wall",
        type: "choice",
        label: "Dindingnya",
        line: "Dinding",
        options: ["Bata", "Partisi", UNKNOWN.id],
      },
      {
        id: "size",
        type: "text",
        label: "Ukuran dinding",
        line: "Ukuran dinding",
        placeholder: "Perkiraan lebar dan tinggi",
      },
      {
        id: "address",
        type: "text",
        label: "Alamat kantor",
        line: "Alamat kantor",
        placeholder: "Nama gedung dan jalannya",
      },
      {
        id: "date",
        type: "date",
        label: "Harus terpasang tanggal, kalau ada",
        line: "Harus terpasang",
      },
    ],
  },
  cta: {
    title: "Kirim foto dindingnya, kami taksir harganya",
    text: "Sertakan logo dan alamat kantornya. Kami balas dengan saran ukuran dan harganya, sudah termasuk pasang.",
    visit:
      "Silakan datang untuk melihat contoh bahan atau membicarakan ukurannya. Kalau tidak sempat, kirim saja foto dinding dan logonya lewat WhatsApp.",
    note: "Tanya dulu juga boleh.",
  },
  toc: [
    { id: "proyek", title: "Cara kami memasang 21 huruf itu" },
    { id: "harga", title: "Yang membuat harganya beda" },
    { id: "logo-atau-nama", title: "Logo saja atau dengan nama lengkap?" },
    { id: "cara-pesan", title: "Cara pesan" },
    { id: "tanya-jawab", title: "Tanya jawab" },
  ],
  Body,
}

function Body() {
  const { email } = CONTACT

  return (
    <>
      <H2 id="proyek">Cara kami memasang 21 huruf itu</H2>
      <P>
        Hurufnya dipasang dua tahap. Bagian belakangnya dulu, yang berisi
        lampu, disekrup satu per satu ke dinding mengikuti kertas pola. Mukanya
        menyusul setelah semua kabel beres.
      </P>
      <PhotoPair
        photos={[
          {
            image: polaDekat,
            full: pola,
            alt: "Pemasang Mia Printing menempelkan huruf timbul mengikuti kertas pola biru di dinding kantor",
            caption:
              "Huruf L sedang dicocokkan dengan kertas pola. Logo GIS di atasnya sudah terpasang.",
            points: [
              {
                x: 41,
                y: 12,
                labelX: 21,
                labelY: 10,
                text: "Logo, belum ada mukanya",
              },
              { x: 46, y: 68, labelX: 35, labelY: 92, text: "Huruf L" },
              { x: 80, y: 62, labelX: 84, labelY: 86, text: "Kertas pola" },
            ],
          },
          {
            image: pemasanganDekat,
            full: pemasangan,
            alt: "Dua pemasang Mia Printing merapikan kabel huruf timbul PT. Global Inti Solusindo di dinding kantor",
            caption: "Hampir semua huruf sudah naik, kabelnya masih menjuntai.",
            points: [
              {
                x: 55,
                y: 19,
                labelX: 76,
                labelY: 26,
                text: "Bagian belakang, isinya lampu",
              },
              {
                x: 32,
                y: 72,
                labelX: 22,
                labelY: 90,
                text: "Kabel tiap huruf",
              },
            ],
          },
        ]}
      />
      <P>Yang paling merepotkan kabelnya, karena setiap huruf punya sendiri.</P>
      <P>
        Dinding di bawah tulisan dipotong di tiga tempat, kabelnya dimasukkan
        ke dalam, lalu potongannya ditutup lagi.
      </P>
      <Photo
        strip
        image={jalurKabel}
        alt="Tiga kotak tipis di dinding, di bawah tulisan PT. Global Inti Solusindo yang menyala hijau"
        caption="Tiga kotak tipis di bawah tulisan itu bekas potongannya."
        // Di HP fotonya dipotong supaya kotaknya cukup besar untuk dilihat.
        plainOnPhone
        imageClassName="max-md:aspect-[3.5] max-md:object-cover max-md:object-[18%_50%]"
        points={[
          { x: 8.5, y: 79, labelX: 24, labelY: 82, text: "Jalur kabel 1" },
          { x: 41, y: 77, labelX: 58, labelY: 82, text: "Jalur kabel 2" },
          { x: 72, y: 75, labelX: 89, labelY: 82, text: "Jalur kabel 3" },
        ]}
      />
      <P>
        Jadi kalau kantor Anda sedang direnovasi, hubungi kami sebelum
        dindingnya dicat. Jalur kabelnya bisa dibuat sekalian, dan catnya tidak
        perlu diulang. Untuk kantor yang sudah dipakai, tim kami bisa memasang
        malam hari atau akhir pekan.
      </P>

      <H2 id="harga">Yang membuat harganya beda</H2>
      <P>
        Harganya kami taksir per proyek, dan sudah termasuk pasang. Yang paling
        berpengaruh jumlah hurufnya, karena setiap huruf dibuat, diberi lampu,
        dan disambung kabelnya sendiri-sendiri.
      </P>
      <LetterCount
        example="PT Maju Bersama"
        reference="PT Global Inti Solusindo"
      />
      <P>
        Yang paling hemat itu logo saja. Begitu ditambah nama lengkap, harganya
        naik mengikuti jumlah hurufnya. Nama PT Global Inti Solusindo sudah 21
        huruf, belum termasuk logonya.
      </P>
      {email && (
        <MarginNote>
          Penawaran resmi dan invoice kami kirim lewat email{" "}
          <a href={emailHref(email)}>{email}</a>.
        </MarginNote>
      )}

      <H2 id="logo-atau-nama">Logo saja atau dengan nama lengkap?</H2>
      <P>
        Lihat dulu lebar dindingnya. Nama panjang di dinding sempit hurufnya
        jadi kecil-kecil, dan logonya ikut mengecil supaya seimbang. Di dinding
        seperti itu lebih baik logonya saja, dibuat besar.
      </P>
      <WallFitTool example="PT Global Inti Solusindo" />
      <P>
        Kalau namanya mau menyusul nanti, bilang dari awal. Tempatnya bisa
        disisakan, jadi logonya tidak perlu digeser.
      </P>

      <TryName
        title="Coba nama perusahaan Anda"
        label="Nama perusahaan"
        example="Nama Anda"
        wall="putih"
        light="hijau"
      />

      <H2 id="cara-pesan">Cara pesan</H2>
      <P>Kirim ini lewat WhatsApp:</P>
      <Checklist
        items={[
          "Foto dindingnya dari depan, dengan perkiraan lebar dan tingginya. Sebutkan juga dindingnya bata atau partisi, karena jalur kabelnya beda.",
          "Logo, kalau bisa file aslinya (CDR, AI, atau PDF).",
          "Alamat kantor, dan kapan ruangannya bisa dipakai untuk memasang.",
        ]}
      />
      <OrderForm />
      <P>
        Kami balas dengan saran ukuran dan harganya. Setelah Anda setuju,
        hurufnya kami buat, lalu tim kami datang memasang. Semuanya biasanya 1
        sampai 2 minggu.
      </P>
      <Schedule
        question="Harus terpasang tanggal berapa?"
        done="Sudah terpasang"
        weeks={[1, 2]}
      />

      <H2 id="tanya-jawab">Tanya jawab</H2>
      <Faq
        items={[
          {
            question: "Dindingnya dibor?",
            answer:
              "Ya, setiap huruf disekrup ke dinding. Kalau kantornya sewa, tanyakan dulu ke pengelola gedung apakah dindingnya boleh dibor dan dipotong untuk jalur kabel.",
          },
          {
            question: "Logo kami rumit, bisa dibuat?",
            answer:
              "Logo GIS di foto juga melengkung dan hurufnya saling bersilangan. Kirim dulu file logonya, nanti kami cek.",
          },
          {
            question: "Belum punya file logonya?",
            answer:
              "Kirim foto logo yang paling jelas, nanti admin kami bantu siapkan.",
          },
          {
            question: "Bisa untuk di luar ruangan?",
            answer: (
              <>
                Bisa, tapi bahannya beda. Untuk luar ruangan sisinya pelat
                galvanis. Contohnya ada di artikel{" "}
                <Link href="/artikel/jasa-papan-nama-toko-tangerang">
                  papan nama toko
                </Link>
                .
              </>
            ),
          },
          {
            question: "Bisa pasang di luar Tangerang?",
            answer:
              "Kirim dulu alamatnya, nanti admin cek jadwal dan biayanya.",
          },
        ]}
      />
    </>
  )
}

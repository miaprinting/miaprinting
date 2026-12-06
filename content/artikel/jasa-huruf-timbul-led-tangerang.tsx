/**
 * Artikel layanan: huruf timbul LED untuk logo di dalam kantor, oleh
 * Mia Printing di Pasar Kemis, Tangerang.
 *
 * Pembaca: pemilik usaha atau staf kantor yang diminta memasang logo
 * perusahaan. Yang paling sering mereka tanyakan: harganya dan berapa lama.
 * Keduanya dijawab di pembuka dan kotak Ringkasnya.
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
  Figure,
  H2,
  KeyFacts,
  P,
  ShopLocation,
} from "@/components/artikel/article-blocks"
import { CONTACT, emailHref, whatsappMessage } from "@/lib/contact"

import hasilMenyala from "@/public/artikel/jasa-huruf-timbul-led-tangerang/huruf-timbul-led-menyala.webp"
import pemasangan from "@/public/artikel/jasa-huruf-timbul-led-tangerang/pemasangan-huruf-timbul.webp"
import polaPosisi from "@/public/artikel/jasa-huruf-timbul-led-tangerang/pola-posisi-huruf-timbul.webp"

/** Pesan WhatsApp untuk semua tombol chat di artikel ini. */
const WHATSAPP_MESSAGE = whatsappMessage(
  "saya mau tanya harga huruf timbul LED untuk kantor.",
  ["Nama perusahaan:", "Ukuran dinding:", "Alamat kantor:"]
)

export const article: Article = {
  slug: "jasa-huruf-timbul-led-tangerang",
  title: "Jasa Huruf Timbul LED di Tangerang: 21 Huruf Terpasang Setengah Hari",
  seoTitle: "Jasa Huruf Timbul LED Tangerang untuk Kantor",
  description:
    "Huruf timbul LED untuk logo kantor, dibuat dan dipasang Mia Printing di Pasar Kemis, Tangerang. Estimasi 1 sampai 2 minggu, bisa pasang malam hari.",
  excerpt:
    "Nama PT Global Inti Solusindo ada 21 huruf, dan setiap hurufnya punya kabel sendiri. Di foto ini kabelnya tidak kelihatan karena semuanya kami masukkan ke dalam dinding. Memasangnya setengah hari, dan dari harga disetujui sampai terpasang biasanya 1 sampai 2 minggu. Toko kami di Pasar Kemis, Tangerang.",
  category: "Layanan",
  line: "reklame",
  publishedAt: "2026-12-06",
  updatedAt: "2026-12-07",
  readingMinutes: 3,
  cover: {
    image: hasilMenyala,
    alt: "Huruf timbul LED hijau menyala berbentuk logo GIS dan tulisan PT. Global Inti Solusindo, hasil kerja Mia Printing",
    caption:
      "Logo PT Global Inti Solusindo. Tiga kotak tipis di bawah tulisan itu jalur kabelnya.",
  },
  ogImage: "/artikel/jasa-huruf-timbul-led-tangerang/og.jpg",
  // Senada dengan nyala hijau di foto utama.
  glow: "bg-green-500/20",
  cta: {
    title: "Kirim foto dindingnya, kami taksir harganya",
    text: "Sertakan logo dan alamat kantornya. Kami balas dengan saran ukuran dan harganya, sudah termasuk pasang.",
    whatsappMessage: WHATSAPP_MESSAGE,
    button: "Tanya harga",
    note: "Tanya dulu juga boleh.",
  },
  toc: [
    { id: "proyek", title: "Cara kami memasang 21 huruf itu" },
    { id: "harga", title: "Yang membuat harganya beda" },
    { id: "logo-atau-nama", title: "Logo saja atau dengan nama lengkap?" },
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
            value: <a href="#harga">Ditaksir per proyek, sudah termasuk pasang</a>,
          },
          {
            label: "Lama pengerjaan",
            value: "Biasanya 1 sampai 2 minggu, sampai terpasang",
          },
          {
            label: "Pemasangan",
            value: "Oleh tim kami, bisa malam hari atau akhir pekan",
          },
          { label: "Bahan", value: "Akrilik, lampu LED di dalam huruf" },
          { label: "Garansi", value: "3 bulan" },
          {
            label: "Lokasi kami",
            value: <a href="#lokasi">Pasar Kemis, Kabupaten Tangerang</a>,
          },
        ]}
      />

      <H2 id="proyek">Cara kami memasang 21 huruf itu</H2>
      <P>
        Hurufnya dipasang dua tahap. Bagian belakangnya dulu, yang berisi
        lampu, disekrup satu per satu ke dinding mengikuti kertas pola. Mukanya
        menyusul setelah semua kabel beres.
      </P>
      <Figure
        image={polaPosisi}
        alt="Pemasang Mia Printing menempelkan huruf timbul mengikuti kertas pola biru di dinding kantor"
        caption="Huruf L sedang dicocokkan dengan kertas pola. Logo GIS di atasnya sudah terpasang."
      />
      <P>Yang paling merepotkan kabelnya, karena setiap huruf punya sendiri.</P>
      <Figure
        image={pemasangan}
        alt="Dua pemasang Mia Printing merapikan kabel huruf timbul PT. Global Inti Solusindo di dinding kantor"
        caption="Hampir semua huruf sudah naik, kabelnya masih menjuntai."
      />
      <P>
        Dinding di bawah tulisan dipotong di tiga tempat, kabelnya dimasukkan
        ke dalam, lalu potongannya ditutup lagi.
      </P>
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
      <P>
        Yang paling hemat itu logo saja. Begitu ditambah nama lengkap, harganya
        naik mengikuti jumlah hurufnya. Nama PT Global Inti Solusindo sudah 21
        huruf, belum termasuk logonya.
      </P>
      {email && (
        <P>
          Penawaran resmi dan invoice kami kirim lewat email{" "}
          <a href={emailHref(email)}>{email}</a>.
        </P>
      )}

      <H2 id="logo-atau-nama">Logo saja atau dengan nama lengkap?</H2>
      <P>
        Lihat dulu lebar dindingnya. Nama panjang di dinding sempit hurufnya
        jadi kecil-kecil, dan logonya ikut mengecil supaya seimbang. Di dinding
        seperti itu lebih baik logonya saja, dibuat besar.
      </P>
      <P>
        Kalau namanya mau menyusul nanti, bilang dari awal. Tempatnya bisa
        disisakan, jadi logonya tidak perlu digeser.
      </P>

      <H2 id="cara-pesan">Cara pesan</H2>
      <P>Kirim ini lewat WhatsApp:</P>
      <Checklist
        items={[
          "Foto dindingnya dari depan, dengan perkiraan lebar dan tingginya. Sebutkan juga dindingnya bata atau partisi, karena jalur kabelnya beda.",
          "Logo, kalau bisa file aslinya (CDR, AI, atau PDF).",
          "Alamat kantor, dan kapan ruangannya bisa dipakai untuk memasang.",
        ]}
      />
      <P>
        Kami balas dengan saran ukuran dan harganya. Setelah Anda setuju,
        hurufnya kami buat, lalu tim kami datang memasang. Semuanya biasanya 1
        sampai 2 minggu.
      </P>

      <H2 id="lokasi">Toko kami di Pasar Kemis, Tangerang</H2>
      <P>
        Silakan datang untuk melihat contoh bahan atau membicarakan ukurannya.
        Kalau tidak sempat, kirim saja foto dinding dan logonya lewat WhatsApp.
      </P>
      <ShopLocation
        whatsappMessage={WHATSAPP_MESSAGE}
        remoteText="Kirim foto dinding, logo, dan alamat kantornya lewat WhatsApp."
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

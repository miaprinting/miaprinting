/**
 * Artikel layanan: cutting sticker untuk rambu K3, kaca, kendaraan, dan label
 * mesin, oleh Mia Printing di Pasar Kemis, Tangerang.
 *
 * Pembaca: staf pabrik yang diminta menyiapkan rambu, dan pemilik usaha yang
 * mau memasang tulisan di kaca atau mobil. Yang paling sering mereka tanyakan:
 * harganya, berapa lama, bisa pesan sedikit atau tidak, dan apakah sekalian
 * dipasang. Semuanya dijawab di kepala artikel (`answers`).
 *
 * Produknya disebut "cutting sticker", bukan "stiker vinyl": warnanya dari
 * lembaran stiker yang dipotong mesin, tidak dicetak.
 *
 * Gayanya mengikuti `PANDUAN.md` di folder ini. Cara membuat, lama pengerjaan,
 * hitungan bahan, dan pemasangannya berasal dari pemilik; sisanya dari yang
 * terlihat di foto. Angka harga sengaja tidak ditulis.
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
import { ColorLayers } from "@/components/artikel/color-layers"
import { MaskingSteps } from "@/components/artikel/masking-steps"
import { OrderForm } from "@/components/artikel/order-form"
import { StickerCostDrawing } from "@/components/artikel/sticker-cost-drawing"
import { CONTACT, emailHref } from "@/lib/contact"
import { UNKNOWN } from "@/lib/order"

import hurufKecil from "@/public/artikel/jasa-cutting-sticker-tangerang/huruf-kecil-rambu-k3.webp"
import kartu from "@/public/artikel/jasa-cutting-sticker-tangerang/cutting-sticker-rambu-k3.webp"
import rambu from "@/public/artikel/jasa-cutting-sticker-tangerang/rambu-k3-cutting-sticker.webp"
import rambuDekat from "@/public/artikel/jasa-cutting-sticker-tangerang/rambu-k3-cutting-sticker-dekat.webp"

const ALT_RAMBU =
  "Tumpukan rambu K3 dari cutting sticker merah dan biru di atas dasar putih, bertuliskan WARNING dan NO SMOKING AREA, buatan Mia Printing"

export const article: Article = {
  slug: "jasa-cutting-sticker-tangerang",
  locale: "id",
  title: "Jasa Cutting Sticker di Tangerang: Rambu K3 Tanpa Dicetak",
  name: "Cutting sticker",
  seoTitle: "Jasa Cutting Sticker Tangerang & Rambu K3",
  description:
    "Cutting sticker untuk rambu K3, kaca, kendaraan, dan label mesin. Dipotong per warna di Pasar Kemis, Tangerang. Biasanya jadi 1 sampai 2 hari kerja.",
  intro:
    "Rambu di foto ini pesanan sebuah pabrik, dan tidak ada yang dicetak. Merah dan birunya dipotong mesin dari lembaran stiker warna, lalu ditempel bertumpuk di atas stiker putih. Itu yang disebut cutting sticker, dan biasanya jadi dalam 1 sampai 2 hari kerja. Toko kami di Pasar Kemis, Tangerang.",
  category: "layanan",
  line: "digital-printing",
  publishedAt: "2026-12-08",
  readingMinutes: 4,
  // Senada dengan kepala rambu di foto: huruf putih di atas merah.
  sign: { wall: "merah", light: "putih" },
  answers: [
    {
      question: "Harganya berapa?",
      answer: "Dihitung per meter",
      detail:
        "Minimal satu meter tiap warna. Pesan sedikit bisa, tapi jatuhnya lebih mahal.",
    },
    {
      question: "Berapa lama?",
      answer: "1 sampai 2 hari kerja",
      detail: "Biasanya, sejak desain dan harganya disetujui.",
    },
    {
      question: "Sekalian dipasang?",
      answer: "Bisa, oleh tim kami",
      detail: "Biayanya terpisah. Ditempel sendiri juga bisa.",
    },
  ],
  hero: {
    image: rambuDekat,
    full: rambu,
    alt: ALT_RAMBU,
    subject: "Rambu K3 pesanan pabrik",
    points: [
      {
        x: 51.3,
        y: 30.5,
        labelX: 58,
        labelY: 9,
        text: "Dari stiker merah",
      },
      {
        x: 78.6,
        y: 41.5,
        labelX: 86,
        labelY: 26,
        text: "Dari stiker biru",
      },
      {
        x: 18,
        y: 60,
        labelX: 14,
        labelY: 88,
        text: "Dasarnya stiker putih",
      },
    ],
  },
  cover: { image: kartu, alt: ALT_RAMBU },
  ogImage: "/artikel/jasa-cutting-sticker-tangerang/og.jpg",
  service: {
    price: "dihitung per meter, minimal satu meter tiap warna",
    duration: "1 sampai 2 hari kerja",
    durationNote: "sejak desain dan harganya disetujui",
    material: "Stiker warna, tidak dicetak",
    extra: { label: "Juga untuk", value: "Kaca dan kendaraan" },
    examples: "rambu K3 pesanan pabrik",
  },
  order: {
    opening: "saya mau tanya harga cutting sticker.",
    files: "File desainnya",
    fields: [
      {
        id: "use",
        type: "choice",
        label: "Untuk apa",
        line: "Untuk",
        options: ["Rambu K3", "Kaca", "Kendaraan", "Label mesin", "Lainnya"],
      },
      {
        id: "text",
        type: "text",
        label: "Tulisannya",
        line: "Tulisan",
        placeholder: "Dilarang Merokok",
      },
      {
        id: "size",
        type: "text",
        label: "Ukuran dan jumlah",
        line: "Ukuran dan jumlah",
        placeholder: "30 × 20 cm, 10 lembar",
      },
      {
        id: "colors",
        type: "text",
        label: "Warna",
        line: "Warna",
        placeholder: "Merah, biru, putih",
      },
      {
        id: "install",
        type: "choice",
        label: "Pemasangan",
        line: "Pemasangan",
        options: ["Ditempel sendiri", "Dipasang tim Mia Printing", UNKNOWN.id],
      },
      {
        id: "address",
        type: "text",
        label: "Alamat, kalau minta dipasang",
        line: "Alamat",
        placeholder: "Jalan dan kecamatannya",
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
    title: "Kirim tulisan dan ukurannya, kami hitung harganya",
    text: "Sebutkan juga warnanya dan mau ditempel di mana. Kalau minta dipasang tim kami, sertakan alamatnya.",
    visit:
      "Silakan datang untuk melihat contoh stikernya. Pesanan yang sudah jadi juga diambil di sini, kecuali tim kami yang memasang.",
    note: "Tanya dulu juga boleh.",
  },
  toc: [
    { id: "per-warna", title: "Rambunya dibuat dari tiga lembar stiker" },
    { id: "harga", title: "Harganya dihitung per meter, per warna" },
    { id: "kapan-dicetak", title: "Kapan lebih pas dicetak" },
    { id: "pasang", title: "Ditempel sendiri atau kami pasang" },
    { id: "cara-pesan", title: "Cara pesan" },
    { id: "tanya-jawab", title: "Tanya jawab" },
  ],
  Body,
}

function Body() {
  const { email } = CONTACT

  return (
    <>
      <H2 id="per-warna">Rambunya dibuat dari tiga lembar stiker</H2>
      <P>
        File rambunya dari pabrik, jadi kami tinggal memecahnya per warna.
        Rambu dilarang merokok, misalnya, jadi tiga lembar.
      </P>
      <ColorLayers
        title="Rambu dilarang merokok, dipisah per warna"
        layers={[
          { color: "Merah", part: "Kepala rambu, lingkaran, dan tulisannya" },
          { color: "Biru", part: "Bingkai dan gambar rokoknya" },
          { color: "Putih", part: "Dasarnya, seukuran rambu" },
        ]}
        note="Digambar dari rambu di foto."
      >
        Tiga warna berarti tiga lembar. Harganya nanti juga dihitung dari situ.
      </ColorLayers>
      <P>
        Yang paling merepotkan tulisannya. Satu lembar rambu WARNING di foto
        punya 87 huruf yang kecil-kecil, karena isinya dua bahasa. Mesin hanya
        memotong garis tepinya. Sisa stiker di sela huruf, termasuk lubang di
        dalam a, e, dan o, dikupas satu per satu dengan tangan.
      </P>
      <Photo
        image={hurufKecil}
        alt="Rambu WARNING dari dekat, dengan tulisan biru kecil dua bahasa di atas stiker putih"
        caption="Foto yang sama dengan di atas, diperbesar."
        points={[
          {
            x: 87,
            y: 33,
            labelX: 78,
            labelY: 9,
            text: "Bidang besar, cepat dikupas",
          },
          {
            x: 57.8,
            y: 91.5,
            labelX: 82,
            labelY: 84,
            labelWidth: 12,
            text: "Huruf kecil, lubangnya dikupas satu per satu",
          },
        ]}
      />
      <P>
        Jadi kalau tulisan di rambu Anda bisa dipendekkan, pendekkan saja.
        Hurufnya bisa dibuat lebih besar dan rambunya terbaca dari lebih jauh.
      </P>

      <H2 id="harga">Harganya dihitung per meter, per warna</H2>
      <P>
        Bahannya dihitung minimal satu meter untuk tiap warna. Setelah itu yang
        berpengaruh ukuran stikernya dan seberapa kecil hurufnya.
      </P>
      <StickerCostDrawing
        locale="id"
        levels={[
          {
            note: "Paling hemat",
            title: "Jam buka di kaca",
            text: "Satu warna, jadi bahannya minimal satu meter. Hurufnya besar.",
          },
          {
            note: "Lebih mahal",
            title: "Nama dan logo di mobil",
            text: "Dua warna, jadi bahannya minimal dua meter.",
          },
          {
            note: "Paling mahal",
            title: "Rambu tiga warna",
            text: "Bahannya minimal tiga meter, dan huruf kecilnya banyak.",
          },
        ]}
        caption="Contoh untuk pesanan kecil. Kalau ukurannya besar atau jumlahnya banyak, hitungannya ikut naik."
      />
      <P>
        Pesan satu lembar pun bisa, tapi jatuhnya lebih mahal karena satu meter
        tadi tetap dihitung, walaupun yang terpakai sedikit. Supaya tidak
        sayang, sekalian buat stiker lain yang warnanya sama, misalnya nomor
        mesin atau nama ruangan. Tanyakan ke admin masih muat berapa.
      </P>
      {email && (
        <MarginNote>
          Penawaran resmi dan invoice untuk perusahaan kami kirim lewat email{" "}
          <a href={emailHref(email)}>{email}</a>.
        </MarginNote>
      )}

      <H2 id="kapan-dicetak">Kapan lebih pas dicetak</H2>
      <P>
        Satu lembar stiker hanya punya satu warna rata. Foto dan gradasi tidak
        bisa dibuat dengan cara ini, jadi gambar seperti itu lebih pas dicetak.
        Contohnya <Link href="/produk#digital-printing">label kemasan</Link>{" "}
        yang ada foto produknya.
      </P>
      <P>
        Logo yang warnanya banyak juga perlu dihitung dulu. Lima warna berarti
        bahannya minimal lima meter, padahal untuk satu stiker kecil yang
        terpakai hanya sedikit. Coba lihat logonya dalam satu warna. Kalau
        masih gampang dikenali, pakai yang itu saja.
      </P>

      <H2 id="pasang">Ditempel sendiri atau kami pasang</H2>
      <P>
        Stikernya sudah kami beri masking, yaitu lapisan bantu yang menahan
        semua huruf di tempatnya. Jadi tulisannya pindah sekaligus, tidak
        ditempel huruf demi huruf. Kalau mau menempel sendiri, urutannya
        begini.
      </P>
      <MaskingSteps
        locale="id"
        steps={[
          {
            title: "Bersihkan",
            text: "Lap permukaannya dari debu dan minyak, lalu tunggu sampai kering.",
          },
          {
            title: "Tempelkan",
            text: "Kupas kertas di belakangnya, lalu tempelkan pelan-pelan dari satu sisi.",
          },
          {
            title: "Gosok",
            text: "Pakai kartu plastik, dari tengah ke tepi, sampai semua huruf menempel.",
          },
          {
            title: "Kupas maskingnya",
            text: "Tarik pelan-pelan sambil direbahkan. Kalau ada huruf yang ikut terangkat, gosok lagi.",
          },
        ]}
      />
      <P>
        Bodi mobil dan kaca yang lebar lebih susah dikerjakan sendiri. Tim kami
        bisa memasang, dan biayanya dihitung terpisah. Sebutkan alamatnya waktu
        chat supaya bisa dihitung sekalian.
      </P>

      <H2 id="cara-pesan">Cara pesan</H2>
      <P>Kirim ini lewat WhatsApp:</P>
      <Checklist
        items={[
          "Tulisannya, diketik. Kalau rambunya banyak, satu baris untuk satu rambu.",
          "File desainnya kalau sudah ada, lebih baik CDR, AI, atau PDF.",
          "Ukuran, jumlah, dan warna yang Anda mau.",
          "Mau ditempel di mana, misalnya di kaca, pelat mesin, atau bodi mobil.",
        ]}
      />
      <OrderForm />
      <P>
        Kami balas dengan harganya. Setelah desain dan harganya disetujui,
        stikernya biasanya jadi dalam 1 sampai 2 hari kerja. Pesanan ratusan
        lembar lebih lama, jadi sebutkan jumlah dan tanggalnya dari awal.
      </P>

      <H2 id="tanya-jawab">Tanya jawab</H2>
      <Faq
        items={[
          {
            question: "Apa bedanya dengan stiker vinyl?",
            answer:
              "Yang biasa disebut stiker vinyl itu dicetak, jadi gambarnya dari tinta. Cutting sticker tidak dicetak. Warnanya dari lembaran stikernya, dan mesin langsung memotong bentuk huruf atau gambarnya.",
          },
          {
            question: "Di kaca nanti ada latarnya?",
            answer:
              "Tidak ada. Yang menempel hanya hurufnya, jadi kaca di sela-selanya tetap bening.",
          },
          {
            question: "Warnanya bisa sama dengan logo kami?",
            answer:
              "Tergantung lembaran stiker yang ada. Kirim logonya, nanti admin cek warna yang paling dekat.",
          },
          {
            question: "Belum punya desain, bisa dibantu?",
            answer:
              "Bisa. Kirim tulisannya dan contoh yang Anda suka, nanti admin kami bantu siapkan.",
          },
          {
            question: "Rambu K3 harus dipasang di mana?",
            answer:
              "Di tempat yang mudah dilihat dan terbaca. Itu yang diminta Undang-Undang Keselamatan Kerja (UU No. 1 Tahun 1970, Pasal 14), dan letaknya mengikuti petunjuk pengawas atau ahli K3.",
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

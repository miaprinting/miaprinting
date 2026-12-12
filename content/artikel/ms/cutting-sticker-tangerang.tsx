/**
 * Versi bahasa Melayu artikel `jasa-cutting-sticker-tangerang.tsx`: cutting
 * sticker untuk rambu K3, kaca, kendaraan, dan label mesin.
 *
 * Isinya terjemahan artikel Indonesianya, dengan fakta yang sama persis.
 * Kalau artikel Indonesianya berubah, ubah juga file ini (lihat bagian
 * "Versi bahasa lain" di `PANDUAN.md`). Foto, penanda, dan alat bantunya
 * sama; hanya teksnya yang diterjemahkan.
 *
 * Produknya tetap disebut "cutting sticker", bukan pelekat vinyl: warnanya
 * dari lembaran stiker yang dipotong mesin, tidak dicetak.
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
  "Timbunan papan tanda keselamatan K3 daripada cutting sticker merah dan biru di atas dasar putih, bertulis WARNING dan NO SMOKING AREA, dibuat oleh Mia Printing"

export const article: Article = {
  slug: "cutting-sticker-tangerang",
  locale: "ms",
  title: "Cutting Sticker di Tangerang: Papan Tanda Keselamatan K3 Tanpa Cetakan",
  name: "Cutting sticker",
  seoTitle: "Cutting Sticker & Papan Tanda K3 di Tangerang",
  description:
    "Cutting sticker untuk papan tanda keselamatan K3, kaca, kenderaan dan label mesin, dipotong warna demi warna di Pasar Kemis, Tangerang. Biasanya 1 hingga 2 hari bekerja.",
  intro:
    "Papan tanda dalam foto ini ditempah oleh sebuah kilang, dan tiada satu pun yang dicetak. Warna merah dan biru dipotong dengan mesin daripada kepingan pelekat berwarna, kemudian ditindih di atas pelekat putih. Itulah yang kami panggil cutting sticker, dan biasanya siap dalam 1 hingga 2 hari bekerja. Kedai kami di Pasar Kemis, Tangerang.",
  category: "layanan",
  line: "digital-printing",
  publishedAt: "2026-12-08",
  readingMinutes: 4,
  // Senada dengan kepala rambu di foto: huruf putih di atas merah.
  sign: { wall: "merah", light: "putih" },
  answers: [
    {
      question: "Berapa harganya?",
      answer: "Harga mengikut meter",
      detail:
        "Sekurang-kurangnya satu meter bagi setiap warna. Tempahan kecil boleh, tetapi lebih mahal bagi setiap keping.",
    },
    {
      question: "Berapa lama?",
      answer: "1 hingga 2 hari bekerja",
      detail: "Biasanya, dari reka bentuk dan harga dipersetujui.",
    },
    {
      question: "Dipasang sekali?",
      answer: "Ya, pasukan kami boleh",
      detail: "Caj berasingan. Anda juga boleh menampalnya sendiri.",
    },
  ],
  hero: {
    image: rambuDekat,
    full: rambu,
    alt: ALT_RAMBU,
    subject: "Papan tanda K3 untuk kilang",
    points: [
      {
        x: 51.3,
        y: 30.5,
        labelX: 58,
        labelY: 9,
        text: "Daripada pelekat merah",
      },
      {
        x: 78.6,
        y: 41.5,
        labelX: 86,
        labelY: 26,
        text: "Daripada pelekat biru",
      },
      {
        x: 18,
        y: 60,
        labelX: 14,
        labelY: 88,
        text: "Dasarnya pelekat putih",
      },
    ],
  },
  cover: { image: kartu, alt: ALT_RAMBU },
  ogImage: "/artikel/jasa-cutting-sticker-tangerang/og.jpg",
  service: {
    price: "harga mengikut meter, sekurang-kurangnya satu meter bagi setiap warna",
    duration: "1 hingga 2 hari bekerja",
    durationNote: "dari reka bentuk dan harga dipersetujui",
    material: "Pelekat berwarna, tidak dicetak",
    extra: { label: "Juga untuk", value: "Kaca dan kenderaan" },
    examples: "Papan tanda K3 yang ditempah oleh kilang",
  },
  order: {
    opening: "saya ingin bertanya harga cutting sticker.",
    files: "Fail reka bentuk",
    fields: [
      {
        id: "use",
        type: "choice",
        label: "Kegunaan",
        line: "Untuk",
        options: [
          "Papan tanda K3",
          "Kaca",
          "Kenderaan",
          "Label mesin",
          "Lain-lain",
        ],
      },
      {
        id: "text",
        type: "text",
        label: "Tulisan",
        line: "Tulisan",
        placeholder: "No Smoking",
      },
      {
        id: "size",
        type: "text",
        label: "Saiz dan kuantiti",
        line: "Saiz dan kuantiti",
        placeholder: "30 × 20 cm, 10 keping",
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
        options: [
          "Saya tampal sendiri",
          "Dipasang oleh pasukan Mia Printing",
          UNKNOWN.ms,
        ],
      },
      {
        id: "address",
        type: "text",
        label: "Alamat, jika mahu dipasang",
        line: "Alamat",
        placeholder: "Jalan dan kawasan",
      },
      {
        id: "date",
        type: "date",
        label: "Diperlukan pada, jika ada tarikh",
        line: "Diperlukan pada",
      },
    ],
  },
  cta: {
    title: "Hantar tulisan dan saiznya, kami akan mengira harganya",
    text: "Beritahu juga warnanya dan di mana ia akan ditampal. Jika mahu pasukan kami memasangnya, sertakan alamat.",
    visit:
      "Anda dialu-alukan datang untuk melihat contoh pelekat. Tempahan yang sudah siap juga diambil di sini, kecuali jika pasukan kami yang memasangnya.",
    note: "Bertanya dahulu pun tidak mengapa.",
  },
  toc: [
    { id: "ikut-warna", title: "Papan tanda dibuat daripada tiga helai pelekat" },
    { id: "harga", title: "Harga mengikut meter, bagi setiap warna" },
    { id: "bila-cetak", title: "Bila cetakan lebih sesuai" },
    { id: "pemasangan", title: "Tampal sendiri, atau kami pasang" },
    { id: "cara-tempah", title: "Cara tempah" },
    { id: "soalan", title: "Soal jawab" },
  ],
  Body,
}

function Body() {
  const { email } = CONTACT

  return (
    <>
      <H2 id="ikut-warna">Papan tanda dibuat daripada tiga helai pelekat</H2>
      <P>
        Fail papan tanda datang daripada kilang, jadi kami hanya perlu
        memisahkannya mengikut warna. Papan tanda dilarang merokok, contohnya,
        menjadi tiga helai.
      </P>
      <ColorLayers
        title="Papan tanda dilarang merokok, dipisahkan mengikut warna"
        layers={[
          { color: "Merah", part: "Kepala papan tanda, bulatan dan tulisan" },
          { color: "Biru", part: "Bingkai dan gambar rokok" },
          { color: "Putih", part: "Dasar, sebesar papan tanda" },
        ]}
        note="Dilukis daripada papan tanda dalam foto."
      >
        Tiga warna bermakna tiga helai. Harganya juga dikira daripada itu.
      </ColorLayers>
      <P>
        Bahagian paling sukar ialah tulisannya. Satu papan tanda WARNING dalam
        foto ada 87 huruf kecil, kerana tulisannya dalam dua bahasa. Mesin hanya
        memotong garis luarnya. Lebihan pelekat di antara huruf, termasuk lubang
        di dalam a, e dan o, dikupas dengan tangan satu demi satu.
      </P>
      <Photo
        image={hurufKecil}
        alt="Gambar dekat papan tanda WARNING, dengan tulisan biru kecil dalam dua bahasa pada pelekat putih"
        caption="Foto yang sama seperti di atas, dibesarkan."
        points={[
          {
            x: 87,
            y: 33,
            labelX: 78,
            labelY: 9,
            text: "Kawasan besar, cepat dikupas",
          },
          {
            x: 57.8,
            y: 91.5,
            labelX: 82,
            labelY: 84,
            labelWidth: 12,
            text: "Huruf kecil, setiap lubang dikupas dengan tangan",
          },
        ]}
      />
      <P>
        Jadi jika tulisan pada papan tanda anda boleh dipendekkan, pendekkanlah.
        Hurufnya boleh dibuat lebih besar, dan papan tanda boleh dibaca dari
        jarak yang lebih jauh.
      </P>

      <H2 id="harga">Harga mengikut meter, bagi setiap warna</H2>
      <P>
        Bahan dicaj sekurang-kurangnya satu meter bagi setiap warna. Selepas
        itu, yang penting ialah saiz pelekat dan betapa kecil hurufnya.
      </P>
      <StickerCostDrawing
        locale="ms"
        levels={[
          {
            note: "Paling murah",
            title: "Waktu operasi pada kaca",
            text: "Satu warna, jadi sekurang-kurangnya satu meter bahan. Hurufnya besar.",
          },
          {
            note: "Lebih mahal",
            title: "Nama dan logo pada kereta",
            text: "Dua warna, jadi sekurang-kurangnya dua meter bahan.",
          },
          {
            note: "Paling mahal",
            title: "Papan tanda tiga warna",
            text: "Sekurang-kurangnya tiga meter bahan, dan banyak huruf kecil.",
          },
        ]}
        caption="Contoh untuk tempahan kecil. Untuk saiz besar atau kuantiti banyak, kosnya naik sewajarnya."
      />
      <P>
        Anda boleh menempah sehelai sahaja, tetapi lebih mahal, kerana satu
        meter itu tetap dicaj walaupun hanya sedikit yang digunakan. Untuk
        memanfaatkannya, tempah pelekat lain dalam warna yang sama pada masa
        yang sama, seperti nombor mesin atau nama bilik. Tanya admin kami berapa
        banyak lagi yang muat.
      </P>
      {email && (
        <MarginNote>
          Untuk syarikat, kami menghantar sebut harga rasmi dan invois melalui
          e-mel daripada <a href={emailHref(email)}>{email}</a>.
        </MarginNote>
      )}

      <H2 id="bila-cetak">Bila cetakan lebih sesuai</H2>
      <P>
        Sehelai pelekat hanya ada satu warna rata. Foto dan kecerunan warna
        tidak boleh dibuat dengan cara ini, jadi gambar seperti itu lebih baik
        dicetak. Contohnya,{" "}
        <Link href="/ms/produk#cetakan-digital">label pembungkusan</Link> dengan
        foto produk.
      </P>
      <P>
        Logo yang banyak warna juga perlu difikirkan dahulu. Lima warna bermakna
        sekurang-kurangnya lima meter bahan, walaupun satu pelekat kecil hanya
        menggunakan sedikit. Cuba lihat logo itu dalam satu warna. Jika masih
        mudah dikenali, gunakan versi itu.
      </P>

      <H2 id="pemasangan">Tampal sendiri, atau kami pasang</H2>
      <P>
        Kami memasang masking pada pelekat. Masking ialah lapisan pembawa yang
        memegang semua huruf di tempatnya, jadi tulisannya ditampal sekali gus,
        bukan huruf demi huruf. Jika anda mahu menampalnya sendiri, inilah
        urutannya.
      </P>
      <MaskingSteps
        locale="ms"
        steps={[
          {
            title: "Bersihkan",
            text: "Lap permukaan sehingga bebas daripada habuk dan minyak, kemudian tunggu sehingga kering.",
          },
          {
            title: "Tampal",
            text: "Kupas kertas belakang, kemudian letakkan pelekat perlahan-lahan dari satu sisi.",
          },
          {
            title: "Gosok",
            text: "Gunakan kad plastik, dari tengah ke tepi, sehingga setiap huruf melekat.",
          },
          {
            title: "Kupas masking",
            text: "Tarik perlahan-lahan sambil kekal rendah. Jika ada huruf yang ikut terangkat, gosok semula.",
          },
        ]}
      />
      <P>
        Badan kereta dan kaca yang lebar lebih sukar ditampal sendiri. Pasukan
        kami boleh memasangnya, dan pemasangan dicaj berasingan. Beritahu alamat
        semasa berbual supaya kosnya boleh dimasukkan.
      </P>

      <H2 id="cara-tempah">Cara tempah</H2>
      <P>Hantar perkara ini melalui WhatsApp:</P>
      <Checklist
        items={[
          "Tulisannya, ditaip. Jika banyak papan tanda, satu baris bagi setiap papan tanda.",
          "Fail reka bentuk jika ada, sebaik-baiknya CDR, AI atau PDF.",
          "Saiz, kuantiti dan warna yang anda mahu.",
          "Di mana ia akan ditampal, contohnya pada kaca, plat mesin atau badan kereta.",
        ]}
      />
      <OrderForm />
      <P>
        Kami akan membalas dengan harganya. Selepas reka bentuk dan harga
        dipersetujui, pelekat biasanya siap dalam 1 hingga 2 hari bekerja.
        Tempahan ratusan helai mengambil masa lebih lama, jadi beritahu kuantiti
        dan tarikhnya dari awal.
      </P>

      <H2 id="soalan">Soal jawab</H2>
      <Faq
        items={[
          {
            question: "Apa bezanya dengan pelekat vinyl?",
            answer:
              "Yang biasanya disebut pelekat vinyl ialah pelekat yang dicetak, jadi gambarnya daripada dakwat. Cutting sticker tidak dicetak. Warnanya daripada kepingan pelekat itu sendiri, dan mesin memotong huruf atau bentuk terus daripadanya.",
          },
          {
            question: "Adakah akan ada latar pada kaca?",
            answer:
              "Tidak. Hanya huruf yang melekat, jadi kaca di antaranya kekal jernih.",
          },
          {
            question: "Boleh warnanya sama dengan logo kami?",
            answer:
              "Bergantung pada kepingan pelekat yang kami ada. Hantar logo anda, dan admin kami akan menyemak warna yang paling hampir.",
          },
          {
            question: "Belum ada reka bentuk. Boleh bantu?",
            answer:
              "Boleh. Hantar tulisan dan contoh yang anda suka, dan admin kami akan membantu menyediakannya.",
          },
          {
            question: "Di mana papan tanda K3 perlu dipasang?",
            answer:
              "Di tempat yang mudah dilihat dan dibaca. Itulah yang dikehendaki Undang-Undang Keselamatan Kerja Indonesia (Undang-Undang No. 1 Tahun 1970, Perkara 14), dan kedudukan tepatnya mengikut arahan pengawas buruh atau ahli K3.",
          },
          {
            question: "Boleh pasang di luar Tangerang?",
            answer:
              "Hantar alamatnya dahulu, dan admin kami akan menyemak jadual dan kosnya.",
          },
        ]}
      />
    </>
  )
}

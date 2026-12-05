/**
 * Artikel layanan: jasa pembuatan & pemasangan huruf timbul LED oleh
 * Mia Printing di Pasar Kemis, Tangerang.
 *
 * Pesan utamanya: Mia Printing membuat huruf timbul LED sampai memasangnya
 * untuk perusahaan, dengan harga terjangkau, dan lokasinya di Pasar Kemis,
 * Tangerang. Proyek PT Global Inti Solusindo dipakai sebagai contoh hasil
 * kerja nyata (foto-fotonya).
 *
 * Isi artikel hanya memuat hal yang pasti benar. Angka harga, lama
 * pengerjaan, dan jenis bahan sengaja tidak ditulis karena belum
 * diketahui; bila sudah ada, tambahkan ke `KeyFacts` dan bagian harga,
 * lalu isi `updatedAt`. Alamat, peta, dan jam buka dibaca dari
 * `lib/contact.ts`.
 */
import type { Article } from "@/lib/articles"
import {
  Checklist,
  Faq,
  FeatureList,
  FigureGrid,
  H2,
  KeyFacts,
  P,
  ShopLocation,
  Step,
  Steps,
} from "@/components/artikel/article-blocks"
import { CONTACT, formatAddress } from "@/lib/contact"

import hasilMenyala from "@/public/artikel/jasa-huruf-timbul-led-tangerang/huruf-timbul-led-menyala.webp"
import pemasangan from "@/public/artikel/jasa-huruf-timbul-led-tangerang/pemasangan-huruf-timbul.webp"
import polaPosisi from "@/public/artikel/jasa-huruf-timbul-led-tangerang/pola-posisi-huruf-timbul.webp"

/** Pesan WhatsApp untuk semua tombol chat di artikel ini. */
const WHATSAPP_MESSAGE =
  "Halo Mia Printing, saya mau tanya harga huruf timbul LED untuk perusahaan saya.\n\nUkuran dinding:\nLokasi pemasangan:"

export const article: Article = {
  slug: "jasa-huruf-timbul-led-tangerang",
  title:
    "Jasa Huruf Timbul LED di Tangerang: Dibuat dan Dipasang dengan Harga Terjangkau",
  seoTitle: "Jasa Huruf Timbul LED Tangerang, Harga Terjangkau",
  description:
    "Buat dan pasang huruf timbul LED untuk logo perusahaan Anda di Mia Printing, Pasar Kemis, Tangerang. Harga terjangkau, tanya harga lewat WhatsApp.",
  excerpt:
    "Mia Printing di Pasar Kemis, Tangerang membuat huruf timbul LED untuk logo dan nama perusahaan Anda, lalu memasangnya langsung di lokasi. Satu tim mengerjakan semuanya, dengan harga yang tetap terjangkau.",
  category: "Layanan",
  line: "reklame",
  publishedAt: "2026-12-06",
  readingMinutes: 5,
  cover: {
    image: hasilMenyala,
    alt: "Huruf timbul LED hijau menyala berbentuk logo GIS dan tulisan PT. Global Inti Solusindo, hasil kerja Mia Printing",
    caption:
      "Huruf timbul LED buatan Mia Printing di kantor PT Global Inti Solusindo.",
  },
  ogImage: "/artikel/jasa-huruf-timbul-led-tangerang/og.jpg",
  // Senada dengan nyala hijau di foto utama.
  glow: "bg-green-500/20",
  cta: {
    title: "Pasang huruf timbul LED di kantor Anda",
    text: "Kirim file logo dan ukuran dinding lewat WhatsApp. Admin kami bantu menghitung penawaran yang pas dengan anggaran perusahaan Anda.",
    whatsappMessage: WHATSAPP_MESSAGE,
  },
  toc: [
    { id: "huruf-timbul-led", title: "Huruf timbul LED untuk identitas perusahaan" },
    { id: "pembuatan-sampai-pemasangan", title: "Dari pembuatan sampai pemasangan" },
    { id: "harga-terjangkau", title: "Harga terjangkau, sesuai kebutuhan" },
    { id: "contoh-hasil-kerja", title: "Contoh hasil kerja kami" },
    { id: "lokasi-mia-printing", title: "Lokasi Mia Printing di Pasar Kemis, Tangerang" },
    { id: "tanya-jawab", title: "Tanya jawab" },
  ],
  Body,
}

function Body() {
  return (
    <>
      <KeyFacts
        title="Sekilas layanan"
        items={[
          {
            label: "Layanan",
            value: "Pembuatan dan pemasangan huruf timbul LED",
          },
          {
            label: "Cocok untuk",
            value: "Logo dan nama perusahaan di kantor, lobi, dan fasad",
          },
          {
            label: "Pemasangan",
            value: "Langsung di lokasi Anda oleh tim kami",
          },
          {
            label: "Harga",
            value: "Terjangkau, disesuaikan dengan ukuran dan kebutuhan",
          },
          {
            label: "Lokasi kami",
            value: (
              <a href="#lokasi-mia-printing">Pasar Kemis, Kabupaten Tangerang</a>
            ),
          },
          {
            label: "Tanya harga",
            value: CONTACT.whatsapp
              ? `WhatsApp ${CONTACT.whatsapp.display}`
              : "Lewat WhatsApp",
          },
        ]}
      />

      <H2 id="huruf-timbul-led">Huruf timbul LED untuk identitas perusahaan</H2>
      <P>
        Huruf timbul adalah huruf atau logo tiga dimensi yang dipasang di
        dinding maupun fasad gedung. Versi <strong>huruf timbul LED</strong>{" "}
        dilengkapi lampu di dalam setiap hurufnya, sehingga logo dan nama
        perusahaan bisa menyala dan tetap terlihat jelas, di dalam ruangan
        maupun saat hari mulai gelap.
      </P>
      <P>
        Bagi perusahaan, huruf timbul LED lebih dari sekadar papan nama. Inilah
        hal pertama yang dilihat tamu, calon klien, dan karyawan saat masuk ke
        kantor Anda.
      </P>
      <FeatureList
        items={[
          {
            title: "Terlihat profesional",
            text: "Logo tiga dimensi memberi kesan perusahaan yang mapan dan terawat sejak pandangan pertama.",
          },
          {
            title: "Menjadi titik fokus",
            text: "Cahaya LED membuat logo menonjol di ruangan dan lebih mudah diingat oleh tamu.",
          },
          {
            title: "Latar foto yang menarik",
            text: "Dinding berlogo menyala cocok untuk foto bersama, acara kantor, dan konten media sosial perusahaan.",
          },
          {
            title: "Mengikuti bentuk logo asli",
            text: "Huruf dibuat mengikuti desain logo Anda, termasuk lengkungan dan detailnya, bukan hanya huruf standar.",
          },
        ]}
      />

      <H2 id="pembuatan-sampai-pemasangan">
        Dari pembuatan sampai pemasangan, semua ditangani tim kami
      </H2>
      <P>
        Anda tidak perlu mencari vendor terpisah untuk membuat dan memasang
        huruf timbul. Mia Printing menangani seluruh prosesnya, dari file logo
        sampai logo perusahaan Anda menyala di dinding.
      </P>
      <Steps>
        <Step number={1} title="Konsultasi dan penawaran harga">
          <p>
            Kirim file logo, ukuran dinding, dan alamat pemasangan lewat
            WhatsApp, atau datang langsung ke toko kami di Pasar Kemis. Admin
            kami membantu menentukan ukuran huruf dan pilihan lampu, lalu
            memberikan penawaran harga.
          </p>
        </Step>
        <Step number={2} title="Pembuatan huruf sesuai logo">
          <p>
            Setiap huruf dibuat mengikuti bentuk logo dan nama perusahaan Anda,
            lalu dilengkapi lampu LED di bagian dalamnya.
          </p>
        </Step>
        <Step number={3} title="Pemasangan langsung di lokasi Anda">
          <p>
            Tim kami datang ke kantor Anda. Posisi setiap huruf ditandai lebih
            dulu dengan kertas pola agar barisnya lurus dan jaraknya rata.
            Kabel dari setiap huruf kemudian dirapikan sehingga tidak terlihat
            dari depan.
          </p>
        </Step>
        <Step number={4} title="Uji nyala, siap dipakai" last>
          <p>
            Setelah semua huruf terpasang, seluruh lampu diuji nyala. Logo
            perusahaan Anda siap menyambut tamu.
          </p>
        </Step>
      </Steps>

      <H2 id="harga-terjangkau">Harga terjangkau, sesuai kebutuhan</H2>
      <P>
        Huruf timbul LED sering dianggap mahal. Di Mia Printing, harganya kami
        sesuaikan dengan kebutuhan dan anggaran perusahaan Anda. Karena
        pembuatan dan pemasangan dikerjakan oleh satu tim, Anda juga tidak
        perlu membayar vendor pemasangan terpisah.
      </P>
      <P>Harga akhir terutama ditentukan oleh:</P>
      <Checklist
        items={[
          <>
            <strong>Ukuran dan jumlah huruf</strong>: logo saja, atau logo
            beserta nama lengkap perusahaan.
          </>,
          <>
            <strong>Bahan huruf</strong>, disesuaikan dengan lokasi
            pemasangan.
          </>,
          <>
            <strong>Jenis dan warna lampu LED.</strong>
          </>,
          <>
            <strong>Lokasi pemasangan</strong>: di dalam ruangan, di fasad
            gedung, atau di posisi yang tinggi.
          </>,
        ]}
      />
      <P>
        Sampaikan anggaran Anda sejak awal. Admin kami akan membantu
        menyesuaikan ukuran dan pilihan bahan agar hasilnya tetap maksimal
        dengan biaya yang terjangkau. Supaya penawaran bisa dihitung lebih
        cepat, siapkan juga:
      </P>
      <Checklist
        items={[
          <>
            <strong>File logo</strong>, sebaiknya format vektor (AI, CDR, atau
            PDF). Bila hanya ada JPG atau PNG, kirim yang resolusinya paling
            tinggi.
          </>,
          <>
            <strong>Ukuran dan foto dinding</strong> tempat huruf akan
            dipasang.
          </>,
          <>
            <strong>Letak sumber listrik terdekat</strong>, karena huruf
            timbul LED membutuhkan aliran listrik.
          </>,
          <>
            <strong>Alamat pemasangan</strong> dan perkiraan tanggal yang Anda
            butuhkan.
          </>,
        ]}
      />

      <H2 id="contoh-hasil-kerja">
        Contoh hasil kerja: kantor PT Global Inti Solusindo
      </H2>
      <P>
        Salah satu proyek huruf timbul LED kami adalah logo <strong>GIS</strong>{" "}
        dan nama <strong>PT. Global Inti Solusindo</strong> di dinding kantor
        mereka. Logonya penuh lengkungan dengan huruf yang saling bersilangan,
        dan tetap dibuat mengikuti desain aslinya.
      </P>
      <FigureGrid
        items={[
          {
            image: polaPosisi,
            alt: "Pemasang Mia Printing menempelkan huruf timbul mengikuti kertas pola biru di dinding kantor",
            caption: "Posisi setiap huruf ditandai dengan kertas pola biru.",
          },
          {
            image: pemasangan,
            alt: "Dua pemasang Mia Printing merapikan kabel huruf timbul PT. Global Inti Solusindo di dinding kantor",
            caption: "Semua huruf terpasang, lalu kabelnya dirapikan satu per satu.",
          },
        ]}
      />
      <P>
        Hasil akhirnya seperti di foto paling atas: logo dan nama perusahaan
        menyala hijau terang, tanpa kabel yang terlihat dari depan.
      </P>

      <H2 id="lokasi-mia-printing">
        Lokasi Mia Printing di Pasar Kemis, Tangerang
      </H2>
      <P>
        Mia Printing berlokasi di{" "}
        <strong>Pasar Kemis, Kabupaten Tangerang, Banten</strong>. Datang
        langsung ke toko kami untuk berkonsultasi dan melihat contoh bahan,
        atau cukup hubungi kami lewat WhatsApp. Untuk perusahaan di Tangerang
        dan sekitarnya, tim kami siap datang dan memasang huruf timbul langsung
        di lokasi Anda.
      </P>
      <ShopLocation
        whatsappMessage={WHATSAPP_MESSAGE}
        remoteText="Kirim file logo dan ukuran dinding lewat WhatsApp. Tim kami yang datang ke lokasi Anda untuk memasang."
      />

      <H2 id="tanya-jawab">Tanya jawab seputar huruf timbul LED</H2>
      <Faq
        items={[
          {
            question: "Berapa harga huruf timbul LED di Mia Printing?",
            answer:
              "Harganya bergantung pada ukuran dan jumlah huruf, bahan, jenis lampu, serta lokasi pemasangan. Kami mengusahakan harga yang terjangkau dan menyesuaikannya dengan anggaran Anda. Kirim file logo dan ukuran dinding lewat WhatsApp untuk mendapatkan penawaran.",
          },
          {
            question: "Apakah bisa sekaligus dipasang?",
            answer:
              "Bisa. Pembuatan dan pemasangan ditangani tim kami sendiri. Sebutkan alamat pemasangan saat meminta penawaran agar biayanya dihitung sekaligus.",
          },
          {
            question: "Di mana lokasi Mia Printing?",
            answer: CONTACT.address
              ? `Toko kami berada di ${formatAddress(CONTACT.address)}. Petunjuk arahnya ada di peta pada bagian Lokasi di atas.`
              : "Toko kami berada di Pasar Kemis, Kabupaten Tangerang.",
          },
          {
            question: "Apakah melayani pemasangan di luar Tangerang?",
            answer:
              "Tanyakan ke admin kami dengan menyebutkan alamat pemasangan. Admin akan memastikan jadwal dan biayanya.",
          },
          {
            question: "Berapa lama pengerjaannya?",
            answer:
              "Tergantung ukuran, jumlah huruf, dan antrean produksi. Sebutkan tanggal yang Anda butuhkan saat bertanya, admin akan memastikan jadwalnya.",
          },
          {
            question: "Logo saya bentuknya rumit. Bisa dibuat huruf timbul?",
            answer:
              "Bisa. Seperti logo GIS di contoh proyek kami, huruf timbul dibuat mengikuti desain aslinya, termasuk lengkungan dan detailnya. Kirim file logo Anda agar kami bisa memeriksanya.",
          },
          {
            question: "Apakah huruf timbul bisa dipasang di luar ruangan?",
            answer:
              "Bisa. Huruf timbul juga lazim dipasang di fasad gedung dan depan toko. Untuk luar ruangan, bahan dan lampunya perlu dipilih yang tahan cuaca, jadi sebutkan lokasi pemasangannya saat bertanya.",
          },
        ]}
      />
    </>
  )
}

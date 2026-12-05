/**
 * Artikel layanan: jasa pembuatan & pemasangan huruf timbul LED oleh
 * Mia Printing di Pasar Kemis, Tangerang.
 *
 * Pesan utama: Mia Printing membuat huruf timbul LED sampai memasangnya
 * untuk perusahaan Anda, dengan harga terjangkau, dan tokonya dekat di
 * Pasar Kemis, Tangerang.
 *
 * Pembaca yang dituju:
 *   - Pemilik usaha yang ingin kantornya tampak lebih mapan, sadar
 *     anggaran, dan membandingkan dengan huruf satuan yang dijual online.
 *   - Staf General Affairs / office manager yang ditugasi memasang logo di
 *     kantor: ingin satu vendor yang beres, hasil rapi, dan dokumen resmi
 *     (penawaran & invoice) untuk atasan.
 *
 * Pedoman copy (agar artikel berikutnya senada):
 *   - Jawaban dulu: apa, di mana, siapa yang memasang, dan soal harga
 *     sudah terjawab di paragraf pembuka.
 *   - Spesifik dan berbukti: proses nyata dari foto (kertas pola, kabel
 *     dirapikan, uji nyala), alamat asli, nomor asli. Hindari kata kosong
 *     seperti "terbaik" atau "berkualitas tinggi".
 *   - Judul bagian membawa pesan, jadi pembaca yang hanya memindai judul
 *     tetap menangkap intinya.
 *   - Jawab keberatan pembaca: harga, kerapian, repot koordinasi, jarak,
 *     dan dokumen perusahaan.
 *   - Satu ajakan yang jelas (minta penawaran lewat WhatsApp), diulang.
 *   - Sapaan "Anda", hangat tetapi tetap profesional.
 *
 * Isi hanya memuat hal yang pasti benar. Angka harga, lama pengerjaan,
 * jenis bahan, dan garansi sengaja tidak ditulis karena belum diketahui;
 * bila sudah ada, tambahkan ke `KeyFacts` dan bagian harga, lalu isi
 * `updatedAt`. Alamat, peta, jam buka, email, dan nomor WhatsApp dibaca
 * dari `lib/contact.ts`.
 */
import type { Article } from "@/lib/articles"
import {
  Checklist,
  Comparison,
  Faq,
  FeatureList,
  FigureGrid,
  H2,
  Highlight,
  KeyFacts,
  P,
  ShopLocation,
  Step,
  Steps,
} from "@/components/artikel/article-blocks"
import { CONTACT, emailHref, formatAddress } from "@/lib/contact"

import hasilMenyala from "@/public/artikel/jasa-huruf-timbul-led-tangerang/huruf-timbul-led-menyala.webp"
import pemasangan from "@/public/artikel/jasa-huruf-timbul-led-tangerang/pemasangan-huruf-timbul.webp"
import polaPosisi from "@/public/artikel/jasa-huruf-timbul-led-tangerang/pola-posisi-huruf-timbul.webp"

/** Pesan WhatsApp untuk semua tombol chat di artikel ini. */
const WHATSAPP_MESSAGE =
  "Halo Mia Printing, saya mau minta penawaran huruf timbul LED untuk perusahaan saya.\n\nNama perusahaan:\nUkuran dinding:\nLokasi pemasangan:"

export const article: Article = {
  slug: "jasa-huruf-timbul-led-tangerang",
  title:
    "Jasa Huruf Timbul LED Tangerang: Kami Buat, Kami Pasang, Logo Kantor Anda Menyala",
  seoTitle: "Jasa Huruf Timbul LED Tangerang, Harga Terjangkau",
  description:
    "Logo kantor menyala dengan huruf timbul LED. Mia Printing di Pasar Kemis, Tangerang membuat dan memasangnya untuk perusahaan Anda, harga terjangkau.",
  excerpt:
    "Ingin logo perusahaan terpasang menyala di dinding kantor, tanpa repot mengurus banyak vendor? Mia Printing di Pasar Kemis, Tangerang membuat huruf timbul LED sesuai logo Anda, lalu tim kami memasangnya langsung di lokasi, dengan harga yang menyesuaikan anggaran.",
  category: "Layanan",
  line: "reklame",
  publishedAt: "2026-12-06",
  readingMinutes: 4,
  cover: {
    image: hasilMenyala,
    alt: "Huruf timbul LED hijau menyala berbentuk logo GIS dan tulisan PT. Global Inti Solusindo, hasil kerja Mia Printing",
    caption:
      "Dari dinding polos menjadi logo yang menyala: huruf timbul LED buatan Mia Printing untuk kantor PT Global Inti Solusindo.",
  },
  ogImage: "/artikel/jasa-huruf-timbul-led-tangerang/og.jpg",
  // Senada dengan nyala hijau di foto utama.
  glow: "bg-green-500/20",
  cta: {
    title: "Siap membuat logo kantor Anda menyala?",
    text: "Kirim file logo dan ukuran dinding lewat WhatsApp. Kami balas dengan saran ukuran dan penawaran harga yang sesuai anggaran perusahaan Anda.",
    whatsappMessage: WHATSAPP_MESSAGE,
    button: "Minta penawaran",
    note: "Bertanya dulu tidak mengikat.",
  },
  toc: [
    { id: "kesan-pertama", title: "Kesan pertama dimulai dari dinding kantor" },
    { id: "terima-beres", title: "Cukup kirim logo, sisanya kami urus" },
    { id: "harga", title: "Berapa harga huruf timbul LED?" },
    { id: "bukti-nyata", title: "Bukti nyata: kantor PT Global Inti Solusindo" },
    { id: "lokasi", title: "Dekat dari kantor Anda: Pasar Kemis, Tangerang" },
    { id: "tanya-jawab", title: "Pertanyaan yang sering ditanyakan" },
  ],
  Body,
}

function Body() {
  const { whatsapp, email, address } = CONTACT

  return (
    <>
      <KeyFacts
        title="Ringkasnya"
        items={[
          {
            label: "Yang kami kerjakan",
            value: "Membuat dan memasang huruf timbul LED sesuai logo Anda",
          },
          {
            label: "Pemasangan",
            value: "Langsung di lokasi Anda, oleh tim kami sendiri",
          },
          { label: "Harga", value: "Terjangkau, menyesuaikan anggaran Anda" },
          ...(email
            ? [
                {
                  label: "Untuk perusahaan",
                  value: "Penawaran resmi dan invoice tersedia",
                },
              ]
            : []),
          {
            label: "Lokasi kami",
            value: <a href="#lokasi">Pasar Kemis, Kabupaten Tangerang</a>,
          },
          ...(whatsapp
            ? [{ label: "WhatsApp", value: whatsapp.display }]
            : []),
        ]}
      />

      <H2 id="kesan-pertama">Kesan pertama dimulai dari dinding kantor Anda</H2>
      <P>
        Tamu, calon klien, dan calon karyawan sudah menilai perusahaan Anda
        sejak pertama kali melangkah masuk. Dinding polos terasa biasa saja.
        Logo yang terpasang rapi dan menyala langsung menyampaikan pesan:
        perusahaan ini serius.
      </P>
      <P>
        Itulah fungsi <strong>huruf timbul LED</strong>: huruf dan logo tiga
        dimensi dengan lampu di dalam setiap hurufnya. Hasilnya bukan sekadar
        papan nama, melainkan identitas perusahaan yang terlihat jelas, menyala,
        dan mudah diingat.
      </P>
      <FeatureList
        items={[
          {
            title: "Kantor terlihat lebih mapan",
            text: "Logo tiga dimensi memberi kesan perusahaan yang serius dan terawat, bahkan sebelum percakapan dimulai.",
          },
          {
            title: "Menyala, jadi tidak terlewat",
            text: "Lampu LED di dalam setiap huruf membuat logo menjadi titik paling terang di ruangan.",
          },
          {
            title: "Spot foto perusahaan",
            text: "Latar yang pas untuk foto bersama, kunjungan klien, acara kantor, dan konten media sosial.",
          },
          {
            title: "Persis seperti logo Anda",
            text: "Lengkungan, huruf yang bersilangan, sampai warna nyalanya dibuat mengikuti desain asli, bukan huruf standar.",
          },
        ]}
      />

      <H2 id="terima-beres">Cukup kirim logo, sisanya kami yang urus</H2>
      <P>
        Memasang huruf timbul sering terbayang repot: mencari pembuat huruf,
        mencari pemasang, lalu memastikan hasilnya rapi. Di Mia Printing,
        semua itu dikerjakan oleh satu tim.
      </P>
      <Steps>
        <Step number={1} title="Kirim logo dan ukuran dinding">
          <p>
            Lewat WhatsApp, atau datang langsung ke toko kami di Pasar Kemis.
            Admin kami membantu menentukan ukuran huruf dan pilihan lampu, lalu
            mengirimkan penawaran harga.
          </p>
        </Step>
        <Step number={2} title="Huruf dibuat sesuai logo">
          <p>
            Setiap huruf dibentuk mengikuti logo dan nama perusahaan Anda, lalu
            diberi lampu LED di bagian dalamnya.
          </p>
        </Step>
        <Step number={3} title="Dipasang rapi di lokasi Anda">
          <p>
            Tim kami datang ke kantor Anda. Posisi setiap huruf ditandai dulu
            dengan kertas pola, agar barisnya lurus dan jaraknya rata. Kabelnya
            dirapikan sampai tidak terlihat dari depan.
          </p>
        </Step>
        <Step number={4} title="Diuji nyala, siap menyambut tamu" last>
          <p>
            Sebelum pekerjaan selesai, semua huruf dinyalakan untuk memastikan
            lampunya menyala. Logo perusahaan Anda pun siap menyambut tamu.
          </p>
        </Step>
      </Steps>
      <Highlight>
        Satu tim, satu penawaran: dari file logo sampai logo Anda menyala di
        dinding.
      </Highlight>

      <H2 id="harga">Berapa harga huruf timbul LED?</H2>
      <P>
        Jawaban jujurnya: tergantung logo dan kebutuhan Anda. Ada empat hal
        yang paling menentukan harga:
      </P>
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
      <P>Ingin biayanya tetap ramah anggaran? Tiga hal ini membantu:</P>
      <Checklist
        items={[
          <>
            <strong>Pilih ukuran yang proporsional.</strong> Huruf yang terlalu
            besar untuk dindingnya tidak selalu terlihat lebih bagus, tetapi
            biayanya jelas lebih besar. Kirim foto dinding, kami bantu hitung
            ukuran yang pas.
          </>,
          <>
            <strong>Mulai dari yang paling penting.</strong> Logo saja sudah
            kuat sebagai identitas. Nama lengkap perusahaan bisa ditambahkan
            bila anggaran memungkinkan.
          </>,
          <>
            <strong>Sebutkan anggaran sejak awal.</strong> Admin kami bisa
            langsung menyarankan ukuran dan pilihan bahan yang paling sesuai.
          </>,
        ]}
      />
      <P>
        Huruf timbul satuan memang banyak dijual secara online. Bedanya ada
        pada urusan setelah hurufnya sampai:
      </P>
      <Comparison
        before={{
          title: "Beli huruf saja",
          items: [
            "Cari dan bayar pemasang sendiri",
            "Pastikan sendiri posisi dan kerapian kabel",
            "Huruf dan pemasangan dari pihak berbeda",
          ],
        }}
        after={{
          title: "Bersama Mia Printing",
          items: [
            "Dipasang oleh tim kami di lokasi Anda",
            "Posisi ditandai dengan pola, kabel dirapikan",
            "Pembuatan dan pemasangan dalam satu penawaran",
          ],
        }}
      />
      {email && (
        <P>
          Untuk keperluan administrasi perusahaan, penawaran resmi dan invoice
          bisa dikirim lewat email <a href={emailHref(email)}>{email}</a>.
        </P>
      )}

      <H2 id="bukti-nyata">Bukti nyata: kantor PT Global Inti Solusindo</H2>
      <P>
        Tantangannya: logo <strong>GIS</strong> yang penuh lengkungan dengan
        huruf yang saling bersilangan, ditambah satu baris panjang nama
        perusahaan, <strong>PT. Global Inti Solusindo</strong>, di dinding
        putih kantor mereka. Kami membuat setiap hurufnya mengikuti desain
        asli, lalu memasangnya langsung di lokasi.
      </P>
      <FigureGrid
        items={[
          {
            image: polaPosisi,
            alt: "Pemasang Mia Printing menempelkan huruf timbul mengikuti kertas pola biru di dinding kantor",
            caption:
              "Langkah pertama: posisi setiap huruf ditandai dengan kertas pola biru.",
          },
          {
            image: pemasangan,
            alt: "Dua pemasang Mia Printing merapikan kabel huruf timbul PT. Global Inti Solusindo di dinding kantor",
            caption:
              "Semua huruf terpasang, lalu kabelnya dirapikan satu per satu.",
          },
        ]}
      />
      <P>
        Hasilnya ada di foto paling atas: logo dan nama perusahaan menyala
        hijau terang, lurus, rata, dan tanpa kabel yang terlihat dari depan.
      </P>

      <H2 id="lokasi">
        Dekat dari kantor Anda: Mia Printing di Pasar Kemis, Tangerang
      </H2>
      <P>
        Mia Printing berlokasi di{" "}
        <strong>Pasar Kemis, Kabupaten Tangerang, Banten</strong>. Bagi
        perusahaan di Tangerang dan sekitarnya, artinya:
      </P>
      <Checklist
        items={[
          <>
            <strong>Bisa mampir langsung</strong> untuk konsultasi dan melihat
            contoh bahan.
          </>,
          <>
            <strong>Tim kami datang ke lokasi Anda</strong> untuk memasang
            huruf timbulnya.
          </>,
          <>
            <strong>Tidak sempat datang?</strong> Semuanya bisa diurus lewat
            WhatsApp, dari kirim logo sampai mengatur jadwal pemasangan.
          </>,
        ]}
      />
      <ShopLocation
        whatsappMessage={WHATSAPP_MESSAGE}
        remoteText="Kirim file logo dan ukuran dinding lewat WhatsApp. Tim kami yang datang ke lokasi Anda untuk memasang."
      />

      <H2 id="tanya-jawab">Pertanyaan yang sering ditanyakan</H2>
      <Faq
        items={[
          {
            question: "Berapa harga huruf timbul LED di Mia Printing?",
            answer:
              "Tergantung ukuran dan jumlah huruf, bahan, jenis lampu, serta lokasi pemasangan. Kirim file logo dan ukuran dinding lewat WhatsApp, kami hitungkan penawaran yang sesuai anggaran Anda.",
          },
          {
            question: "Bisa sekalian dipasang?",
            answer:
              "Bisa. Pembuatan dan pemasangan ditangani tim kami sendiri. Sebutkan alamat pemasangan saat meminta penawaran, agar biayanya dihitung sekaligus.",
          },
          {
            question: "Bisa minta penawaran resmi dan invoice?",
            answer: email
              ? `Bisa. Sampaikan kebutuhan Anda lewat WhatsApp, atau kirim permintaan ke email ${email}.`
              : "Bisa. Sampaikan kebutuhan Anda lewat WhatsApp.",
          },
          {
            question: "Di mana lokasi Mia Printing?",
            answer: address
              ? `Toko kami berada di ${formatAddress(address)}. Petunjuk arahnya ada di peta pada bagian Lokasi di atas.`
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
              "Bisa. Seperti logo GIS di proyek kami, huruf timbul dibuat mengikuti desain aslinya, termasuk lengkungan dan detailnya. Kirim file logo Anda agar kami bisa memeriksanya.",
          },
          {
            question: "Bisa dipasang di luar ruangan?",
            answer:
              "Bisa. Huruf timbul juga lazim dipasang di fasad gedung dan depan toko. Untuk luar ruangan, bahan dan lampunya perlu dipilih yang tahan cuaca, jadi sebutkan lokasi pemasangannya saat bertanya.",
          },
        ]}
      />
    </>
  )
}

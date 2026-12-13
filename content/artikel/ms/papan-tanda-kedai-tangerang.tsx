/**
 * Versi bahasa Melayu artikel `jasa-papan-nama-toko-tangerang.tsx`: papan
 * nama toko dari huruf timbul LED, di fasad dan di tiang (pole sign).
 *
 * Isinya terjemahan artikel Indonesianya, dengan fakta yang sama persis.
 * Kalau artikel Indonesianya berubah, ubah juga file ini (lihat bagian
 * "Versi bahasa lain" di `PANDUAN.md`). Foto, penanda, dan alat bantunya
 * sama; hanya teksnya yang diterjemahkan.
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
  "Huruf timbul putih bertulis Bright Eyewear dengan ikon cermin mata pada fasad kedai berwarna perang keemasan, dibuat oleh Mia Printing"

export const article: Article = {
  slug: "papan-tanda-kedai-tangerang",
  locale: "ms",
  title: "Papan Tanda Kedai di Tangerang, daripada Huruf hingga Tiang",
  name: "Papan tanda kedai",
  seoTitle: "Papan Tanda Kedai & Pole Sign di Tangerang",
  description:
    "Huruf timbul LED dan pole sign untuk kedai. Mia Printing membuat huruf, papan dan tiangnya di Pasar Kemis, Tangerang. Biasanya 2 hingga 4 minggu.",
  intro:
    "Untuk Optik Tangsel, kami membuat huruf dan papannya, dan memasang tiangnya sekali. Papan tanda kedai seperti ini biasanya mengambil masa 2 hingga 4 minggu dari harga dipersetujui, jadi jika kedai anda sudah ada tarikh pembukaan, jangan tempah terlalu lewat. Kedai kami di Pasar Kemis, Tangerang.",
  category: "layanan",
  line: "reklame",
  publishedAt: "2026-12-06",
  updatedAt: "2026-12-13",
  readingMinutes: 3,
  // Senada dengan fasad cokelat dan huruf putih Bright Eyewear.
  sign: { wall: "cokelat", light: "putih" },
  answers: [
    {
      question: "Berapa harganya?",
      answer: "Harga mengikut projek",
      detail: "Termasuk pemasangan.",
    },
    {
      question: "Berapa lama?",
      answer: "2 hingga 4 minggu",
      detail: "Biasanya, dari harga dipersetujui hingga dipasang.",
    },
    {
      question: "Dipasang sekali?",
      answer: "Ya, oleh pasukan kami sendiri",
      detail: "Termasuk memasang tiangnya.",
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
        text: "Huruf dipasang pada rangka, bukan pada dinding",
      },
      {
        x: 55.5,
        y: 32,
        labelX: 66,
        labelY: 13,
        text: "Dindingnya beralun",
      },
      {
        x: 69,
        y: 70,
        labelX: 80,
        labelY: 47,
        text: "Ikon cermin mata daripada bahan yang sama dengan huruf",
      },
    ],
  },
  cover: { image: papanFasad, alt: ALT_BRIGHT },
  ogImage: "/artikel/jasa-papan-nama-toko-tangerang/og.jpg",
  service: {
    price: "harga mengikut projek, termasuk pemasangan",
    duration: "2 hingga 4 minggu",
    durationNote: "sehingga dipasang",
    material: "Akrilik, dengan sisi keluli tergalvani",
    extra: { label: "Waranti", value: "3 bulan" },
    examples: "Optik Tangsel dan Bright Eyewear",
  },
  order: {
    opening: "saya ingin bertanya harga papan tanda untuk kedai saya.",
    files: "Foto dan logo",
    fields: [
      {
        id: "name",
        type: "text",
        label: "Nama kedai",
        line: "Nama kedai",
        placeholder: "Optik Tangsel",
      },
      {
        id: "place",
        type: "choice",
        label: "Dipasang di",
        line: "Dipasang di",
        options: ["Fasad", "Tiang", UNKNOWN.ms],
      },
      {
        id: "address",
        type: "text",
        label: "Alamat kedai",
        line: "Alamat kedai",
        placeholder: "Jalan dan kawasan",
      },
      {
        id: "date",
        type: "date",
        label: "Tarikh pembukaan kedai, jika ada",
        line: "Tarikh pembukaan",
      },
    ],
  },
  cta: {
    title: "Hantar foto kedai, kami akan berikan harganya",
    text: "Sertakan logo dan alamat. Kami akan membalas dengan cadangan saiz dan harga, termasuk pemasangan.",
    visit:
      "Anda dialu-alukan datang untuk melihat contoh bahan atau berbincang tentang saiz. Jika anda tidak dapat meninggalkan kedai, hantar sahaja semuanya melalui WhatsApp, dan pasukan kami akan datang memasangnya.",
    note: "Bertanya dahulu pun tidak mengapa.",
  },
  toc: [
    { id: "optik-tangsel", title: "Optik Tangsel, di fasad dan di tiang" },
    { id: "bright-eyewear", title: "Bright Eyewear, di dinding beralun" },
    { id: "harga", title: "Apa yang membuatkan harga berbeza" },
    {
      id: "bila-tidak-perlu-pole-sign",
      title: "Bila anda tidak perlu pole sign",
    },
    { id: "cara-tempah", title: "Cara tempah" },
    { id: "soalan", title: "Soal jawab" },
  ],
  Body,
}

function Body() {
  const { email } = CONTACT

  return (
    <>
      <H2 id="optik-tangsel">Optik Tangsel, di fasad dan di tiang</H2>
      <P>
        Nama Optik Tangsel dipasang di dua tempat. Yang di fasad termasuk garis
        bujur daripada logonya. Yang di tiang hanya namanya, jadi hurufnya boleh
        dibuat sebesar papan.
      </P>
      <PhotoPair
        photos={[
          {
            image: poleSignDekat,
            full: poleSign,
            alt: "Pole sign Optik Tangsel dengan huruf timbul putih pada papan merah, dibuat oleh Mia Printing, diambil pada waktu siang",
            caption:
              "Pole sign pada waktu siang. Huruf, papan dan tiangnya kami buat.",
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
                text: "Perancah untuk fasad",
              },
            ],
          },
          {
            image: fasadMalam,
            full: fasadMalam,
            alt: "Huruf timbul LED Optik Tangsel dan garis bujurnya menyala putih di fasad kedai pada waktu malam",
            caption: "Fasad pada waktu malam.",
            zoomClassName: "top-auto bottom-3",
            points: [
              {
                x: 55,
                y: 28.5,
                labelX: 34,
                labelY: 13,
                text: "Garis bujur juga menyala",
              },
              {
                x: 93,
                y: 62,
                labelX: 58,
                labelY: 80,
                text: "Panel merah, hampir tidak kelihatan",
              },
            ],
          },
        ]}
      />
      <P>
        Bahagian paling sukar ialah memasang di tempat tinggi. Fasadnya
        memerlukan perancah, yang masih kelihatan di sudut kiri foto waktu
        siang.
      </P>
      <P>
        Sekarang lihat foto waktu malam. Panel merah hampir hilang, dan hanya
        bahagian yang menyala boleh dibaca. Kami memasang lampu pada garis bujur
        juga, jadi bentuk logonya kekal.
      </P>
      <MarginNote>
        Jika logo anda ada bahagian penting selain nama, beritahu kami dari awal
        supaya bahagian itu juga boleh dinyalakan.
      </MarginNote>

      <H2 id="bright-eyewear">Bright Eyewear, di dinding beralun</H2>
      <P>
        Jika huruf dipasang terus pada dinding seperti itu, ada yang tersembul
        dan ada yang terkebelakang. Jadi kami memasangnya pada rangka yang
        berdiri di depan dinding.
      </P>
      <Photo
        image={brightRangka}
        alt="Gambar dekat huruf Bright Eyewear, dengan rangka nipis berwarna gelap di belakangnya"
        caption="Foto yang sama seperti di atas, dibesarkan."
        points={[
          {
            x: 29,
            y: 35,
            labelX: 29,
            labelY: 12,
            text: "Rangka di belakang huruf",
          },
          { x: 51.7, y: 94, labelX: 64, labelY: 94, text: "Kaki rangka" },
          { x: 78, y: 23, labelX: 62, labelY: 12, text: "Ikon cermin mata" },
        ]}
      />
      <P>
        Rangkanya nipis dan gelap, jadi ia hanya kelihatan apabila foto
        dibesarkan. Ikon cermin mata dibuat daripada bahan yang sama dengan
        huruf.
      </P>

      <TryName
        title="Cuba nama kedai anda"
        label="Nama kedai"
        example="Kedai Anda"
        wall="cokelat"
        light="putih"
      />

      <H2 id="harga">Apa yang membuatkan harga berbeza</H2>
      <P>
        Kami memberi harga bagi setiap projek secara berasingan, berdasarkan
        bilangan huruf, ketinggiannya dan tahap kesukaran pemasangan.
      </P>
      <CostDrawing
        locale="ms"
        levels={[
          {
            note: "Paling murah",
            title: "Nama pendek di fasad",
            text: "Cukup rendah untuk dicapai dengan tangga.",
          },
          {
            note: "Lebih mahal",
            title: "Di tingkat atas",
            text: "Memerlukan perancah dan lebih lama untuk dipasang.",
          },
          {
            note: "Paling mahal",
            title: "Pole sign",
            text: "Papan dan tiangnya juga perlu dibuat.",
          },
        ]}
      />
      <P>
        Neon box BPJS di Optik JOY Express ialah contoh yang di tengah.
        Letaknya di tingkat atas, di atas kanopi, jadi kami memasangnya dengan
        perancah.
      </P>
      <Photo
        image={neonBoxBpjs}
        alt="Neon box putih bertulis Melayani Peserta BPJS Kesehatan di fasad Optik JOY Express, dibuat oleh Mia Printing, dengan kanopi merah di bawahnya"
        caption="Lebar neon box ini tepat dari pilar ke pilar."
        plainOnPhone
        points={[
          { x: 80, y: 66, labelX: 80, labelY: 90, text: "Neon box" },
          { x: 40, y: 85, labelX: 30, labelY: 92, text: "Kanopi" },
          { x: 4, y: 35, labelX: 11, labelY: 90, text: "Pilar" },
        ]}
      />
      <P>
        Jika bajet anda terhad, pasang nama kedai sahaja. Nombor telefon dan
        senarai perkhidmatan tidak boleh dibaca dari jalan, jadi lebih sesuai
        dijadikan{" "}
        <Link href="/ms/artikel/cutting-sticker-tangerang">pelekat</Link> pada
        cermin depan. Beritahu bajet anda semasa berbual supaya kami boleh terus
        mencadangkan saiz yang sesuai.
      </P>
      {email && (
        <MarginNote>
          Untuk syarikat, kami menghantar sebut harga rasmi dan invois melalui
          e-mel daripada <a href={emailHref(email)}>{email}</a>.
        </MarginNote>
      )}

      <H2 id="bila-tidak-perlu-pole-sign">Bila anda tidak perlu pole sign</H2>
      <PoleSignDrawing
        locale="ms"
        facade="Jika kedai anda di deretan lot kedai dan orang lalu betul-betul di depannya, jangan pasang pole sign dahulu. Papan tanda di fasad sudah cukup, dan wangnya lebih baik digunakan untuk huruf yang lebih besar."
        pole="Pole sign berbaloi apabila bangunan terletak jauh ke dalam dari jalan atau terlindung oleh pokok, sehingga papan tanda di fasad hanya boleh dibaca apabila orang sudah berada di depannya."
      />
      <LetterHeightTool>
        Untuk saiz huruf, ikut jarak bacaan. Setiap 10 meter memerlukan kira-kira
        8 cm ketinggian huruf, jadi untuk dibaca dengan jelas dari 30 meter,
        huruf perlu setinggi kira-kira 25 cm.
      </LetterHeightTool>

      <H2 id="cara-tempah">Cara tempah</H2>
      <P>Hantar perkara ini melalui WhatsApp:</P>
      <Checklist
        items={[
          "Foto bahagian depan kedai. Ambil dari seberang jalan supaya kami nampak apa-apa yang mungkin menghalang.",
          "Logo, sebaik-baiknya fail asal (CDR, AI atau PDF).",
          "Alamat kedai, supaya kami boleh memasukkan kos pemasangan.",
        ]}
      />
      <OrderForm />
      <P>
        Kami akan membalas dengan cadangan saiz dan harga. Selepas anda
        bersetuju, kami membuat hurufnya dan pasukan kami datang memasangnya.
        Kami menguji setiap lampu sebelum pulang.
      </P>
      <P>
        Dari harga dipersetujui hingga dipasang biasanya mengambil masa 2 hingga
        4 minggu. Jika kedai anda sudah ada tarikh pembukaan, lebih selamat
        berbual dengan kami sebulan lebih awal.
      </P>
      <Schedule
        question="Bilakah kedai anda dibuka?"
        done="Kedai dibuka"
        weeks={[2, 4]}
        chatMonthBefore
      />

      <H2 id="soalan">Soal jawab</H2>
      <Faq
        items={[
          {
            question: "Huruf dibuat daripada apa?",
            answer:
              "Bahagian depan akrilik, sisinya kepingan keluli tergalvani, dan lampu LED berada di dalam huruf. Inilah bahan yang kami gunakan untuk Optik Tangsel dan Bright Eyewear. Warantinya 3 bulan.",
          },
          {
            question: "Saya belum ada logo. Boleh bantu?",
            answer:
              "Boleh. Hantar nama kedai dan contoh tulisan yang anda suka, dan admin kami akan membantu menyediakannya.",
          },
          {
            question: "Adakah papan tanda kedai dikenakan cukai iklan?",
            answer:
              "Bergantung pada peraturan tempatan di Indonesia. Nama perniagaan yang dipasang pada bangunan atau diletakkan di premis sendiri boleh dikecualikan daripada cukai iklan jika saiznya mematuhi peraturan tempatan. Sebelum menempah, terutamanya pole sign, semak dengan agensi hasil daerah (Bapenda).",
          },
          {
            question: "Boleh pasang di luar Tangerang?",
            answer:
              "Hantar alamatnya dahulu, dan admin kami akan menyemak jadual dan kosnya.",
          },
          {
            question: "Boleh buat untuk dalam pejabat?",
            answer: (
              <>
                Boleh. Satu contoh ialah logo PT Global Inti Solusindo.
                Ceritanya ada dalam artikel kami tentang{" "}
                <Link href="/ms/artikel/huruf-timbul-led-tangerang">
                  huruf timbul LED untuk pejabat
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

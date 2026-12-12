/**
 * Versi bahasa Melayu artikel `jasa-huruf-timbul-led-tangerang.tsx`: huruf
 * timbul LED untuk logo kantor, dari proyek PT Global Inti Solusindo.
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
  "Huruf timbul LED hijau menyala membentuk logo GIS dan nama PT. Global Inti Solusindo, dibuat oleh Mia Printing"

export const article: Article = {
  slug: "huruf-timbul-led-tangerang",
  locale: "ms",
  title: "Huruf Timbul LED di Tangerang: 21 Huruf Dipasang dalam Setengah Hari",
  name: "Huruf timbul LED untuk pejabat",
  seoTitle: "Huruf Timbul LED untuk Pejabat di Tangerang",
  description:
    "Huruf timbul LED untuk logo pejabat, dibuat dan dipasang oleh Mia Printing di Pasar Kemis, Tangerang. Biasanya 1 hingga 2 minggu, dan boleh dipasang pada waktu malam.",
  intro:
    "Nama PT Global Inti Solusindo ada 21 huruf, dan setiap huruf ada kabelnya sendiri. Anda tidak nampak kabelnya dalam foto ini kerana kami memasukkan semuanya ke dalam dinding. Pemasangan mengambil masa setengah hari, dan dari harga dipersetujui hingga dipasang biasanya mengambil masa 1 hingga 2 minggu. Kedai kami di Pasar Kemis, Tangerang.",
  category: "layanan",
  line: "reklame",
  publishedAt: "2026-12-06",
  updatedAt: "2026-12-07",
  readingMinutes: 3,
  // Senada dengan dinding kantor dan nyala hijau di foto utama.
  sign: { wall: "putih", light: "hijau" },
  answers: [
    {
      question: "Berapa harganya?",
      answer: "Harga mengikut projek",
      detail: "Termasuk pemasangan.",
    },
    {
      question: "Berapa lama?",
      answer: "1 hingga 2 minggu",
      detail: "Biasanya, dari harga dipersetujui hingga dipasang.",
    },
    {
      question: "Pejabat sedang digunakan?",
      answer: "Boleh pada waktu malam atau hujung minggu",
      detail: "Dipasang oleh pasukan kami sendiri.",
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
        text: "Logo dan huruf daripada akrilik",
      },
      {
        x: 83,
        y: 67.5,
        labelX: 85,
        labelY: 45,
        // Cukup sempit supaya tidak menutupi logonya.
        labelWidth: 10,
        text: "Setiap huruf ada lampunya sendiri",
      },
      { x: 42, y: 94, labelX: 57.5, labelY: 94, text: "Laluan kabel" },
    ],
  },
  cover: { image: hasil, alt: ALT_HASIL },
  ogImage: "/artikel/jasa-huruf-timbul-led-tangerang/og.jpg",
  service: {
    price: "harga mengikut projek, termasuk pemasangan",
    duration: "1 hingga 2 minggu",
    durationNote: "sehingga dipasang",
    material: "Akrilik, lampu LED di dalam huruf",
    extra: { label: "Waranti", value: "3 bulan" },
    examples: "PT Global Inti Solusindo",
  },
  order: {
    opening: "saya ingin bertanya harga huruf timbul LED untuk pejabat kami.",
    files: "Foto dan logo",
    fields: [
      {
        id: "name",
        type: "text",
        label: "Nama syarikat",
        line: "Nama syarikat",
        placeholder: "PT Global Inti Solusindo",
      },
      {
        id: "wall",
        type: "choice",
        label: "Dinding",
        line: "Dinding",
        options: ["Bata", "Dinding sesekat", UNKNOWN.ms],
      },
      {
        id: "size",
        type: "text",
        label: "Saiz dinding",
        line: "Saiz dinding",
        placeholder: "Anggaran lebar dan tinggi",
      },
      {
        id: "address",
        type: "text",
        label: "Alamat pejabat",
        line: "Alamat pejabat",
        placeholder: "Nama bangunan dan jalan",
      },
      {
        id: "date",
        type: "date",
        label: "Mesti dipasang sebelum, jika ada tarikh",
        line: "Mesti dipasang sebelum",
      },
    ],
  },
  cta: {
    title: "Hantar foto dinding, kami akan berikan harganya",
    text: "Sertakan logo dan alamat pejabat. Kami akan membalas dengan cadangan saiz dan harga, termasuk pemasangan.",
    visit:
      "Anda dialu-alukan datang untuk melihat contoh bahan atau berbincang tentang saiz. Jika tiada masa, hantar sahaja foto dinding dan logo melalui WhatsApp.",
    note: "Bertanya dahulu pun tidak mengapa.",
  },
  toc: [
    { id: "projek", title: "Cara kami memasang 21 huruf itu" },
    { id: "harga", title: "Apa yang membuatkan harga berbeza" },
    { id: "logo-atau-nama", title: "Logo sahaja, atau dengan nama penuh?" },
    { id: "cara-tempah", title: "Cara tempah" },
    { id: "soalan", title: "Soal jawab" },
  ],
  Body,
}

function Body() {
  const { email } = CONTACT

  return (
    <>
      <H2 id="projek">Cara kami memasang 21 huruf itu</H2>
      <P>
        Huruf dipasang dalam dua peringkat. Mula-mula bahagian belakang yang
        memegang lampu diskru ke dinding satu demi satu, mengikut templat
        kertas. Muka huruf dipasang selepas semua kabel siap.
      </P>
      <PhotoPair
        photos={[
          {
            image: polaDekat,
            full: pola,
            alt: "Pemasang Mia Printing memasang huruf timbul mengikut templat kertas biru pada dinding pejabat",
            caption:
              "Huruf L sedang diselaraskan dengan templat kertas. Logo GIS di atasnya sudah dipasang.",
            points: [
              {
                x: 41,
                y: 12,
                labelX: 21,
                labelY: 10,
                text: "Logo, belum ada muka",
              },
              { x: 46, y: 68, labelX: 35, labelY: 92, text: "Huruf L" },
              { x: 80, y: 62, labelX: 84, labelY: 86, text: "Templat kertas" },
            ],
          },
          {
            image: pemasanganDekat,
            full: pemasangan,
            alt: "Dua pemasang Mia Printing mengemaskan kabel huruf timbul PT. Global Inti Solusindo pada dinding pejabat",
            caption:
              "Hampir semua huruf sudah dipasang, dan kabelnya masih tergantung.",
            points: [
              {
                x: 55,
                y: 19,
                labelX: 76,
                labelY: 26,
                text: "Bahagian belakang, memegang lampu",
              },
              {
                x: 32,
                y: 72,
                labelX: 22,
                labelY: 90,
                text: "Kabel setiap huruf",
              },
            ],
          },
        ]}
      />
      <P>
        Bahagian paling sukar ialah kabelnya, kerana setiap huruf ada kabelnya
        sendiri.
      </P>
      <P>
        Dinding di bawah tulisan dipotong di tiga tempat, kabel dimasukkan ke
        dalam, dan potongannya ditutup semula.
      </P>
      <Photo
        strip
        image={jalurKabel}
        alt="Tiga kotak nipis pada dinding, di bawah tulisan PT. Global Inti Solusindo yang menyala hijau"
        caption="Tiga kotak nipis di bawah tulisan ialah tempat dinding dipotong."
        // Di HP fotonya dipotong supaya kotaknya cukup besar untuk dilihat.
        plainOnPhone
        imageClassName="max-md:aspect-[3.5] max-md:object-cover max-md:object-[18%_50%]"
        points={[
          { x: 8.5, y: 79, labelX: 24, labelY: 82, text: "Laluan kabel 1" },
          { x: 41, y: 77, labelX: 58, labelY: 82, text: "Laluan kabel 2" },
          { x: 72, y: 75, labelX: 89, labelY: 82, text: "Laluan kabel 3" },
        ]}
      />
      <P>
        Jadi jika pejabat anda sedang diubah suai, hubungi kami sebelum dinding
        dicat. Laluan kabel boleh dibuat pada masa yang sama, dan catnya tidak
        perlu dibuat semula. Untuk pejabat yang sudah digunakan, pasukan kami
        boleh memasang pada waktu malam atau hujung minggu.
      </P>

      <H2 id="harga">Apa yang membuatkan harga berbeza</H2>
      <P>
        Kami memberi harga bagi setiap projek secara berasingan, dan pemasangan
        sudah termasuk. Faktor terbesar ialah bilangan huruf, kerana setiap
        huruf dibuat, dinyalakan dan didawaikan secara berasingan.
      </P>
      <LetterCount
        example="PT Maju Bersama"
        reference="PT Global Inti Solusindo"
      />
      <P>
        Pilihan paling murah ialah logo sahaja. Apabila nama penuh ditambah,
        harganya naik mengikut bilangan huruf. Nama PT Global Inti Solusindo
        sahaja sudah 21 huruf, tidak termasuk logo.
      </P>
      {email && (
        <MarginNote>
          Kami menghantar sebut harga rasmi dan invois melalui e-mel daripada{" "}
          <a href={emailHref(email)}>{email}</a>.
        </MarginNote>
      )}

      <H2 id="logo-atau-nama">Logo sahaja, atau dengan nama penuh?</H2>
      <P>
        Lihat lebar dinding dahulu. Nama yang panjang pada dinding yang sempit
        bermakna huruf kecil, dan logonya juga perlu dikecilkan supaya seimbang.
        Pada dinding seperti itu, lebih baik pasang logo sahaja, dibuat besar.
      </P>
      <WallFitTool example="PT Global Inti Solusindo" />
      <P>
        Jika anda mahu menambah nama kemudian, beritahu kami dari awal. Kami
        boleh meninggalkan ruang untuknya, jadi logo tidak perlu dialihkan.
      </P>

      <TryName
        title="Cuba nama syarikat anda"
        label="Nama syarikat"
        example="Nama Anda"
        wall="putih"
        light="hijau"
      />

      <H2 id="cara-tempah">Cara tempah</H2>
      <P>Hantar perkara ini melalui WhatsApp:</P>
      <Checklist
        items={[
          "Foto dinding dari depan, dengan anggaran lebar dan tingginya. Beritahu juga sama ada dinding bata atau dinding sesekat, kerana laluan kabelnya berbeza.",
          "Logo, sebaik-baiknya fail asal (CDR, AI atau PDF).",
          "Alamat pejabat, dan bila ruang itu boleh digunakan untuk pemasangan.",
        ]}
      />
      <OrderForm />
      <P>
        Kami akan membalas dengan cadangan saiz dan harga. Selepas anda
        bersetuju, kami membuat hurufnya dan pasukan kami datang memasangnya.
        Keseluruhan kerja biasanya mengambil masa 1 hingga 2 minggu.
      </P>
      <Schedule
        question="Bilakah ia perlu dipasang?"
        done="Dipasang"
        weeks={[1, 2]}
      />

      <H2 id="soalan">Soal jawab</H2>
      <Faq
        items={[
          {
            question: "Adakah dinding perlu ditebuk?",
            answer:
              "Ya, setiap huruf diskru ke dinding. Jika anda menyewa pejabat, tanya pengurusan bangunan dahulu sama ada dinding boleh ditebuk dan dipotong untuk laluan kabel.",
          },
          {
            question: "Logo kami rumit. Boleh dibuat?",
            answer:
              "Logo GIS dalam foto juga melengkung, dan hurufnya bersilang antara satu sama lain. Hantar fail logo dahulu, dan kami akan menyemaknya.",
          },
          {
            question: "Belum ada fail logo?",
            answer:
              "Hantar foto logo yang paling jelas yang anda ada, dan admin kami akan membantu menyediakannya.",
          },
          {
            question: "Boleh digunakan di luar bangunan?",
            answer: (
              <>
                Boleh, tetapi bahannya berbeza. Untuk luar bangunan, sisinya
                kepingan keluli tergalvani. Anda boleh melihat contohnya dalam
                artikel kami tentang{" "}
                <Link href="/ms/artikel/papan-tanda-kedai-tangerang">
                  papan tanda kedai
                </Link>
                .
              </>
            ),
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

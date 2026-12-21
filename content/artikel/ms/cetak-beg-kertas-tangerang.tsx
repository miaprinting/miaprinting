/**
 * Versi bahasa Melayu artikel `cetak-paper-bag-tangerang.tsx`: paper bag
 * berlogo untuk klinik, apotek, dan acara kantor.
 *
 * Isinya terjemahan artikel Indonesianya, dengan fakta yang sama persis.
 * Kalau artikel Indonesianya berubah, ubah juga file ini (lihat bagian
 * "Versi bahasa lain" di `PANDUAN.md`). Gambar, penanda, dan alat bantunya
 * sama; hanya teksnya yang diterjemahkan. Gambarnya ilustrasi buatan AI.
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
  "Ilustrasi yang dibuat dengan AI: beg kertas putih bertulis Klinik Medika Utama, dengan tali kord biru kehijauan dan cincin logam, di atas kaunter penyambut tetamu klinik"

export const article: Article = {
  slug: "cetak-beg-kertas-tangerang",
  locale: "ms",
  title: "Cetak Beg Kertas di Tangerang, untuk Klinik dan Acara Pejabat",
  name: "Beg kertas",
  seoTitle: "Cetak Beg Kertas di Tangerang untuk Klinik",
  description:
    "Beg kertas berlogo untuk klinik, farmasi dan acara pejabat. Sebarang saiz, tempahan kecil boleh, biasanya siap dalam 3 hingga 5 hari bekerja. Tangerang.",
  intro:
    "Beg kertas seperti dalam gambar ini kami buat dari cetakan hingga siap, dan setiap beg dilipat serta digam dengan tangan. Gambar ini sendiri dibuat dengan AI sebagai contoh, bukan foto tempahan pelanggan. Klinik, farmasi dan pejabat pernah menempah daripada kami. Biasanya beg siap dalam 3 hingga 5 hari bekerja.",
  category: "layanan",
  line: "offset",
  publishedAt: "2026-12-21",
  readingMinutes: 3,
  // Dinding gelap seperti tulisan biru tua di tas, huruf putih seperti
  // kertasnya.
  sign: { wall: "gelap", light: "putih" },
  answers: [
    {
      question: "Berapa harga seunit?",
      answer: "Dikira setiap tempahan",
      detail: "Kuantiti, saiz, kertas dan talinya yang menentukan.",
    },
    {
      question: "Tempahan minimum berapa?",
      answer: "Tempahan kecil pun boleh",
      detail: "Cuma harga seunit lebih mahal.",
    },
    {
      question: "Berapa lama?",
      answer: "3 hingga 5 hari bekerja",
      detail: "Biasanya, dari reka bentuk dan harga dipersetujui.",
    },
  ],
  hero: {
    image: tasDekat,
    full: tas,
    alt: ALT_TAS,
    subject: "Ilustrasi AI, bukan tempahan pelanggan",
    ai: true,
    points: [
      { x: 45.1, y: 19.8, labelX: 31, labelY: 20, text: "Tali kord" },
      { x: 43, y: 31.4, labelX: 24, labelY: 35, text: "Cincin logam" },
      {
        x: 64,
        y: 58.5,
        labelX: 81,
        labelY: 47,
        labelWidth: 12,
        text: "Lipatan sisi, digam dengan tangan",
      },
      {
        x: 47.8,
        y: 88,
        labelX: 24,
        labelY: 88,
        text: "Butiran hubungan sengaja dikaburkan",
      },
    ],
  },
  cover: { image: tasSampul, alt: ALT_TAS, ai: true },
  ogImage: "/artikel/cetak-paper-bag-tangerang/og.jpg",
  service: {
    price: "dikira setiap tempahan, mengikut kuantiti, saiz, kertas dan tali",
    duration: "3 hingga 5 hari bekerja",
    durationNote: "dari reka bentuk dan harga dipersetujui",
    material: "Art card, ivory, kraf coklat atau duplex",
    extra: { label: "Saiz", value: "Ikut tempahan" },
    examples: "ilustrasi AI beg kertas klinik",
  },
  order: {
    opening: "saya ingin bertanya harga beg kertas.",
    files: "Logo dan reka bentuk",
    fields: [
      {
        id: "use",
        type: "choice",
        label: "Kegunaan",
        line: "Untuk",
        options: ["Klinik atau farmasi", "Acara pejabat", "Kedai", "Lain-lain"],
      },
      {
        id: "qty",
        type: "text",
        label: "Kuantiti",
        line: "Kuantiti",
        placeholder: "300 unit",
      },
      {
        id: "size",
        type: "text",
        label: "Saiz (P × L × T), jika sudah tahu",
        line: "Saiz",
        placeholder: "25 × 10 × 35 cm",
      },
      {
        id: "paper",
        type: "choice",
        label: "Kertas",
        line: "Kertas",
        options: ["Art card", "Ivory", "Kraf coklat", "Duplex", UNKNOWN.ms],
      },
      {
        id: "handle",
        type: "choice",
        label: "Tali",
        line: "Tali",
        options: [
          "Tali kord dengan cincin logam",
          "Tali kertas berpintal",
          "Tali reben atau kapas",
          "Tanpa tali",
          UNKNOWN.ms,
        ],
      },
      {
        id: "laminate",
        type: "choice",
        label: "Laminasi",
        line: "Laminasi",
        options: ["Matte", "Gloss", UNKNOWN.ms],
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
    title: "Hantar logo dan kuantitinya, kami akan mengira harganya",
    text: "Nyatakan juga saiznya, atau barang yang akan dimasukkan ke dalam beg. Kertas dan talinya boleh diputuskan kemudian.",
    visit:
      "Silakan datang untuk melihat contoh kertasnya. Beg yang sudah siap juga diambil di sini.",
    note: "Bertanya dahulu pun tidak mengapa.",
  },
  toc: [
    { id: "dilipat-tangan", title: "Setiap beg dilipat dan digam dengan tangan" },
    { id: "harga", title: "Kenapa tempahan kecil lebih mahal seunit" },
    { id: "kertas-dan-tali", title: "Memilih kertas dan tali" },
    { id: "bila-kurang-sesuai", title: "Bila beg kertas kurang sesuai" },
    { id: "cara-tempah", title: "Cara tempah" },
    { id: "soalan", title: "Soal jawab" },
  ],
  Body,
}

function Body() {
  const { email } = CONTACT

  return (
    <>
      <H2 id="dilipat-tangan">Setiap beg dilipat dan digam dengan tangan</H2>
      <P>
        Kertasnya dicetak dahulu, kemudian dipotong dengan pisau die-cut yang
        dibuat khas mengikut saiz beg anda. Selepas itu barulah bahagian yang
        paling rumit: setiap beg dilipat dan digam dengan tangan, satu demi
        satu, termasuk lipatan di sisi dan di tapaknya.
      </P>
      <P>
        Oleh sebab dipasang dengan tangan, tempahan ratusan beg mengambil masa
        lebih lama daripada tempahan berpuluh-puluh. Jika beg itu untuk sesuatu
        acara, nyatakan kuantiti dan tarikhnya dari awal supaya jadualnya boleh
        dikira.
      </P>

      <H2 id="harga">Kenapa tempahan kecil lebih mahal seunit</H2>
      <P>
        Tempahan kecil boleh, cuma harga seunit lebih mahal. Ada kos yang sama
        besarnya, sama ada anda menempah 50 atau 1,000 beg: penyediaan mesin
        dan plat cetakan, serta pisau die-cut untuk saiz beg anda. Kertasnya
        juga dibeli dalam helaian bersaiz penuh, jadi lebihan yang tidak
        digunakan tetap dikira. Lebih banyak beg, lebih nipis kos itu
        dibahagikan.
      </P>
      <PaperBagCostDrawing
        locale="ms"
        levels={[
          {
            note: "Paling murah",
            title: "Duplex tanpa tali, tempahan besar",
            text: "Kertasnya paling murah, dan tiada tali yang dipasang.",
          },
          {
            note: "Lebih mahal",
            title: "Putih dengan tali kord, tempahan besar",
            text: "Kertas art card, dan lubang talinya dipasang cincin logam.",
          },
          {
            note: "Paling mahal seunit",
            title: "Beg yang sama, tempahan kecil",
            text: "Kos penyediaan, pisau dan lebihan kertas dibahagikan kepada sedikit beg sahaja.",
          },
        ]}
        caption="Dibandingkan pada saiz beg yang sama. Beg yang lebih besar menggunakan lebih banyak kertas, jadi harganya turut naik."
      />
      <P>
        Jadi jika anda memerlukan beg untuk beberapa acara dalam setahun,
        lebih jimat menempah sekali gus. Jika perlu dua saiz, ingat bahawa
        setiap saiz memerlukan pisau die-cut sendiri.
      </P>
      {email && (
        <MarginNote>
          Untuk syarikat, kami menghantar sebut harga rasmi dan invois melalui
          e-mel daripada <a href={emailHref(email)}>{email}</a>.
        </MarginNote>
      )}

      <H2 id="kertas-dan-tali">Memilih kertas dan tali</H2>
      <P>
        Ada empat pilihan kertas. Art card dan ivory kedua-duanya putih;
        permukaan art card licin, manakala ivory lebih tegar. Pada kraf
        coklat, warna logo kelihatan lebih gelap kerana kertasnya coklat, jadi
        logo berwarna cerah kurang jelas. Duplex putih di luar dan kelabu di
        dalam, dan paling murah antara keempat-empatnya. Lapisannya boleh
        laminasi matte yang tidak berkilat, atau gloss yang berkilat.
      </P>
      <P>
        Talinya juga ada empat pilihan: tali kord dengan cincin logam seperti
        dalam gambar, tali kertas berpintal, tali reben atau kapas, dan tanpa
        tali, iaitu lubang pemegang yang dipotong pada kertas. Yang paling
        murah ialah tanpa tali.
      </P>
      <Photo
        ai
        image={tali}
        alt="Ilustrasi yang dibuat dengan AI: tali kord biru kehijauan melalui cincin logam di bibir beg kertas putih"
        caption="Ilustrasi yang dibuat dengan AI, dibesarkan daripada gambar di atas."
        points={[
          { x: 38.9, y: 35.7, labelX: 18, labelY: 16, text: "Tali kord" },
          { x: 34.1, y: 56.4, labelX: 15, labelY: 66, text: "Cincin logam" },
        ]}
      />
      <P>
        Untuk klinik, ukur dahulu barang paling besar yang akan dimasukkan,
        contohnya fail keputusan makmal atau kotak ubat. Saiz beg boleh
        ditentukan sendiri, jadi beg boleh dibuat padan dengan barang itu.
      </P>

      <H2 id="bila-kurang-sesuai">Bila beg kertas kurang sesuai</H2>
      <P>
        Untuk barang yang berat atau basah, seperti botol, cecair atau barang
        sejuk, kami tidak mencadangkan beg kertas. Kertasnya boleh menjadi
        lembap lalu koyak.{" "}
        <Link href="/ms/produk#cetakan-skrin">Beg tote kain</Link> atau beg
        plastik lebih sesuai untuk barang seperti itu.
      </P>

      <H2 id="cara-tempah">Cara tempah</H2>
      <P>Hantar perkara ini melalui WhatsApp:</P>
      <Checklist
        items={[
          "Logo atau reka bentuk anda, sebaik-baiknya dalam CDR, AI atau PDF.",
          "Jumlah beg yang diperlukan.",
          "Saiz dalam panjang × lebar × tinggi, atau barang yang akan dimasukkan ke dalam beg.",
          "Kertas, tali dan laminasi yang anda mahu, jika sudah ada pilihan.",
          "Tarikh beg itu diperlukan.",
        ]}
      />
      <OrderForm />
      <P>
        Kami akan membalas dengan harganya. Selepas reka bentuk dan harga
        dipersetujui, beg kertas biasanya siap dalam 3 hingga 5 hari bekerja.
        Beg itu diambil di kedai kami.
      </P>

      <H2 id="soalan">Soal jawab</H2>
      <Faq
        items={[
          {
            question: "Adakah gambar dalam artikel ini foto sebenar?",
            answer:
              "Bukan. Gambar ini dibuat dengan Gemini, AI daripada Google, sebagai contoh beg kertas untuk klinik. Klinik Medika Utama hanyalah nama rekaan AI, bukan pelanggan kami, dan butiran hubungan pada beg itu telah kami kaburkan.",
          },
          {
            question: "Belum ada reka bentuk. Boleh bantu?",
            answer:
              "Boleh. Hantar logo dan tulisan yang mahu dicetak, dan admin kami akan membantu menyediakannya.",
          },
          {
            question: "Boleh lihat contoh kertas dahulu?",
            answer:
              "Boleh. Datang sahaja ke kedai kami, dan anda boleh memegang contoh kertasnya sendiri.",
          },
        ]}
      />
    </>
  )
}

/**
 * Artikel layanan: jasa pembuatan & pemasangan papan nama toko dari huruf
 * timbul LED, di fasad maupun di tiang (pylon sign), oleh Mia Printing di
 * Pasar Kemis, Tangerang.
 *
 * Pesan utama: Mia Printing membuat papan nama toko sampai memasangnya,
 * dengan harga terjangkau, sehingga nama toko terbaca di siang hari dan
 * menyala di malam hari. Tokonya dekat di Pasar Kemis, Tangerang.
 *
 * Pembaca yang dituju:
 *   - Pemilik toko (optik, klinik, kafe, dan sejenisnya) yang baru membuka
 *     toko, atau yang papan namanya kurang terlihat. Tokonya sulit
 *     ditinggal, jadi ingin semuanya beres lewat chat.
 *   - Staf yang mengurus papan nama beberapa cabang, dan butuh penawaran
 *     resmi serta invoice.
 *
 * Nada tulisannya mengikuti pedoman copy di komentar
 * `jasa-huruf-timbul-led-tangerang.tsx`. Artikel itu membahas logo di dalam
 * kantor, sedangkan artikel ini papan nama di depan toko, agar keduanya
 * tidak berebut kata kunci yang sama di Google.
 *
 * Isi hanya memuat hal yang pasti benar. Rincian proyek Optik Tangsel dan
 * Bright Eyewear ditulis dari yang terlihat di fotonya; neon box dan layar
 * LED yang ikut terfoto tidak disebut karena belum tentu buatan Mia
 * Printing. Angka harga, lama pengerjaan, ukuran, jenis bahan, dan garansi
 * sengaja tidak ditulis karena belum diketahui; bila sudah ada, tambahkan ke
 * `KeyFacts` dan bagian harga, lalu isi `updatedAt`.
 */
import Link from "next/link"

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
import {
  CONTACT,
  emailHref,
  formatAddress,
  whatsappMessage,
} from "@/lib/contact"

import fasadMalam from "@/public/artikel/jasa-papan-nama-toko-tangerang/huruf-timbul-toko-menyala-malam.webp"
import papanTiang from "@/public/artikel/jasa-papan-nama-toko-tangerang/papan-nama-tiang-pylon-sign.webp"
import papanFasad from "@/public/artikel/jasa-papan-nama-toko-tangerang/papan-nama-toko-huruf-timbul.webp"

/** Pesan WhatsApp untuk semua tombol chat di artikel ini. */
const WHATSAPP_MESSAGE = whatsappMessage(
  "saya mau minta penawaran papan nama untuk toko saya.",
  ["Nama toko:", "Posisi (fasad / tiang):", "Lokasi toko:"]
)

export const article: Article = {
  slug: "jasa-papan-nama-toko-tangerang",
  title:
    "Jasa Papan Nama Toko Tangerang: Terbaca di Siang Hari, Menyala di Malam Hari",
  seoTitle: "Jasa Papan Nama Toko & Pylon Sign Tangerang",
  description:
    "Papan nama toko dari huruf timbul LED, di fasad atau di tiang. Dibuat dan dipasang Mia Printing di Pasar Kemis, Tangerang, dengan harga terjangkau.",
  excerpt:
    "Toko Anda sering terlewat karena namanya kurang terlihat dari jalan, apalagi setelah gelap? Mia Printing di Pasar Kemis, Tangerang membuat papan nama toko dari huruf timbul LED, lalu tim kami memasangnya langsung di fasad atau di tiang, dengan harga yang menyesuaikan anggaran.",
  category: "Layanan",
  line: "reklame",
  publishedAt: "2026-12-06",
  readingMinutes: 5,
  cover: {
    image: papanFasad,
    alt: "Huruf timbul putih Bright Eyewear dengan ikon kacamata di fasad toko berwarna cokelat keemasan, hasil kerja Mia Printing",
    caption:
      "Dindingnya bergelombang, barisan hurufnya tetap lurus: huruf timbul buatan Mia Printing untuk Bright Eyewear.",
  },
  ogImage: "/artikel/jasa-papan-nama-toko-tangerang/og.jpg",
  // Senada dengan fasad cokelat keemasan di foto utama.
  glow: "bg-amber-500/20",
  cta: {
    title: "Siap membuat toko Anda terlihat dari jalan?",
    text: "Kirim foto depan toko dan logo lewat WhatsApp. Kami balas dengan saran posisi, ukuran huruf, dan penawaran harga yang sesuai anggaran Anda.",
    whatsappMessage: WHATSAPP_MESSAGE,
    button: "Minta penawaran",
    note: "Bertanya dulu tidak mengikat.",
  },
  toc: [
    {
      id: "mudah-ditemukan",
      title: "Pelanggan tidak mampir ke toko yang tidak terlihat",
    },
    { id: "fasad-atau-tiang", title: "Di fasad atau di tiang?" },
    { id: "terima-beres", title: "Cukup kirim foto toko, sisanya kami urus" },
    { id: "harga", title: "Berapa harga papan nama toko?" },
    { id: "bukti-nyata", title: "Bukti nyata: Optik Tangsel dan Bright Eyewear" },
    { id: "lokasi", title: "Dekat dari toko Anda: Pasar Kemis, Tangerang" },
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
            value: "Membuat dan memasang papan nama toko dari huruf timbul LED",
          },
          {
            label: "Posisi",
            value: "Di fasad, di tiang (pylon sign), atau keduanya",
          },
          {
            label: "Pemasangan",
            value: "Langsung di toko Anda, oleh tim kami sendiri",
          },
          { label: "Harga", value: "Terjangkau, menyesuaikan anggaran Anda" },
          {
            label: "Lokasi kami",
            value: <a href="#lokasi">Pasar Kemis, Kabupaten Tangerang</a>,
          },
          ...(whatsapp
            ? [{ label: "WhatsApp", value: whatsapp.display }]
            : []),
        ]}
      />

      <H2 id="mudah-ditemukan">
        Pelanggan tidak mampir ke toko yang tidak terlihat
      </H2>
      <P>
        Orang yang lewat hanya punya beberapa detik untuk membaca nama toko
        Anda. Bila tulisannya terlalu kecil, atau tenggelam begitu malam tiba,
        mereka akan terus melaju, walaupun yang mereka cari ada di dalam.
      </P>
      <P>
        Di situlah <strong>huruf timbul LED</strong> bekerja. Bentuknya tiga
        dimensi, jadi nama toko tampak tegas di siang hari. Lampunya ada di
        dalam setiap huruf, jadi saat gelap, nama itu sendiri yang menyala.
      </P>
      <Comparison
        before={{
          title: "Nama toko kurang terlihat",
          items: [
            "Pelanggan baru sadar setelah kelewatan",
            "Alamat dijelaskan lewat patokan: “sebelah minimarket”",
            "Setelah gelap, toko dikira sudah tutup",
          ],
        }}
        after={{
          title: "Dengan huruf timbul LED",
          items: [
            "Nama terbaca sebelum pelanggan sampai di depan toko",
            "Toko Anda sendiri yang menjadi patokan",
            "Nama menyala, toko terlihat masih buka",
          ],
        }}
      />

      <H2 id="fasad-atau-tiang">
        Di fasad atau di tiang? Lihat dari mana pelanggan datang
      </H2>
      <P>
        Papan nama yang bagus pun percuma bila dipasang di tempat yang tidak
        dilihat orang. Jadi sebelum bicara ukuran, tentukan dulu posisinya.
      </P>
      <FeatureList
        items={[
          {
            title: "Di fasad toko",
            text: "Untuk orang yang lewat tepat di depan toko: pejalan kaki, pengendara yang melambat, dan pengunjung toko sebelah. Pas untuk ruko dan toko yang berderet rapat.",
          },
          {
            title: "Di tiang (pylon sign)",
            text: "Untuk orang yang masih jauh di jalan. Pas bila bangunan Anda mundur dari jalan, atau tertutup pohon dan bangunan lain.",
          },
        ]}
      />
      <Highlight>
        Fasad menyapa yang lewat di depan toko. Tiang memanggil yang masih jauh
        di jalan.
      </Highlight>
      <P>
        Bisa juga keduanya, seperti yang dipilih{" "}
        <a href="#bukti-nyata">Optik Tangsel</a>.
      </P>
      <P>
        Setelah posisinya pasti, barulah ukurannya. Patokan umumnya, setiap 3
        meter jarak baca membutuhkan tinggi huruf sekitar 2,5 cm. Agar nyaman
        dibaca dari jarak 30 meter, misalnya, tinggi hurufnya sekitar 25 cm.
        Artinya, huruf tidak harus memenuhi seluruh fasad untuk bisa terbaca.
      </P>

      <H2 id="terima-beres">Cukup kirim foto toko, sisanya kami yang urus</H2>
      <P>
        Urusan papan nama sering terpecah: satu pihak membuat hurufnya, pihak
        lain memasangnya, dan Anda di tengah-tengah saat hasilnya tidak pas. Di
        Mia Printing, pembuatan dan pemasangannya dikerjakan oleh satu tim.
      </P>
      <Steps>
        <Step number={1} title="Kirim foto depan toko dan logo">
          <p>
            Lewat WhatsApp, atau datang langsung ke toko kami di Pasar Kemis.
            Foto dari seberang jalan paling membantu, karena dari sanalah calon
            pelanggan melihat toko Anda. Admin kami membantu menentukan posisi
            dan ukuran huruf, lalu mengirimkan penawaran harga.
          </p>
        </Step>
        <Step number={2} title="Huruf dibuat sesuai logo">
          <p>
            Setiap huruf dibentuk mengikuti logo toko Anda, lengkap dengan ikon
            atau garis hiasnya, lalu diberi lampu LED di bagian dalamnya.
          </p>
        </Step>
        <Step number={3} title="Dipasang di fasad atau di tiang">
          <p>
            Tim kami datang ke toko Anda dan bekerja dengan tangga atau
            perancah (scaffolding), tergantung tinggi pemasangannya. Bila
            dindingnya tidak rata, huruf dipasang pada rangka lebih dulu agar
            barisnya tetap lurus.
          </p>
        </Step>
        <Step number={4} title="Diuji nyala, siap menyambut pelanggan" last>
          <p>
            Sebelum pekerjaan selesai, semua huruf dinyalakan dan diperiksa.
            Begitu hari gelap, nama toko Anda sudah bekerja sendiri.
          </p>
        </Step>
      </Steps>

      <H2 id="harga">Berapa harga papan nama toko?</H2>
      <P>
        Jawaban jujurnya: tergantung nama dan posisinya. Satu kata pendek di
        fasad tentu berbeda dengan nama dua baris di atas tiang. Empat hal ini
        yang paling menentukan:
      </P>
      <Checklist
        items={[
          <>
            <strong>Jumlah dan tinggi huruf.</strong> Dengan tinggi yang sama,
            nama pendek lebih hemat daripada nama panjang.
          </>,
          <>
            <strong>Posisi</strong>: di fasad, di tiang, atau keduanya.
          </>,
          <>
            <strong>Bahan dan lampu.</strong> Di luar ruangan, keduanya perlu
            tahan panas dan hujan.
          </>,
          <>
            <strong>Tinggi dan akses pemasangan</strong>, karena menentukan
            peralatan yang dibawa tim kami.
          </>,
        ]}
      />
      <P>Supaya biayanya tetap ramah anggaran, tiga hal ini membantu:</P>
      <Checklist
        items={[
          <>
            <strong>Pasang nama tokonya saja.</strong> Nomor telepon dan daftar
            layanan sulit dibaca dari jalan. Taruh di{" "}
            <Link href="/produk#digital-printing">stiker atau spanduk</Link>,
            yang lebih mudah diganti.
          </>,
          <>
            <strong>Mulai dari fasad.</strong> Papan tiang bisa menyusul bila
            toko Anda memang perlu terlihat dari jauh.
          </>,
          <>
            <strong>Sebutkan anggaran sejak awal.</strong> Admin kami bisa
            langsung menyarankan ukuran dan bahan yang paling sesuai.
          </>,
        ]}
      />
      {email && (
        <P>
          Mengurus papan nama untuk beberapa cabang? Penawaran resmi dan invoice
          bisa dikirim lewat email <a href={emailHref(email)}>{email}</a>.
        </P>
      )}

      <H2 id="bukti-nyata">Bukti nyata: Optik Tangsel dan Bright Eyewear</H2>
      <P>
        <strong>Optik Tangsel</strong> memakai dua posisi sekaligus. Di fasad,
        namanya dipasang besar, lengkap dengan garis oval yang melingkarinya.
        Di tiang, cukup namanya saja: dua baris huruf putih di atas papan
        merah, supaya tetap terbaca dari kejauhan.
      </P>
      <FigureGrid
        portrait
        items={[
          {
            image: papanTiang,
            alt: "Papan nama tiang (pylon sign) Optik Tangsel dengan huruf timbul putih di atas papan merah pada siang hari",
            caption:
              "Siang hari, di tiang: huruf putih di atas papan merah. Di kiri, fasadnya masih memakai perancah.",
          },
          {
            image: fasadMalam,
            alt: "Huruf timbul LED Optik Tangsel dan garis ovalnya menyala putih di fasad toko pada malam hari",
            caption:
              "Malam hari, di fasad: semua huruf dan garis ovalnya menyala.",
          },
        ]}
      />
      <P>
        Di <strong>Bright Eyewear</strong>, tantangannya ada pada dinding:
        fasadnya bergelombang. Bila ditempel langsung, barisan hurufnya ikut
        berlekuk. Karena itu, huruf dipasang pada rangka lurus di depan fasad,
        lengkap dengan ikon kacamata yang dibuat timbul mengikuti logonya.
      </P>
      <P>
        Hasilnya ada di foto paling atas: nama toko yang lurus dan mudah
        dibaca, walaupun dinding di belakangnya tidak rata. Butuh logo menyala
        untuk di dalam ruangan? Lihat{" "}
        <Link href="/artikel/jasa-huruf-timbul-led-tangerang">
          jasa huruf timbul LED untuk kantor
        </Link>
        .
      </P>

      <H2 id="lokasi">
        Dekat dari toko Anda: Mia Printing di Pasar Kemis, Tangerang
      </H2>
      <P>
        Mia Printing berlokasi di{" "}
        <strong>Pasar Kemis, Kabupaten Tangerang, Banten</strong>. Bagi pemilik
        toko di Tangerang dan sekitarnya, artinya:
      </P>
      <Checklist
        items={[
          <>
            <strong>Bisa mampir dulu</strong> untuk konsultasi dan melihat
            contoh bahan.
          </>,
          <>
            <strong>Tim kami yang datang ke toko Anda</strong> untuk memasang
            papan namanya.
          </>,
          <>
            <strong>Toko tidak bisa ditinggal?</strong> Semuanya bisa diurus
            lewat WhatsApp, dari kirim foto sampai mengatur jadwal pemasangan.
          </>,
        ]}
      />
      <ShopLocation
        whatsappMessage={WHATSAPP_MESSAGE}
        remoteText="Kirim foto depan toko dan logo lewat WhatsApp. Tim kami yang datang ke toko Anda untuk memasang."
      />

      <H2 id="tanya-jawab">Pertanyaan yang sering ditanyakan</H2>
      <Faq
        items={[
          {
            question: "Berapa harga papan nama toko di Mia Printing?",
            answer:
              "Tergantung jumlah dan ukuran huruf, bahan, lampu, serta posisi pemasangannya. Kirim foto depan toko dan logo lewat WhatsApp, kami hitungkan penawaran yang sesuai anggaran Anda.",
          },
          {
            question: "Bisa sekalian dipasang?",
            answer:
              "Bisa. Huruf timbulnya dibuat dan dipasang oleh tim kami sendiri. Sebutkan alamat toko dan perkiraan tinggi pemasangannya saat meminta penawaran, agar biayanya dihitung sekaligus.",
          },
          {
            question: "Apa itu pylon sign?",
            answer:
              "Pylon sign adalah papan nama yang dipasang di atas tiang, sehingga nama usaha terlihat dari kejauhan. Contohnya papan nama tiang Optik Tangsel, fotonya ada pada bagian Bukti nyata di atas.",
          },
          {
            question: "Apakah tahan hujan dan panas?",
            answer:
              "Untuk luar ruangan, bahan dan lampunya perlu dipilih yang tahan cuaca. Saat bertanya, sebutkan apakah posisinya terkena hujan langsung atau di bawah kanopi, agar pilihannya tepat.",
          },
          {
            question: "Toko saya belum punya logo. Bisa dibantu?",
            answer:
              "Bisa. Kirim nama toko dan contoh gaya tulisan yang Anda suka lewat WhatsApp, admin kami membantu menyiapkan desainnya.",
          },
          {
            question: "Apakah papan nama toko kena pajak reklame?",
            answer:
              "Aturannya berbeda di setiap daerah, tergantung ukuran dan letaknya. Nama usaha yang menempel di bangunan atau berada di area usaha bisa bebas pajak reklame bila memenuhi ketentuan daerah setempat. Sebelum memesan, tanyakan ke kantor pajak daerah (Bapenda), sekaligus soal izinnya bila memakai tiang.",
          },
          {
            question: "Berapa lama pengerjaannya?",
            answer:
              "Tergantung ukuran, jumlah huruf, dan antrean produksi. Punya tanggal pembukaan toko? Sebutkan saat bertanya, admin akan memastikan jadwalnya.",
          },
          {
            question: "Apakah melayani pemasangan di luar Tangerang?",
            answer:
              "Tanyakan ke admin kami dengan menyebutkan alamat toko Anda. Admin akan memastikan jadwal dan biayanya.",
          },
          {
            question: "Di mana lokasi Mia Printing?",
            answer: address
              ? `Toko kami berada di ${formatAddress(address)}. Petunjuk arahnya ada di peta pada bagian Lokasi di atas.`
              : "Toko kami berada di Pasar Kemis, Kabupaten Tangerang.",
          },
        ]}
      />
    </>
  )
}

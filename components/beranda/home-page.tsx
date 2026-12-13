/**
 * Halaman Beranda (`/`, `/en`, dan beranda bahasa lainnya).
 *
 * Kerangka dari Konsep A "Chat & Cetak" (untuk UMKM & pembeli perorangan
 * yang membuka situs dari HP), ditambah blok "Siap jadi rekanan" dari
 * Konsep B dan "Musim cetak" dari Konsep C. Urutan isi:
 *   1. Hero + pemesan cepat WhatsApp.
 *   2. Empat janji layanan.
 *   3. Produk pilihan.
 *   4. Musim cetak.
 *   5. Cara pesan 4 langkah.
 *   6. Kirim file sendiri (Canva/HP).
 *   7. Hasil kerja nyata.
 *   8. Siap jadi rekanan (pembeli perusahaan).
 *   9. Kata pelanggan: tampil setelah ada testimoni atau rating Google.
 *   10. Tanya jawab.
 *   11. Lokasi, jam buka & ajakan chat.
 *
 * Hanya data yang pasti benar yang tampil. Harga & waktu pengerjaan
 * (`lib/products.ts`), batas pesan musim (`lib/seasons.ts`), legalitas &
 * pembayaran (`lib/company.ts`), dan testimoni (`lib/testimonials.ts`)
 * otomatis muncul setelah diisi.
 */
import type { Metadata } from "next"
import type { ReactNode } from "react"
import Image, { type StaticImageData } from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  ChevronDown,
  CircleCheck,
  Layers,
  MessageCircle,
  Phone,
  Printer,
  Quote,
  Receipt,
  Star,
  Store,
  TriangleAlert,
  Wrench,
  type IconComponent,
} from "@/components/icons"

import { Hero } from "@/components/beranda/hero"
import { PartnerSection } from "@/components/beranda/partner-section"
import { SeasonCalendar } from "@/components/beranda/season-calendar"
import { SectionHeading } from "@/components/beranda/section-heading"
import {
  ghostButtonClass,
  whatsappButtonClass,
} from "@/components/kontak/button-styles"
import { MapCard } from "@/components/kontak/map-card"
import { OpenStatus } from "@/components/kontak/open-status"
import { OpeningHoursTable } from "@/components/kontak/opening-hours-table"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { GENERAL_FAQ, type FaqItem } from "@/content/faq"
import { articleFromIdSlug, articlePath } from "@/lib/articles"
import { COMPANY } from "@/lib/company"
import {
  CONTACT,
  phoneHref,
  whatsappHref,
  whatsappMessage,
} from "@/lib/contact"
import {
  HTML_LANG,
  INTL_LOCALE,
  localized,
  type Locale,
  type Localized,
} from "@/lib/i18n"
import { LOCATION_ID, PAGES } from "@/lib/navigation"
import { summarizeOpeningHours } from "@/lib/opening-hours"
import { FEATURED_PRODUCTS, getProduct, PRODUCTS } from "@/lib/products"
import { upcomingSeasons } from "@/lib/seasons"
import { serviceLineHref, type ServiceLineId } from "@/lib/service-lines"
import {
  baseOpenGraph,
  languageAlternates,
  ogImage,
  SITE_DESCRIPTION,
  SITE_TITLE,
} from "@/lib/site"
import { TESTIMONIALS } from "@/lib/testimonials"
import { cn } from "@/lib/utils"

import neonBoxWarung from "@/public/beranda/neon-box-warung-makan.webp"

/**
 * Judul & deskripsi beranda memakai default dari root layout; di sini hanya
 * ditambah URL canonical, tautan versi bahasa lain, dan Open Graph.
 */
export function homeMetadata(locale: Locale): Metadata {
  return {
    alternates: {
      canonical: PAGES.home[locale],
      languages: languageAlternates(PAGES.home),
    },
    openGraph: {
      ...baseOpenGraph(locale),
      title: SITE_TITLE[locale],
      description: SITE_DESCRIPTION[locale],
      url: PAGES.home[locale],
      images: ogImage(locale),
    },
  }
}

const TEXT = localized({
  id: {
    whyTitle: `Kenapa pesan di ${CONTACT.name}`,
    promises: {
      quantity: "Jumlah sedikit sampai ribuan",
      quantityText:
        "Cetak digital untuk jumlah sedikit, offset lebih hemat untuk jumlah banyak.",
      help: "Dibantu sampai siap cetak",
      helpText:
        "Admin membantu memilih bahan, ukuran, dan cara cetak yang paling pas.",
      pickup: "Ambil di toko",
      install: "Dipasang di lokasi",
      installText: "Huruf timbul LED dibuat dan dipasang langsung oleh tim kami.",
    },
    products: {
      eyebrow: "Produk",
      title: "Produk pilihan",
      description:
        "Yang paling umum untuk usaha dan acara. Kirim ukuran dan jumlahnya, admin menghitungkan harganya.",
      all: "Lihat semua produk",
      from: "mulai",
      ready: (time: string) => `Selesai ± ${time}`,
      ask: "Tanya harga",
      askLabel: (title: string) => `Tanya harga ${title} lewat WhatsApp`,
      message: (title: string) => ({
        opening: `saya mau tanya harga ${title.toLowerCase()}.`,
        fields: ["Ukuran / jumlah:", "Bahan (bila tahu):", "Dibutuhkan tanggal:"],
      }),
    },
    steps: {
      eyebrow: "Cara pesan",
      title: "Empat langkah, semuanya lewat chat",
      description:
        "Tidak harus datang ke toko. Bila ingin melihat contoh bahan dulu, Anda tetap bisa mampir.",
      step: (number: number) => `Langkah ${number}: `,
      items: (area: string) => [
        {
          title: "Chat & kirim file",
          text: "Sebutkan produk, jumlah, dan tanggal dibutuhkan. Belum punya desain? Kirim ide atau contoh yang Anda suka.",
        },
        {
          title: "Terima harga & jadwal",
          text: "Admin membantu memilih bahan dan ukuran, lalu mengirim harga dan perkiraan selesai.",
        },
        {
          title: "Setujui, lalu dicetak",
          text: "Produksi dimulai setelah Anda setuju dengan harga dan desainnya.",
        },
        {
          title: "Ambil atau kami pasang",
          text: `Ambil pesanan di toko kami di ${area}. Untuk huruf timbul, tim kami yang memasang di lokasi.`,
        },
      ],
    },
    files: {
      eyebrow: "Kirim file",
      title: "Desain sendiri di Canva atau HP? Bisa langsung dicetak.",
      description:
        "Kirim file sebagai Dokumen, bukan Foto, agar kualitasnya tidak turun. File besar bisa lewat link Google Drive.",
      formatsLabel: "Format file yang diterima",
      drive: "Link Google Drive",
      checkTitle: "Sebelum mengirim, cek empat hal ini:",
      tips: [
        "Ukuran desain sama dengan ukuran cetak",
        "Foto dan logo tetap tajam saat diperbesar",
        "Teks penting tidak terlalu dekat tepi potong",
        "Warna di layar bisa sedikit berbeda dari hasil cetak",
      ],
      send: "Kirim file lewat WhatsApp",
      message: {
        opening: "saya mau kirim file untuk dicetak.",
        fields: ["Produk:", "Ukuran:", "Jumlah:"],
      },
    },
    works: {
      eyebrow: "Hasil kerja",
      title: "Foto pekerjaan kami, bukan foto katalog",
      description:
        "Dari stiker rambu untuk pabrik sampai huruf timbul LED yang kami pasang sendiri.",
      count: (count: number) =>
        `${count} jenis produk dari empat lini layanan.`,
      catalog: "Lihat katalog",
    },
    reviews: {
      eyebrow: "Ulasan",
      title: "Kata pelanggan kami",
      count: (count: string) => `dari ${count} ulasan di Google`,
    },
    faq: {
      eyebrow: "Tanya jawab",
      title: "Sebelum Anda bertanya",
      description:
        "Belum terjawab? Tanyakan langsung lewat WhatsApp, bertanya dulu tidak mengikat.",
    },
    location: {
      eyebrow: "Lokasi",
      title: "Mampir ke toko, atau cukup chat",
      description: (area: string) =>
        `${CONTACT.name} di ${area}. Lihat contoh bahan, serahkan file, atau ambil pesanan langsung di toko.`,
      hours: "Jam buka",
      ready: "Siap cetak?",
      readyText:
        "Ceritakan kebutuhan Anda. Admin membantu memilih bahan, ukuran, dan cara cetak yang paling hemat.",
      message: {
        opening: "saya mau bertanya soal cetak.",
        fields: ["Kebutuhan saya:"],
      },
      chat: "Chat WhatsApp",
      call: "Telepon",
    },
  },
  en: {
    whyTitle: `Why order from ${CONTACT.name}`,
    promises: {
      quantity: "From a few pieces to thousands",
      quantityText:
        "Digital printing for small quantities, offset is cheaper for large ones.",
      help: "Help until it is ready to print",
      helpText:
        "Our admin helps you choose the material, size and printing method that suit the job.",
      pickup: "Collect at the shop",
      install: "Installed on site",
      installText: "Our own team makes and installs 3D LED letters.",
    },
    products: {
      eyebrow: "Products",
      title: "Featured products",
      description:
        "The most common ones for businesses and events. Send the size and quantity, and our admin works out the price.",
      all: "See all products",
      from: "from",
      ready: (time: string) => `Ready in ± ${time}`,
      ask: "Ask for a price",
      askLabel: (title: string) => `Ask for a price for ${title} on WhatsApp`,
      // Nama produk di baris sendiri, supaya huruf besarnya tetap.
      message: (title: string) => ({
        opening: "I would like a price.",
        fields: [
          `Product: ${title}`,
          "Size / quantity:",
          "Material (if known):",
          "Needed by:",
        ],
      }),
    },
    steps: {
      eyebrow: "How to order",
      title: "Four steps, all by chat",
      description:
        "You do not have to come to the shop. If you would like to see material samples first, you are welcome to drop by.",
      step: (number: number) => `Step ${number}: `,
      items: (area: string) => [
        {
          title: "Chat & send your file",
          text: "Tell us the product, the quantity and the date you need it. No design yet? Send your idea or an example you like.",
        },
        {
          title: "Get a price & schedule",
          text: "Our admin helps you choose the material and size, then sends the price and an estimated finish date.",
        },
        {
          title: "Approve, then we print",
          text: "Production starts once you agree to the price and the design.",
        },
        {
          title: "Collect, or we install",
          text: `Collect your order at our shop in ${area}. For 3D letters, our team installs them on site.`,
        },
      ],
    },
    files: {
      eyebrow: "Send your file",
      title: "Designed it yourself in Canva or on your phone? We can print it.",
      description:
        "Send the file as a Document, not a Photo, so the quality does not drop. Large files can go through a Google Drive link.",
      formatsLabel: "Accepted file formats",
      drive: "Google Drive link",
      checkTitle: "Before sending, check these four things:",
      tips: [
        "The design is the same size as the print",
        "Photos and logos stay sharp when enlarged",
        "Important text is not too close to the trim edge",
        "Colours on screen can look slightly different in print",
      ],
      send: "Send a file on WhatsApp",
      message: {
        opening: "I would like to send a file for printing.",
        fields: ["Product:", "Size:", "Quantity:"],
      },
    },
    works: {
      eyebrow: "Our work",
      title: "Photos of our own work, not catalogue photos",
      description:
        "From safety sign stickers for factories to 3D LED letters we installed ourselves.",
      count: (count: number) =>
        `${count} kinds of products from four service lines.`,
      catalog: "See the catalogue",
    },
    reviews: {
      eyebrow: "Reviews",
      title: "What our customers say",
      count: (count: string) => `from ${count} reviews on Google`,
    },
    faq: {
      eyebrow: "FAQ",
      title: "Before you ask",
      description:
        "Still have a question? Ask us on WhatsApp. Asking first is no obligation.",
    },
    location: {
      eyebrow: "Location",
      title: "Drop by the shop, or just chat",
      description: (area: string) =>
        `${CONTACT.name} in ${area}. See material samples, hand over your file, or collect your order at the shop.`,
      hours: "Opening hours",
      ready: "Ready to print?",
      readyText:
        "Tell us what you need. Our admin helps you choose the material, size and the most economical way to print it.",
      message: {
        opening: "I have a question about printing.",
        fields: ["What I need:"],
      },
      chat: "Chat on WhatsApp",
      call: "Call",
    },
  },
  ms: {
    whyTitle: `Kenapa tempah di ${CONTACT.name}`,
    promises: {
      quantity: "Dari beberapa keping hingga ribuan",
      quantityText:
        "Cetakan digital untuk kuantiti kecil, offset lebih jimat untuk kuantiti besar.",
      help: "Dibantu hingga sedia dicetak",
      helpText:
        "Admin membantu memilih bahan, saiz dan cara cetakan yang paling sesuai.",
      pickup: "Ambil di kedai",
      install: "Dipasang di lokasi",
      installText:
        "Huruf timbul LED dibuat dan dipasang sendiri oleh pasukan kami.",
    },
    products: {
      eyebrow: "Produk",
      title: "Produk pilihan",
      description:
        "Yang paling biasa untuk perniagaan dan acara. Hantar saiz dan kuantitinya, admin akan mengira harganya.",
      all: "Lihat semua produk",
      from: "dari",
      ready: (time: string) => `Siap dalam ± ${time}`,
      ask: "Tanya harga",
      askLabel: (title: string) => `Tanya harga ${title} melalui WhatsApp`,
      message: (title: string) => ({
        opening: `saya ingin bertanya harga ${title.toLowerCase()}.`,
        fields: ["Saiz / kuantiti:", "Bahan (jika tahu):", "Diperlukan pada:"],
      }),
    },
    steps: {
      eyebrow: "Cara tempah",
      title: "Empat langkah, semuanya melalui sembang",
      description:
        "Tidak perlu datang ke kedai. Jika ingin melihat contoh bahan dahulu, anda tetap boleh singgah.",
      step: (number: number) => `Langkah ${number}: `,
      items: (area: string) => [
        {
          title: "Sembang & hantar fail",
          text: "Nyatakan produk, kuantiti dan tarikh diperlukan. Belum ada reka bentuk? Hantar idea atau contoh yang anda suka.",
        },
        {
          title: "Terima harga & jadual",
          text: "Admin membantu memilih bahan dan saiz, kemudian menghantar harga dan anggaran tarikh siap.",
        },
        {
          title: "Setuju, kemudian dicetak",
          text: "Pengeluaran bermula selepas anda bersetuju dengan harga dan reka bentuknya.",
        },
        {
          title: "Ambil atau kami pasang",
          text: `Ambil tempahan di kedai kami di ${area}. Untuk huruf timbul, pasukan kami yang memasangnya di lokasi.`,
        },
      ],
    },
    files: {
      eyebrow: "Hantar fail",
      title: "Reka sendiri di Canva atau telefon? Boleh terus dicetak.",
      description:
        "Hantar fail sebagai Dokumen, bukan Foto, supaya kualitinya tidak menurun. Fail besar boleh dihantar melalui pautan Google Drive.",
      formatsLabel: "Format fail yang diterima",
      drive: "Pautan Google Drive",
      checkTitle: "Sebelum menghantar, semak empat perkara ini:",
      tips: [
        "Saiz reka bentuk sama dengan saiz cetakan",
        "Foto dan logo tetap tajam apabila dibesarkan",
        "Teks penting tidak terlalu dekat dengan tepi potong",
        "Warna di skrin boleh sedikit berbeza daripada hasil cetakan",
      ],
      send: "Hantar fail melalui WhatsApp",
      message: {
        opening: "saya ingin menghantar fail untuk dicetak.",
        fields: ["Produk:", "Saiz:", "Kuantiti:"],
      },
    },
    works: {
      eyebrow: "Hasil kerja",
      title: "Foto kerja kami sendiri, bukan foto katalog",
      description:
        "Daripada pelekat papan tanda untuk kilang hingga huruf timbul LED yang kami pasang sendiri.",
      count: (count: number) =>
        `${count} jenis produk daripada empat lini perkhidmatan.`,
      catalog: "Lihat katalog",
    },
    reviews: {
      eyebrow: "Ulasan",
      title: "Kata pelanggan kami",
      count: (count: string) => `daripada ${count} ulasan di Google`,
    },
    faq: {
      eyebrow: "Soalan lazim",
      title: "Sebelum anda bertanya",
      description:
        "Belum terjawab? Tanya terus melalui WhatsApp. Bertanya dahulu tidak mengikat.",
    },
    location: {
      eyebrow: "Lokasi",
      title: "Singgah ke kedai, atau cukup sembang",
      description: (area: string) =>
        `${CONTACT.name} di ${area}. Lihat contoh bahan, serahkan fail, atau ambil tempahan terus di kedai.`,
      hours: "Waktu operasi",
      ready: "Sedia untuk mencetak?",
      readyText:
        "Ceritakan keperluan anda. Admin membantu memilih bahan, saiz dan cara cetakan yang paling jimat.",
      message: {
        opening: "saya ingin bertanya tentang cetakan.",
        fields: ["Keperluan saya:"],
      },
      chat: "Sembang WhatsApp",
      call: "Telefon",
    },
  },
  zh: {
    whyTitle: `为什么选择 ${CONTACT.name}`,
    promises: {
      quantity: "从几件到上千件",
      quantityText: "小批量用数码印刷，大批量用胶印更划算。",
      help: "协助到可以印刷为止",
      helpText: "客服帮您选择最合适的材料、尺寸和印刷方式。",
      pickup: "到店自取",
      install: "上门安装",
      installText: "LED 立体发光字由我们的团队亲自制作和安装。",
    },
    products: {
      eyebrow: "产品",
      title: "精选产品",
      description:
        "企业和活动最常用的产品。发来尺寸和数量，客服为您计算价格。",
      all: "查看全部产品",
      from: "起价",
      ready: (time: string) => `约 ${time} 完成`,
      ask: "询价",
      askLabel: (title: string) => `通过 WhatsApp 询问${title}的价格`,
      message: (title: string) => ({
        opening: `我想询问${title}的价格。`,
        fields: ["尺寸 / 数量:", "材料（如果知道）:", "需要日期:"],
      }),
    },
    steps: {
      eyebrow: "下单流程",
      title: "四个步骤，全部在聊天中完成",
      description: "不必亲自到店。如果想先看材料样品，也欢迎到店参观。",
      step: (number: number) => `第 ${number} 步：`,
      items: (area: string) => [
        {
          title: "聊天并发送文件",
          text: "告诉我们产品、数量和需要的日期。还没有设计？发来您的想法或喜欢的样例。",
        },
        {
          title: "获取报价和工期",
          text: "客服帮您选择材料和尺寸，然后发送价格和预计完成时间。",
        },
        {
          title: "确认后开始印刷",
          text: "您确认价格和设计后，我们才开始生产。",
        },
        {
          title: "自取或上门安装",
          text: `到我们位于 ${area} 的门店取货。立体发光字由我们的团队上门安装。`,
        },
      ],
    },
    files: {
      eyebrow: "发送文件",
      title: "自己用 Canva 或手机做的设计？可以直接印刷。",
      description:
        "请以文档而不是照片的形式发送，以免画质下降。大文件可以通过 Google Drive 链接发送。",
      formatsLabel: "接受的文件格式",
      drive: "Google Drive 链接",
      checkTitle: "发送前，请检查以下四点：",
      tips: [
        "设计尺寸与印刷尺寸一致",
        "照片和标志放大后依然清晰",
        "重要文字不要太靠近裁切边",
        "屏幕上的颜色可能与成品略有差异",
      ],
      send: "通过 WhatsApp 发送文件",
      message: {
        opening: "我想发送文件来印刷。",
        fields: ["产品:", "尺寸:", "数量:"],
      },
    },
    works: {
      eyebrow: "作品展示",
      title: "我们自己的作品照片，不是目录图片",
      description: "从工厂的安全标识贴纸，到我们亲自安装的 LED 立体发光字。",
      count: (count: number) => `四条服务线，共 ${count} 种产品。`,
      catalog: "查看目录",
    },
    reviews: {
      eyebrow: "评价",
      title: "客户评价",
      count: (count: string) => `来自 Google 上的 ${count} 条评价`,
    },
    faq: {
      eyebrow: "常见问题",
      title: "咨询之前",
      description: "还有疑问？直接在 WhatsApp 上问我们，咨询不代表必须下单。",
    },
    location: {
      eyebrow: "位置",
      title: "欢迎到店，或者直接聊天",
      description: (area: string) =>
        `${CONTACT.name} 位于 ${area}。可以到店看材料样品、交付文件，或直接取货。`,
      hours: "营业时间",
      ready: "准备好印刷了吗？",
      readyText: "告诉我们您的需求，客服会帮您选择最省钱的材料、尺寸和印刷方式。",
      message: {
        opening: "我想咨询印刷事宜。",
        fields: ["我的需求:"],
      },
      chat: "WhatsApp 聊天",
      call: "致电",
    },
  },
  ja: {
    whyTitle: `${CONTACT.name}が選ばれる理由`,
    promises: {
      quantity: "数枚から数千枚まで",
      quantityText: "少部数はデジタル印刷、大部数はオフセット印刷が割安です。",
      help: "印刷できる状態までサポート",
      helpText: "担当者が最適な素材、サイズ、印刷方法選びをお手伝いします。",
      pickup: "店舗で受け取り",
      install: "現地で設置",
      installText: "LED立体文字は当店のチームが製作から設置まで行います。",
    },
    products: {
      eyebrow: "製品",
      title: "おすすめ製品",
      description:
        "事業やイベントでよく使われるものです。サイズと数量を送っていただければ、担当者が価格を計算します。",
      all: "すべての製品を見る",
      from: "最低価格",
      ready: (time: string) => `約${time}で完成`,
      ask: "価格を問い合わせる",
      askLabel: (title: string) => `${title}の価格をWhatsAppで問い合わせる`,
      message: (title: string) => ({
        opening: `${title}の見積もりをお願いします。`,
        fields: ["サイズ / 数量:", "素材（わかれば）:", "必要な日:"],
      }),
    },
    steps: {
      eyebrow: "ご注文の流れ",
      title: "4つのステップ、すべてチャットで",
      description:
        "ご来店は不要です。素材サンプルを先にご覧になりたい場合は、お気軽にお立ち寄りください。",
      step: (number: number) => `ステップ${number}：`,
      items: (area: string) => [
        {
          title: "チャットでファイルを送信",
          text: "製品、数量、必要な日をお知らせください。デザインがまだない場合は、アイデアやお好みの参考例を送ってください。",
        },
        {
          title: "見積もりと日程の確認",
          text: "担当者が素材とサイズ選びをお手伝いし、価格と完成予定日をお送りします。",
        },
        {
          title: "ご承認後に印刷",
          text: "価格とデザインにご同意いただいてから制作を始めます。",
        },
        {
          title: "受け取り、または設置",
          text: `${area}の店舗でお受け取りください。立体文字は当店のチームが現地で設置します。`,
        },
      ],
    },
    files: {
      eyebrow: "データ入稿",
      title: "Canvaやスマホで自作したデザインも、そのまま印刷できます。",
      description:
        "画質が落ちないよう、写真ではなくドキュメントとして送ってください。大きなファイルはGoogleドライブのリンクで送れます。",
      formatsLabel: "対応ファイル形式",
      drive: "Googleドライブのリンク",
      checkTitle: "送る前に、次の4点をご確認ください：",
      tips: [
        "デザインのサイズが印刷サイズと同じか",
        "写真やロゴが拡大しても鮮明か",
        "大事な文字が断裁位置に近すぎないか",
        "画面の色は印刷結果と少し異なる場合があること",
      ],
      send: "WhatsAppでファイルを送る",
      message: {
        opening: "印刷用のファイルを送りたいです。",
        fields: ["製品:", "サイズ:", "数量:"],
      },
    },
    works: {
      eyebrow: "制作事例",
      title: "カタログ写真ではなく、当店の実際の仕事",
      description: "工場向けの標識ステッカーから、当店で設置したLED立体文字まで。",
      count: (count: number) => `4つのサービス部門で${count}種類の製品。`,
      catalog: "カタログを見る",
    },
    reviews: {
      eyebrow: "レビュー",
      title: "お客様の声",
      count: (count: string) => `Googleの${count}件のレビューより`,
    },
    faq: {
      eyebrow: "よくある質問",
      title: "お問い合わせの前に",
      description:
        "解決しない場合は、WhatsAppでお気軽にお問い合わせください。ご相談だけでも大丈夫です。",
    },
    location: {
      eyebrow: "アクセス",
      title: "店舗にお立ち寄りいただくか、チャットだけでも",
      description: (area: string) =>
        `${CONTACT.name}は${area}にあります。素材サンプルの確認、データのお渡し、商品の受け取りが店舗でできます。`,
      hours: "営業時間",
      ready: "印刷の準備はできましたか？",
      readyText:
        "ご要望をお聞かせください。担当者が最も経済的な素材、サイズ、印刷方法をご提案します。",
      message: {
        opening: "印刷について相談したいです。",
        fields: ["ご要望:"],
      },
      chat: "WhatsAppでチャット",
      call: "電話",
    },
  },
  ko: {
    whyTitle: `${CONTACT.name}을 선택하는 이유`,
    promises: {
      quantity: "몇 장부터 수천 장까지",
      quantityText: "소량은 디지털 인쇄, 대량은 오프셋 인쇄가 더 경제적입니다.",
      help: "인쇄 준비까지 도와드립니다",
      helpText: "담당자가 가장 알맞은 재료, 크기, 인쇄 방법을 골라 드립니다.",
      pickup: "매장에서 수령",
      install: "현장 설치",
      installText: "LED 입체 문자는 저희 팀이 직접 만들고 설치합니다.",
    },
    products: {
      eyebrow: "제품",
      title: "추천 제품",
      description:
        "사업과 행사에 가장 많이 쓰이는 제품입니다. 크기와 수량을 보내 주시면 담당자가 가격을 계산해 드립니다.",
      all: "모든 제품 보기",
      from: "최저가",
      ready: (time: string) => `약 ${time} 완성`,
      ask: "가격 문의",
      askLabel: (title: string) => `WhatsApp으로 ${title} 가격 문의`,
      message: (title: string) => ({
        opening: `${title} 견적을 요청드립니다.`,
        fields: ["크기 / 수량:", "재질 (아시는 경우):", "필요한 날짜:"],
      }),
    },
    steps: {
      eyebrow: "주문 방법",
      title: "네 단계, 모두 채팅으로",
      description:
        "매장에 오지 않으셔도 됩니다. 재료 샘플을 먼저 보고 싶으시면 언제든 들러 주세요.",
      step: (number: number) => `${number}단계: `,
      items: (area: string) => [
        {
          title: "채팅으로 파일 보내기",
          text: "제품, 수량, 필요한 날짜를 알려 주세요. 디자인이 아직 없으신가요? 아이디어나 마음에 드는 예시를 보내 주세요.",
        },
        {
          title: "견적과 일정 받기",
          text: "담당자가 재료와 크기 선택을 도와드리고, 가격과 예상 완성일을 보내 드립니다.",
        },
        {
          title: "승인 후 인쇄",
          text: "가격과 디자인에 동의하시면 제작을 시작합니다.",
        },
        {
          title: "수령 또는 설치",
          text: `${area} 매장에서 주문품을 받아 가세요. 입체 문자는 저희 팀이 현장에 설치합니다.`,
        },
      ],
    },
    files: {
      eyebrow: "파일 보내기",
      title: "Canva나 휴대폰으로 직접 만든 디자인도 바로 인쇄할 수 있습니다.",
      description:
        "화질이 떨어지지 않도록 사진이 아닌 문서로 보내 주세요. 큰 파일은 Google 드라이브 링크로 보내실 수 있습니다.",
      formatsLabel: "받는 파일 형식",
      drive: "Google 드라이브 링크",
      checkTitle: "보내기 전에 다음 네 가지를 확인하세요:",
      tips: [
        "디자인 크기와 인쇄 크기가 같은지",
        "사진과 로고가 확대해도 선명한지",
        "중요한 글자가 재단선에서 충분히 떨어져 있는지",
        "화면 색상과 인쇄 색상이 조금 다를 수 있다는 점",
      ],
      send: "WhatsApp으로 파일 보내기",
      message: {
        opening: "인쇄할 파일을 보내고 싶습니다.",
        fields: ["제품:", "크기:", "수량:"],
      },
    },
    works: {
      eyebrow: "작업 사례",
      title: "카탈로그 사진이 아닌 저희 실제 작업 사진",
      description: "공장용 표지 스티커부터 저희가 직접 설치한 LED 입체 문자까지.",
      count: (count: number) => `네 개 서비스 부문, ${count}가지 제품.`,
      catalog: "카탈로그 보기",
    },
    reviews: {
      eyebrow: "리뷰",
      title: "고객 후기",
      count: (count: string) => `Google 리뷰 ${count}개 기준`,
    },
    faq: {
      eyebrow: "자주 묻는 질문",
      title: "문의하시기 전에",
      description:
        "답을 찾지 못하셨나요? WhatsApp으로 바로 문의하세요. 문의만 하셔도 괜찮습니다.",
    },
    location: {
      eyebrow: "위치",
      title: "매장에 들르시거나 채팅만 하셔도 됩니다",
      description: (area: string) =>
        `${CONTACT.name}은 ${area}에 있습니다. 매장에서 재료 샘플을 보고, 파일을 전달하고, 주문품을 받아 가실 수 있습니다.`,
      hours: "영업시간",
      ready: "인쇄할 준비가 되셨나요?",
      readyText:
        "필요한 내용을 알려 주세요. 담당자가 가장 경제적인 재료, 크기, 인쇄 방법을 골라 드립니다.",
      message: {
        opening: "인쇄 관련해서 문의드립니다.",
        fields: ["필요한 내용:"],
      },
      chat: "WhatsApp 채팅",
      call: "전화",
    },
  },
})

/** Warna garis aksen & ikon empat janji layanan, mengikuti tinta CMYK. */
const PROMISE_TONES = [
  "border-cyan-600 [&>svg]:text-cyan-600",
  "border-fuchsia-600 [&>svg]:text-fuchsia-600",
  "border-yellow-600 [&>svg]:text-yellow-600",
  "border-neutral-800 [&>svg]:text-neutral-800",
]

/** Empat janji layanan di bawah hero. */
function getPromises(locale: Locale): {
  icon: IconComponent
  title: string
  text: string
}[] {
  const text = TEXT[locale].promises
  const hours = CONTACT.openingHours
    ? summarizeOpeningHours(CONTACT.openingHours.days, locale)
    : null

  return [
    { icon: Layers, title: text.quantity, text: text.quantityText },
    { icon: MessageCircle, title: text.help, text: text.helpText },
    {
      icon: Store,
      title: text.pickup,
      text: [CONTACT.area, hours].filter(Boolean).join(" · "),
    },
    { icon: Wrench, title: text.install, text: text.installText },
  ]
}

/** Langkah pemesanan. Ketentuan DP ikut tampil setelah diisi di `lib/company.ts`. */
function getOrderSteps(locale: Locale): { title: string; text: string }[] {
  const steps = TEXT[locale].steps.items(CONTACT.area ?? "Tangerang")
  const deposit = COMPANY.downPayment?.[locale]
  return steps.map((step, index) =>
    index === 2 && deposit ? { ...step, text: `${step.text} ${deposit}` } : step
  )
}

/** Warna nomor langkah (cyan, magenta, kuning, hitam), kontras ≥ 4,5:1. */
const STEP_TONES = [
  "bg-cyan-700 text-white shadow-cyan-700/30",
  "bg-fuchsia-600 text-white shadow-fuchsia-600/30",
  "bg-yellow-400 text-neutral-950 shadow-yellow-500/40",
  "bg-neutral-900 text-white shadow-neutral-900/30",
]

/** Gradasi rel antarlangkah: dari warna langkah ini ke langkah berikutnya. */
const STEP_RAILS = [
  "from-cyan-700 to-fuchsia-600",
  "from-fuchsia-600 to-yellow-400",
  "from-yellow-400 to-neutral-900",
]

/** Ikon tiap langkah pemesanan. */
const STEP_ICONS: IconComponent[] = [MessageCircle, Receipt, Printer, Store]

const STEP_ICON_TONES = [
  "text-cyan-700",
  "text-fuchsia-600",
  "text-yellow-500",
  "text-neutral-800",
]

/** Format file yang diterima (sama dengan tanya jawab di `content/faq.tsx`). */
const FILE_FORMATS = ["PDF", "CDR", "AI", "PSD", "JPG / PNG"]

/**
 * Foto hasil kerja asli, dari katalog produk kecuali bila `image` diisi.
 * Yang pertama tampil besar. Kartu menautkan ke artikelnya (`article`, slug
 * Indonesia) bila sudah ada dalam bahasa halaman, atau ke lininya di halaman
 * Produk.
 */
const WORKS: {
  product: string
  /** Foto proyek ini, bila katalog produknya sudah memakai foto lain. */
  image?: StaticImageData
  title: Localized
  detail: Localized
  alt: Localized
  article?: string
  line: ServiceLineId
}[] = [
  {
    product: "huruf-timbul",
    title: {
      id: "Huruf timbul LED",
      en: "3D LED letters",
      ms: "Huruf timbul LED",
      zh: "LED 立体发光字",
      ja: "LED立体文字",
      ko: "LED 입체 문자",
    },
    detail: {
      id: "PT Global Inti Solusindo · dibuat & dipasang",
      en: "PT Global Inti Solusindo · made & installed",
      ms: "PT Global Inti Solusindo · dibuat & dipasang",
      zh: "PT Global Inti Solusindo · 制作与安装",
      ja: "PT Global Inti Solusindo · 製作・設置",
      ko: "PT Global Inti Solusindo · 제작 및 설치",
    },
    alt: {
      id: "Huruf timbul LED hijau menyala berbentuk logo GIS dan tulisan PT. Global Inti Solusindo",
      en: "Green lit 3D LED letters forming the GIS logo and the name PT. Global Inti Solusindo",
      ms: "Huruf timbul LED hijau menyala membentuk logo GIS dan nama PT. Global Inti Solusindo",
      zh: "亮起绿光的 LED 立体发光字，组成 GIS 标志和 PT. Global Inti Solusindo 字样",
      ja: "緑色に光るLED立体文字で作ったGISのロゴとPT. Global Inti Solusindoの社名",
      ko: "초록색으로 빛나는 LED 입체 문자로 만든 GIS 로고와 PT. Global Inti Solusindo 회사명",
    },
    article: "jasa-huruf-timbul-led-tangerang",
    line: "reklame",
  },
  {
    product: "neon-box",
    image: neonBoxWarung,
    title: {
      id: "Neon box",
      en: "Neon box",
      ms: "Neon box",
      zh: "灯箱",
      ja: "電飾看板",
      ko: "라이트박스 간판",
    },
    detail: {
      id: "Papan nama warung makan",
      en: "Sign for a small eatery",
      ms: "Papan tanda kedai makan",
      zh: "小饭馆的招牌",
      ja: "小さな食堂の看板",
      ko: "작은 식당 간판",
    },
    alt: {
      id: "Neon box warung makan dengan tulisan merah dan hijau",
      en: "Neon box for a small eatery, with red and green lettering",
      ms: "Neon box kedai makan dengan tulisan merah dan hijau",
      zh: "小饭馆的灯箱招牌，带红色和绿色文字",
      ja: "赤と緑の文字が入った食堂の電飾看板",
      ko: "빨간색과 초록색 글씨가 있는 식당 라이트박스 간판",
    },
    line: "reklame",
  },
  {
    product: "stiker",
    title: {
      id: "Stiker rambu K3",
      en: "K3 safety sign stickers",
      ms: "Pelekat papan tanda keselamatan K3",
      zh: "K3 安全标识贴纸",
      ja: "安全標識（K3）ステッカー",
      ko: "K3 안전 표지 스티커",
    },
    detail: {
      id: "Cutting sticker · pesanan pabrik",
      en: "Cutting sticker · factory order",
      ms: "Cutting sticker · tempahan kilang",
      zh: "刻字贴纸 · 工厂订单",
      ja: "カッティングステッカー · 工場からのご注文",
      ko: "커팅 스티커 · 공장 주문",
    },
    alt: {
      id: "Tumpukan stiker rambu K3 bertuliskan WARNING dan NO SMOKING AREA",
      en: "A stack of K3 safety sign stickers reading WARNING and NO SMOKING AREA",
      ms: "Timbunan pelekat papan tanda keselamatan K3 bertulis WARNING dan NO SMOKING AREA",
      zh: "一叠写着 WARNING 和 NO SMOKING AREA 的 K3 安全标识贴纸",
      ja: "WARNINGやNO SMOKING AREAと書かれた安全標識（K3）ステッカーの束",
      ko: "WARNING, NO SMOKING AREA라고 적힌 K3 안전 표지 스티커 더미",
    },
    article: "jasa-cutting-sticker-tangerang",
    line: "digital-printing",
  },
  {
    product: "kaos",
    title: {
      id: "Sablon kaos",
      en: "T-shirt screen printing",
      ms: "Cetakan skrin baju-T",
      zh: "T 恤丝网印刷",
      ja: "Tシャツのシルクスクリーン印刷",
      ko: "티셔츠 실크스크린 인쇄",
    },
    detail: {
      id: "Kaos custom satu warna",
      en: "Custom one-colour T-shirt",
      ms: "Baju-T tempahan satu warna",
      zh: "单色定制 T 恤",
      ja: "1色のオリジナルTシャツ",
      ko: "1도 맞춤 티셔츠",
    },
    alt: {
      id: "Kaos merah dengan sablon tulisan putih",
      en: "Red T-shirt with white screen-printed text",
      ms: "Baju-T merah dengan tulisan putih bercetak skrin",
      zh: "印有白色丝印文字的红色 T 恤",
      ja: "白い文字をシルクスクリーン印刷した赤いTシャツ",
      ko: "흰색 글씨를 실크스크린으로 인쇄한 빨간 티셔츠",
    },
    line: "sablon",
  },
]

/** Link kartu hasil kerja: artikelnya bila ada, atau lininya di halaman Produk. */
function workHref(work: (typeof WORKS)[number], locale: Locale): string {
  const article = work.article && articleFromIdSlug(work.article, locale)
  return article ? articlePath(article) : serviceLineHref(work.line, locale)
}

/** Tanya jawab umum (sama dengan halaman Kontak) + pertanyaan khas Beranda. */
function getFaq(locale: Locale): FaqItem[] {
  const { email } = CONTACT
  const extra: Localized<FaqItem[]> = {
    id: [
      {
        question: "Bisa dibantu desain?",
        answer:
          "Bisa. Ceritakan ide Anda, lalu kirim logo dan contoh desain yang Anda suka lewat WhatsApp. Admin membantu menyiapkannya sampai siap dicetak.",
      },
      {
        question: "Bisa minta penawaran resmi dan invoice?",
        answer: email
          ? `Bisa. Untuk keperluan administrasi perusahaan, penawaran resmi dan invoice dikirim lewat email ${email}.`
          : "Bisa. Untuk keperluan administrasi perusahaan, penawaran resmi dan invoice bisa dikirim lewat WhatsApp.",
      },
      {
        question: "Bisa dipasang di lokasi?",
        answer:
          "Huruf timbul LED kami buat dan pasang langsung di lokasi Anda. Untuk neon box dan papan nama, sebutkan lokasi pemasangannya saat chat.",
      },
    ],
    en: [
      {
        question: "Can you help with the design?",
        answer:
          "Yes. Tell us your idea, then send your logo and examples of designs you like on WhatsApp. Our admin helps get it ready to print.",
      },
      {
        question: "Can I get a formal quotation and an invoice?",
        answer: email
          ? `Yes. For company paperwork, formal quotations and invoices are sent by email from ${email}.`
          : "Yes. For company paperwork, formal quotations and invoices can be sent on WhatsApp.",
      },
      {
        question: "Can you install on site?",
        answer:
          "We make 3D LED letters and install them at your location ourselves. For neon boxes and signboards, tell us where they will go when you chat.",
      },
    ],
    ms: [
      {
        question: "Boleh bantu dengan reka bentuk?",
        answer:
          "Boleh. Ceritakan idea anda, kemudian hantar logo dan contoh reka bentuk yang anda suka melalui WhatsApp. Admin akan membantu menyediakannya hingga sedia untuk dicetak.",
      },
      {
        question: "Boleh minta sebut harga rasmi dan invois?",
        answer: email
          ? `Boleh. Untuk urusan pentadbiran syarikat, sebut harga rasmi dan invois dihantar melalui e-mel ${email}.`
          : "Boleh. Untuk urusan pentadbiran syarikat, sebut harga rasmi dan invois boleh dihantar melalui WhatsApp.",
      },
      {
        question: "Boleh dipasang di lokasi?",
        answer:
          "Huruf timbul LED kami buat dan pasang sendiri di lokasi anda. Untuk neon box dan papan tanda, nyatakan lokasi pemasangannya semasa berbual.",
      },
    ],
    zh: [
      {
        question: "可以帮忙设计吗？",
        answer:
          "可以。告诉我们您的想法，然后通过 WhatsApp 发送标志和您喜欢的设计样例。客服会协助您把设计准备到可以印刷。",
      },
      {
        question: "可以开正式报价单和发票吗？",
        answer: email
          ? `可以。为方便贵公司办理手续，正式报价单和发票会通过邮箱 ${email} 发送。`
          : "可以。为方便贵公司办理手续，正式报价单和发票可以通过 WhatsApp 发送。",
      },
      {
        question: "可以上门安装吗？",
        answer:
          "LED 立体发光字由我们制作并上门安装。灯箱和招牌请在聊天时告诉我们安装地点。",
      },
    ],
    ja: [
      {
        question: "デザインも手伝ってもらえますか？",
        answer:
          "はい。アイデアをお聞かせいただき、ロゴやお好みのデザイン例をWhatsAppで送ってください。担当者が印刷できる状態まで仕上げるお手伝いをします。",
      },
      {
        question: "正式な見積書や請求書は発行できますか？",
        answer: email
          ? `はい。会社でのお手続き用に、正式な見積書と請求書をメール（${email}）でお送りします。`
          : "はい。会社でのお手続き用に、正式な見積書と請求書をWhatsAppでお送りできます。",
      },
      {
        question: "現地での設置もできますか？",
        answer:
          "LED立体文字は当店で製作し、お客様の現地で設置します。電飾看板や看板は、チャットの際に設置場所をお知らせください。",
      },
    ],
    ko: [
      {
        question: "디자인도 도와주실 수 있나요?",
        answer:
          "네. 아이디어를 알려 주시고 로고와 마음에 드는 디자인 예시를 WhatsApp으로 보내 주세요. 담당자가 인쇄할 수 있는 상태까지 준비를 도와드립니다.",
      },
      {
        question: "정식 견적서와 인보이스를 받을 수 있나요?",
        answer: email
          ? `네. 회사 서류 처리를 위해 정식 견적서와 인보이스를 이메일(${email})로 보내 드립니다.`
          : "네. 회사 서류 처리를 위해 정식 견적서와 인보이스를 WhatsApp으로 보내 드릴 수 있습니다.",
      },
      {
        question: "현장 설치도 가능한가요?",
        answer:
          "LED 입체 문자는 저희가 만들어 고객님의 현장에 직접 설치합니다. 라이트박스와 간판은 채팅할 때 설치 장소를 알려 주세요.",
      },
    ],
  }
  return [...GENERAL_FAQ[locale], ...extra[locale]]
}

/**
 * @param locale - Bahasa halaman.
 */
export function HomePage({ locale }: { locale: Locale }) {
  const text = TEXT[locale]
  // Momen musim cetak saat ini + tiga berikutnya (lihat `revalidate` di
  // halaman Beranda).
  const seasons = upcomingSeasons(new Date(), 4)
  const { googleRating, phone } = CONTACT
  const showReviews = TESTIMONIALS.length > 0 || googleRating !== null
  const number = (value: number) => value.toLocaleString(INTL_LOCALE[locale])

  return (
    // `flex-1` membuat <main> mengisi sisa tinggi <body> (lihat `RootDocument`).
    <main className="flex flex-1 flex-col bg-white text-neutral-900">
      {/* 1. Hero + pemesan cepat. */}
      <Hero locale={locale} />

      {/* 2. Janji layanan: jawaban singkat atas keberatan paling umum. */}
      <section
        aria-labelledby="janji-judul"
        className="border-b border-neutral-200"
      >
        <h2 id="janji-judul" className="sr-only">
          {text.whyTitle}
        </h2>
        <ul className="mx-auto grid w-full max-w-6xl gap-x-8 gap-y-6 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          {getPromises(locale).map(({ icon: Icon, title, text: detail }, index) => (
            <li
              key={title}
              className={cn(
                "flex flex-col gap-2.5 border-t-3 pt-4",
                PROMISE_TONES[index]
              )}
            >
              <Icon aria-hidden className="size-6" />
              <div>
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-pretty text-neutral-600">
                  {detail}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* 3. Produk pilihan. Harga & waktu pengerjaan baru tampil setelah
          diisi di `lib/products.ts`. */}
      <section
        aria-labelledby="produk-judul"
        className="bg-neutral-50 py-16 sm:py-24"
      >
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              id="produk-judul"
              eyebrow={text.products.eyebrow}
              title={text.products.title}
              description={text.products.description}
            />
            <Link
              href={PAGES.products[locale]}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-sm font-semibold text-neutral-900 underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-cyan-500/40"
            >
              {text.products.all}
              <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>

          <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {FEATURED_PRODUCTS.map(({ id }) => {
              const product = getProduct(id)
              const title = product.title[locale]

              return (
                <li
                  key={product.id}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-neutral-900">
                    <Image
                      src={product.image}
                      alt={title}
                      fill
                      placeholder="blur"
                      sizes="(min-width: 1152px) 270px, (min-width: 1024px) 23vw, 50vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-4 sm:p-5">
                    <h3 className="font-heading text-lg font-bold">{title}</h3>
                    <p className="mt-1 text-sm text-pretty text-neutral-600">
                      {product.description[locale]}
                    </p>
                    {product.priceFrom && (
                      <p className="mt-2 text-sm text-neutral-700">
                        {text.products.from}{" "}
                        <span className="font-semibold text-neutral-900">
                          {product.priceFrom.amount}
                        </span>
                        {product.priceFrom.unit[locale]}
                      </p>
                    )}
                    {product.leadTime && (
                      <p className="mt-0.5 text-sm text-neutral-500">
                        {text.products.ready(product.leadTime[locale])}
                      </p>
                    )}
                    <a
                      href={whatsappHref(
                        whatsappMessage(locale, (lang) =>
                          TEXT[lang].products.message(product.title[lang])
                        )
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={text.products.askLabel(title)}
                      className="mt-auto inline-flex items-center gap-1.5 self-start rounded-sm pt-4 text-sm font-semibold text-emerald-700 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-emerald-500/40"
                    >
                      <WhatsAppIcon className="size-4" />
                      {text.products.ask}
                    </a>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* 4. Musim cetak (dari Konsep C). */}
      <SeasonCalendar locale={locale} seasons={seasons} />

      {/* 5. Cara pesan. */}
      <section
        aria-labelledby="cara-judul"
        className="relative isolate overflow-hidden bg-neutral-50 py-16 sm:py-24"
      >
        {/* Bercak tinta CMYK di belakang kartu kaca. */}
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-24 -left-24 size-96 rounded-full bg-cyan-400/25 blur-3xl" />
          <div className="absolute top-1/3 left-1/2 size-80 -translate-x-1/2 rounded-full bg-fuchsia-400/20 blur-3xl" />
          <div className="absolute -right-24 -bottom-24 size-96 rounded-full bg-yellow-300/30 blur-3xl" />
        </div>
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <SectionHeading
            id="cara-judul"
            eyebrow={text.steps.eyebrow}
            title={text.steps.title}
            description={text.steps.description}
          />
          <ol className="relative mt-12 grid gap-0 lg:grid-cols-4 lg:gap-5">
            {getOrderSteps(locale).map((step, index, all) => {
              const Icon = STEP_ICONS[index % STEP_ICONS.length]
              const last = index === all.length - 1
              return (
                <li
                  key={step.title}
                  className="group flex gap-4 lg:flex-col lg:gap-5"
                >
                  {/* Rel penghubung: tegak di HP, mendatar di layar lebar. */}
                  <div
                    aria-hidden
                    className="flex flex-col items-center lg:flex-row"
                  >
                    <span
                      className={cn(
                        "relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full font-heading text-lg font-bold shadow-lg ring-4 ring-white/80 transition-transform duration-300 group-hover:scale-110",
                        STEP_TONES[index % STEP_TONES.length]
                      )}
                    >
                      {index + 1}
                    </span>
                    {!last && (
                      <span
                        className={cn(
                          "w-0.5 flex-1 rounded-full bg-linear-to-b opacity-60 lg:ml-3 lg:h-0.5 lg:w-auto lg:bg-linear-to-r",
                          STEP_RAILS[index % STEP_RAILS.length]
                        )}
                      />
                    )}
                  </div>
                  <div
                    className={cn(
                      "relative flex flex-1 flex-col overflow-hidden rounded-3xl border border-white/80 bg-white/60 p-6 shadow-xl shadow-neutral-900/5 ring-1 ring-neutral-900/5 backdrop-blur-xl transition duration-300 group-hover:-translate-y-1 group-hover:bg-white/80 group-hover:shadow-2xl",
                      !last && "mb-6 lg:mb-0"
                    )}
                  >
                    <span
                      aria-hidden
                      className="pointer-events-none absolute -right-2 -bottom-8 font-heading text-[8rem] leading-none font-bold text-neutral-900/[0.04] select-none"
                    >
                      {index + 1}
                    </span>
                    <Icon
                      aria-hidden
                      className={cn(
                        "size-7",
                        STEP_ICON_TONES[index % STEP_ICON_TONES.length]
                      )}
                    />
                    <h3 className="mt-4 font-heading text-lg font-bold text-balance">
                      <span className="sr-only">
                        {text.steps.step(index + 1)}
                      </span>
                      {step.title}
                    </h3>
                    <p className="relative mt-2 text-[0.9375rem] text-pretty text-neutral-600">
                      {step.text}
                    </p>
                  </div>
                </li>
              )
            })}
          </ol>
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-3xl border border-white/80 bg-white/50 p-5 shadow-lg shadow-neutral-900/5 ring-1 ring-neutral-900/5 backdrop-blur-xl sm:flex-row sm:items-center sm:p-6">
            <p className="max-w-xl text-pretty text-neutral-700">
              <span className="font-heading font-bold text-neutral-950">
                {text.location.ready}
              </span>{" "}
              {text.location.readyText}
            </p>
            <a
              href={whatsappHref(
                whatsappMessage(locale, (lang) => TEXT[lang].location.message)
              )}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(whatsappButtonClass, "shrink-0")}
            >
              <WhatsAppIcon className="size-5" />
              {text.location.chat}
            </a>
          </div>
        </div>
      </section>

      {/* 6. Kirim file sendiri (Canva/HP). */}
      <section aria-labelledby="file-judul" className="py-16 sm:py-24">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              id="file-judul"
              eyebrow={text.files.eyebrow}
              title={text.files.title}
              description={text.files.description}
            />
            <ul
              aria-label={text.files.formatsLabel}
              className="mt-6 flex flex-wrap gap-2"
            >
              {[...FILE_FORMATS, text.files.drive].map((format) => (
                <li
                  key={format}
                  className="rounded-full border border-neutral-300 bg-white px-3 py-1 font-mono text-[0.8125rem] text-neutral-700"
                >
                  {format}
                </li>
              ))}
            </ul>
            <p className="mt-7 font-semibold">{text.files.checkTitle}</p>
            <ul className="mt-3 flex flex-col gap-3">
              {text.files.tips.map((tip) => (
                <li key={tip} className="flex items-start gap-3">
                  <CircleCheck
                    aria-hidden
                    className="mt-0.5 size-5 shrink-0 text-emerald-600"
                  />
                  <span className="text-pretty text-neutral-700">{tip}</span>
                </li>
              ))}
            </ul>
            <a
              href={whatsappHref(
                whatsappMessage(locale, (lang) => TEXT[lang].files.message)
              )}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(whatsappButtonClass, "mt-8")}
            >
              <WhatsAppIcon className="size-5" />
              {text.files.send}
            </a>
          </div>

          <FileTipsCard locale={locale} />
        </div>
      </section>

      {/* 7. Hasil kerja nyata. Latar gelap agar foto lebih menonjol. */}
      <section
        aria-labelledby="karya-judul"
        className="dark bg-neutral-950 py-16 text-foreground sm:py-24"
      >
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <SectionHeading
            id="karya-judul"
            eyebrow={text.works.eyebrow}
            title={text.works.title}
            description={text.works.description}
            dark
          />
          {/* Mulai `lg`: foto pertama 2 × 2, sisanya mengisi kolom kanan,
              dan satu kotak tautan katalog menutup grid. */}
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
            {WORKS.map((work, index) => (
              <li
                key={work.product}
                className={cn(
                  "group relative overflow-hidden rounded-3xl border border-white/10",
                  index === 0
                    ? "aspect-video sm:col-span-2 lg:row-span-2 lg:aspect-auto"
                    : "aspect-[4/3]"
                )}
              >
                <Image
                  src={work.image ?? getProduct(work.product).image}
                  alt={work.alt[locale]}
                  fill
                  placeholder="blur"
                  sizes={
                    index === 0
                      ? "(min-width: 1024px) 560px, 100vw"
                      : "(min-width: 1024px) 270px, (min-width: 640px) 50vw, 100vw"
                  }
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
                />
                <Link
                  href={workHref(work, locale)}
                  className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-black/85 via-black/30 to-transparent p-5 outline-none focus-visible:ring-3 focus-visible:ring-white/60 focus-visible:ring-inset"
                >
                  <span className="font-heading text-lg font-bold text-white">
                    {work.title[locale]}
                  </span>
                  <span className="text-sm text-white/75">
                    {work.detail[locale]}
                  </span>
                </Link>
              </li>
            ))}
            <li className="flex flex-col justify-between gap-6 rounded-3xl border border-white/10 bg-white/5 p-6">
              <p className="font-heading text-lg font-bold text-pretty">
                {text.works.count(PRODUCTS.length)}
              </p>
              <Link
                href={PAGES.products[locale]}
                className="inline-flex items-center gap-1.5 self-start rounded-sm font-semibold underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-white/50"
              >
                {text.works.catalog}
                <ArrowRight aria-hidden className="size-4" />
              </Link>
            </li>
          </ul>
        </div>
      </section>

      {/* 8. Siap jadi rekanan (dari Konsep B). */}
      <PartnerSection locale={locale} />

      {/* 9. Kata pelanggan. Tampil setelah testimoni (`lib/testimonials.ts`)
          atau rating Google (`lib/contact.ts`) diisi. */}
      {showReviews && (
        <section
          aria-labelledby="ulasan-judul"
          className="bg-neutral-50 py-16 sm:py-24"
        >
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeading
                id="ulasan-judul"
                eyebrow={text.reviews.eyebrow}
                title={text.reviews.title}
              />
              {googleRating && (
                <a
                  href={googleRating.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 rounded-3xl border border-neutral-200 bg-white px-6 py-5 transition-colors outline-none hover:border-neutral-300 focus-visible:ring-3 focus-visible:ring-cyan-500/40"
                >
                  <span className="flex items-center gap-3">
                    <span className="font-heading text-4xl font-bold">
                      {number(googleRating.value)}
                    </span>
                    <Star
                      aria-hidden
                      className="size-6 fill-yellow-400 text-yellow-400"
                    />
                  </span>
                  <span className="mt-1 block text-sm text-neutral-600">
                    {text.reviews.count(number(googleRating.count))}
                  </span>
                </a>
              )}
            </div>

            {TESTIMONIALS.length > 0 && (
              <ul className="mt-10 grid gap-4 md:grid-cols-3">
                {TESTIMONIALS.map((item) => (
                  <li
                    key={`${item.name}-${item.quote}`}
                    className="flex flex-col rounded-3xl border border-neutral-200 bg-white p-6"
                  >
                    <Quote aria-hidden className="size-7 text-fuchsia-500" />
                    {/* Kutipan tampil dalam bahasa aslinya. */}
                    <blockquote
                      lang={HTML_LANG[item.quoteLang ?? "id"]}
                      className="mt-4 flex-1 text-pretty text-neutral-800"
                    >
                      “{item.quote}”
                    </blockquote>
                    <p className="mt-6 text-sm">
                      <span className="font-semibold">{item.name}</span>
                      <span className="block text-neutral-500">
                        {[item.role[locale], item.product?.[locale]]
                          .filter(Boolean)
                          .join(" · ")}
                      </span>
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}

      {/* 10. Tanya jawab. */}
      <section
        aria-labelledby="faq-judul"
        className={cn("py-16 sm:py-24", !showReviews && "bg-neutral-50")}
      >
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <SectionHeading
            id="faq-judul"
            eyebrow={text.faq.eyebrow}
            title={text.faq.title}
            description={text.faq.description}
          />
          <div className="divide-y divide-neutral-200 rounded-3xl border border-neutral-200 bg-white px-6">
            {getFaq(locale).map(({ question, answer }, index) => (
              // `<details>` bawaan browser: bisa dibuka-tutup tanpa JavaScript.
              <details key={question} open={index === 0} className="group">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-lg py-4 font-semibold outline-none focus-visible:ring-3 focus-visible:ring-cyan-500/40 [&::-webkit-details-marker]:hidden">
                  {question}
                  <ChevronDown
                    aria-hidden
                    className="size-5 shrink-0 text-neutral-500 transition-transform group-open:rotate-180 motion-reduce:transition-none"
                  />
                </summary>
                <p className="pr-8 pb-5 text-[0.9375rem] text-pretty text-neutral-600">
                  {answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Lokasi, jam buka & ajakan chat. Latar gelap: komponen peta dan
          jam buka dari halaman Kontak dirancang untuk latar gelap. */}
      <section
        id={LOCATION_ID[locale]}
        aria-labelledby="lokasi-judul"
        className="dark relative isolate scroll-mt-28 overflow-clip bg-neutral-950 py-16 text-foreground sm:py-24"
      >
        <div
          aria-hidden
          className="absolute -top-40 left-[6%] -z-10 size-[30rem] rounded-full bg-cyan-500/15 blur-3xl"
        />
        <div
          aria-hidden
          className="absolute -right-24 bottom-0 -z-10 size-[28rem] rounded-full bg-fuchsia-500/10 blur-3xl"
        />
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <SectionHeading
            id="lokasi-judul"
            eyebrow={text.location.eyebrow}
            title={text.location.title}
            description={text.location.description(CONTACT.area ?? "Tangerang")}
            dark
          />
          <div className="mt-10 grid gap-4 lg:grid-cols-[1.5fr_1fr]">
            <MapCard />
            <div className="flex flex-col gap-4">
              <article className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-md">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-heading text-xl font-bold">
                    {text.location.hours}
                  </h3>
                  <OpenStatus compact />
                </div>
                <OpeningHoursTable className="mt-2" />
              </article>
              <article className="flex flex-1 flex-col rounded-3xl border border-[#25D366]/25 bg-[#25D366]/5 p-6">
                <h3 className="font-heading text-xl font-bold">
                  {text.location.ready}
                </h3>
                <p className="mt-2 text-pretty text-muted-foreground">
                  {text.location.readyText}
                </p>
                <div className="mt-auto flex flex-wrap gap-2 pt-6">
                  <a
                    href={whatsappHref(
                      whatsappMessage(locale, (lang) => TEXT[lang].location.message)
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={whatsappButtonClass}
                  >
                    <WhatsAppIcon className="size-5" />
                    {text.location.chat}
                  </a>
                  {phone && (
                    <a href={phoneHref(phone)} className={ghostButtonClass}>
                      <Phone aria-hidden />
                      {text.location.call}
                    </a>
                  )}
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

/** Teks contoh pengecekan file. */
const FILE_CHECK = localized({
  id: {
    eyebrow: "Contoh pengecekan",
    file: "spanduk-promo.pdf",
    product: "Spanduk 3 × 1 m",
    ok: "Sesuai: ",
    fix: "Perlu diperbaiki: ",
    rows: [
      {
        ok: true,
        label: "Ukuran",
        text: "Desain 300 × 100 cm, sama dengan ukuran pesanan",
      },
      {
        ok: true,
        label: "Resolusi",
        text: "Logo tetap tajam dilihat dari jarak 2 meter",
      },
      {
        ok: false,
        label: "Tepi potong",
        text: "Nomor WhatsApp terlalu dekat tepi: geser ±3 cm ke dalam",
      },
      {
        ok: true,
        label: "Warna",
        text: "Merah di layar tampak sedikit lebih gelap saat dicetak",
      },
    ],
    caption:
      "Ragu dengan file Anda? Kirim saja, admin kami bantu cek sebelum dicetak.",
  },
  en: {
    eyebrow: "Example check",
    file: "promo-banner.pdf",
    product: "Banner 3 × 1 m",
    ok: "OK: ",
    fix: "Needs fixing: ",
    rows: [
      {
        ok: true,
        label: "Size",
        text: "Design is 300 × 100 cm, the same as the order",
      },
      {
        ok: true,
        label: "Resolution",
        text: "The logo stays sharp seen from 2 metres away",
      },
      {
        ok: false,
        label: "Trim edge",
        text: "The WhatsApp number is too close to the edge: move it ±3 cm inwards",
      },
      {
        ok: true,
        label: "Colour",
        text: "The red on screen prints slightly darker",
      },
    ],
    caption:
      "Not sure about your file? Send it anyway, and our admin will check it before printing.",
  },
  ms: {
    eyebrow: "Contoh semakan",
    file: "kain-rentang-promosi.pdf",
    product: "Kain rentang 3 × 1 m",
    ok: "Sesuai: ",
    fix: "Perlu dibaiki: ",
    rows: [
      {
        ok: true,
        label: "Saiz",
        text: "Reka bentuk 300 × 100 cm, sama dengan saiz tempahan",
      },
      {
        ok: true,
        label: "Resolusi",
        text: "Logo tetap tajam dilihat dari jarak 2 meter",
      },
      {
        ok: false,
        label: "Tepi potong",
        text: "Nombor WhatsApp terlalu dekat dengan tepi: alihkan ±3 cm ke dalam",
      },
      {
        ok: true,
        label: "Warna",
        text: "Merah di skrin kelihatan sedikit lebih gelap apabila dicetak",
      },
    ],
    caption:
      "Ragu-ragu dengan fail anda? Hantar sahaja, admin kami akan membantu menyemaknya sebelum dicetak.",
  },
  zh: {
    eyebrow: "检查示例",
    file: "promo-banner.pdf",
    product: "横幅 3 × 1 m",
    ok: "合格：",
    fix: "需要修改：",
    rows: [
      { ok: true, label: "尺寸", text: "设计为 300 × 100 cm，与订单尺寸一致" },
      { ok: true, label: "分辨率", text: "从 2 米外看，标志依然清晰" },
      {
        ok: false,
        label: "裁切边",
        text: "WhatsApp 号码离边缘太近：向内移动约 3 cm",
      },
      { ok: true, label: "颜色", text: "屏幕上的红色印出来会稍深一些" },
    ],
    caption: "不确定文件是否合适？直接发来，客服会在印刷前帮您检查。",
  },
  ja: {
    eyebrow: "チェック例",
    file: "promo-banner.pdf",
    product: "横断幕 3 × 1 m",
    ok: "OK：",
    fix: "要修正：",
    rows: [
      {
        ok: true,
        label: "サイズ",
        text: "デザインは300 × 100 cmで、注文サイズと同じ",
      },
      { ok: true, label: "解像度", text: "2メートル離れて見てもロゴが鮮明" },
      {
        ok: false,
        label: "断裁位置",
        text: "WhatsApp番号が端に近すぎるため、約3 cm内側へ移動",
      },
      { ok: true, label: "色", text: "画面の赤は、印刷すると少し暗めになる" },
    ],
    caption:
      "データに不安がある場合も、そのままお送りください。印刷前に担当者が確認します。",
  },
  ko: {
    eyebrow: "확인 예시",
    file: "promo-banner.pdf",
    product: "현수막 3 × 1 m",
    ok: "적합: ",
    fix: "수정 필요: ",
    rows: [
      {
        ok: true,
        label: "크기",
        text: "디자인 300 × 100 cm로 주문 크기와 같음",
      },
      { ok: true, label: "해상도", text: "2미터 떨어져서 봐도 로고가 선명함" },
      {
        ok: false,
        label: "재단선",
        text: "WhatsApp 번호가 가장자리에 너무 가까움: 안쪽으로 약 3 cm 이동",
      },
      { ok: true, label: "색상", text: "화면의 빨간색이 인쇄하면 조금 더 어둡게 나옴" },
    ],
    caption:
      "파일이 괜찮은지 모르겠다면 그냥 보내 주세요. 인쇄 전에 담당자가 확인해 드립니다.",
  },
})

/**
 * Contoh pengecekan file untuk pesanan spanduk 3 × 1 m: menggambarkan saran
 * di sebelahnya, bukan data pesanan nyata.
 */
function FileTipsCard({ locale }: { locale: Locale }) {
  const text = FILE_CHECK[locale]
  const rows: { ok: boolean; label: string; text: ReactNode }[] = text.rows

  return (
    <figure className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-xl shadow-neutral-900/5 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-dashed border-neutral-300 pb-5">
        <div>
          <p className="font-mono text-xs tracking-widest text-neutral-500 uppercase">
            {text.eyebrow}
          </p>
          <p className="mt-1 font-heading text-lg font-bold">{text.file}</p>
        </div>
        <span className="rounded-full bg-neutral-100 px-3 py-1 text-sm font-medium text-neutral-700">
          {text.product}
        </span>
      </div>
      <ul className="divide-y divide-neutral-100">
        {rows.map((row) => (
          <li key={row.label} className="flex items-start gap-3 py-4">
            {row.ok ? (
              <CircleCheck
                aria-hidden
                className="mt-0.5 size-5 shrink-0 text-emerald-600"
              />
            ) : (
              <TriangleAlert
                aria-hidden
                className="mt-0.5 size-5 shrink-0 text-amber-500"
              />
            )}
            <span className="text-[0.9375rem]">
              <span className="sr-only">{row.ok ? text.ok : text.fix}</span>
              <span className="font-semibold">{row.label}</span>
              <span className="block text-pretty text-neutral-600">
                {row.text}
              </span>
            </span>
          </li>
        ))}
      </ul>
      <figcaption className="mt-2 rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-pretty text-emerald-900">
        {text.caption}
      </figcaption>
    </figure>
  )
}

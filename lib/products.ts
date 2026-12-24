/**
 * Katalog produk Mia Printing — satu-satunya sumber daftar produk situs.
 *
 * Dipakai halaman Produk (galeri masonry per lini, lewat `ProductGallery`)
 * dan Beranda (produk pilihan + pemesan cepat), sehingga nama, deskripsi,
 * dan foto produk selalu sama di kedua halaman. Nama dan deskripsi ditulis
 * dalam setiap bahasa situs (`{ id, en, ms, zh, ja, ko }`).
 */
import type { StaticImageData } from "next/image"

import type { Localized } from "@/lib/i18n"
import type { ServiceLineId } from "@/lib/service-lines"
// Satu file gambar per produk. Sebagian besar masih placeholder (bertuliskan
// "CONTOH · rasio"); yang sudah foto asli: `kaos.webp`, `stiker.webp`, dan
// semua produk Reklame kecuali `billboard.webp`. `paper-bag.webp` ilustrasi
// buatan AI (lihat `ai` di bawah). Untuk mengganti placeholder
// dengan foto asli, cukup timpa file dengan nama yang sama (lebar 1200px).
// Rasio di placeholder adalah saran rasio foto pengganti agar susunan masonry
// di halaman Produk tetap seimbang; foto yang rasionya berbeda bisa
// diimbangi dengan mengubah urutan produk di bawah.
import baliho from "@/public/produk/baliho.webp"
import billboard from "@/public/produk/billboard.webp"
import brosur from "@/public/produk/brosur.webp"
import buku from "@/public/produk/buku.webp"
import companyProfile from "@/public/produk/company-profile.webp"
import flyer from "@/public/produk/flyer.webp"
import hurufTimbul from "@/public/produk/huruf-timbul.webp"
import hurufTimbulToko from "@/public/produk/huruf-timbul-toko.webp"
import kalender from "@/public/produk/kalender.webp"
import kaos from "@/public/produk/kaos.webp"
import kartuNama from "@/public/produk/kartu-nama.webp"
import kemasan from "@/public/produk/kemasan.webp"
import label from "@/public/produk/label.webp"
import merchandise from "@/public/produk/merchandise.webp"
import neonBox from "@/public/produk/neon-box.webp"
import papanNama from "@/public/produk/papan-nama.webp"
import paperBag from "@/public/produk/paper-bag.webp"
import poleSign from "@/public/produk/pole-sign.webp"
import rollUpBanner from "@/public/produk/roll-up-banner.webp"
import seragam from "@/public/produk/seragam.webp"
import spanduk from "@/public/produk/spanduk.webp"
import stiker from "@/public/produk/stiker.webp"
import totebag from "@/public/produk/totebag.webp"
import xBanner from "@/public/produk/x-banner.webp"

/** Satu produk di katalog. */
export type Product = {
  /** Kunci unik produk, sama dengan nama file fotonya di `public/produk/`. */
  id: string
  /** Gambar hasil import statis (ukuran & blur placeholder dibaca otomatis). */
  image: StaticImageData
  /** Lini layanan yang mengerjakannya; menentukan bagiannya di halaman Produk. */
  line: ServiceLineId
  /** Nama produk; juga dipakai sebagai teks `alt` gambar. */
  title: Localized
  /** Deskripsi singkat satu kalimat. */
  description: Localized
  /**
   * Slug artikel (bahasa Indonesia) tentang produk ini di `lib/articles.ts`
   * (opsional). Bila ada, kartunya di halaman Produk menampilkan link ke
   * artikelnya, dalam bahasa halaman bila terjemahannya sudah ada.
   */
  article?: string
  /**
   * Harga mulai dari untuk ukuran & bahan standar, mis.
   * `{ amount: "Rp25.000", unit: { id: "/m²", en: "/m²" } }`. Selama kosong,
   * Beranda hanya menampilkan tombol "Tanya harga". Isi hanya dengan harga
   * yang berlaku.
   */
  priceFrom?: { amount: string; unit: Localized }
  /**
   * Perkiraan waktu pengerjaan, mis.
   * `{ id: "1–2 hari kerja", en: "1–2 working days" }`. Kosong = tidak tampil.
   */
  leadTime?: Localized
  /**
   * `true` bila gambarnya ilustrasi buatan AI, bukan foto hasil kerja.
   * Kartunya diberi label "Ilustrasi AI".
   */
  ai?: boolean
}

/**
 * Daftar produk, dikelompokkan per lini. Di dalam satu lini, urutannya
 * mengikuti aliran kolom masonry halaman Produk (atas ke bawah, lalu pindah
 * kolom) dan diatur agar tinggi kedua kolom sedekat mungkin. Rasio foto asli
 * tidak dipotong, jadi selisih tinggi kecil di ujung kolom masih wajar.
 */
export const PRODUCTS: Product[] = [
  // Digital printing. Kolom kiri: 4:3 + 4:5 + 2:3; kanan: 2:3 + foto Cutting
  // Sticker (±4:3) + 1:1.
  {
    id: "spanduk",
    image: spanduk,
    line: "digital-printing",
    title: {
      id: "Spanduk",
      en: "Banners",
      ms: "Kain rentang",
      zh: "横幅",
      ja: "横断幕",
      ko: "현수막",
    },
    description: {
      id: "Promosi acara, toko, dan kampanye dalam ukuran besar.",
      en: "Large-format promotion for events, shops and campaigns.",
      ms: "Promosi bersaiz besar untuk acara, kedai dan kempen.",
      zh: "大尺寸宣传横幅，适用于活动、店铺和推广。",
      ja: "イベントや店舗、キャンペーンの告知に使う大判の横断幕。",
      ko: "행사, 매장, 캠페인 홍보용 대형 현수막.",
    },
  },
  {
    id: "baliho",
    image: baliho,
    line: "digital-printing",
    title: {
      id: "Baliho",
      en: "Roadside banners",
      ms: "Papan iklan tepi jalan",
      zh: "路边大型广告",
      ja: "ロードサイド看板",
      ko: "도로변 대형 현수막",
    },
    description: {
      id: "Cetak ukuran besar untuk kampanye dan reklame di jalan.",
      en: "Large prints for campaigns and advertising by the road.",
      ms: "Cetakan besar untuk kempen dan iklan di tepi jalan.",
      zh: "用于宣传活动和路边广告的大幅印刷品。",
      ja: "キャンペーンや道路沿いの広告に使う大判プリント。",
      ko: "캠페인과 도로변 광고를 위한 대형 출력물.",
    },
  },
  {
    id: "x-banner",
    image: xBanner,
    line: "digital-printing",
    title: {
      id: "X-Banner",
      en: "X-banners",
      ms: "X-Banner",
      zh: "X展架",
      ja: "Xバナー",
      ko: "X배너",
    },
    description: {
      id: "Banner portabel berangka X untuk pameran dan depan toko.",
      en: "Portable banners on an X-shaped stand, for exhibitions and shopfronts.",
      ms: "Banner mudah alih berangka X untuk pameran dan depan kedai.",
      zh: "X形支架的便携展架，适合展会和店门口。",
      ja: "X字型スタンドで立てる持ち運び可能なバナー。展示会や店頭に。",
      ko: "X자형 거치대에 세우는 휴대용 배너로, 전시회와 매장 앞에 좋습니다.",
    },
  },
  {
    id: "roll-up-banner",
    image: rollUpBanner,
    line: "digital-printing",
    title: {
      id: "Roll Up Banner",
      en: "Roll-up banners",
      ms: "Banner gulung",
      zh: "易拉宝",
      ja: "ロールアップバナー",
      ko: "롤업 배너",
    },
    description: {
      id: "Banner gulung yang praktis dibawa dan cepat dipasang.",
      en: "Banners that roll up, easy to carry and quick to set up.",
      ms: "Banner yang boleh digulung, mudah dibawa dan cepat dipasang.",
      zh: "可卷收的展示架，携带方便，安装快捷。",
      ja: "巻き取り式のバナー。持ち運びやすく、すぐに設置できます。",
      ko: "말아서 보관하는 배너로, 들고 다니기 쉽고 빨리 설치할 수 있습니다.",
    },
  },
  {
    id: "stiker",
    image: stiker,
    line: "digital-printing",
    title: {
      id: "Cutting Sticker",
      en: "Cutting stickers",
      ms: "Cutting sticker",
      zh: "刻字贴纸",
      ja: "カッティングステッカー",
      ko: "커팅 스티커",
    },
    description: {
      id: "Stiker warna yang dipotong mesin untuk rambu K3, kaca, dan kendaraan.",
      en: "Colour stickers cut by machine, for K3 safety signs, glass and vehicles.",
      ms: "Pelekat warna yang dipotong mesin untuk papan tanda keselamatan K3, kaca dan kenderaan.",
      zh: "用机器切割的彩色贴纸，用于 K3 安全标识、玻璃和车辆。",
      ja: "機械でカットした色付きのステッカー。安全標識(K3)、ガラス、車両に。",
      ko: "기계로 재단한 컬러 스티커로, K3 안전 표지, 유리, 차량에 사용합니다.",
    },
    article: "jasa-cutting-sticker-tangerang",
  },
  {
    id: "label",
    image: label,
    line: "digital-printing",
    title: {
      id: "Label",
      en: "Labels",
      ms: "Label",
      zh: "标签",
      ja: "ラベル",
      ko: "라벨",
    },
    description: {
      id: "Label produk untuk kemasan, botol, dan toples.",
      en: "Product labels for packaging, bottles and jars.",
      ms: "Label produk untuk pembungkusan, botol dan balang.",
      zh: "用于包装、瓶子和罐子的产品标签。",
      ja: "パッケージ、ボトル、瓶に貼る商品ラベル。",
      ko: "포장, 병, 유리병에 붙이는 제품 라벨.",
    },
  },
  // Offset. Kolom kiri: 3:4 + 4:5 + 3:2 + 4:5; kanan: 1:1 + 2:3 + 3:2 + 3:4.
  {
    id: "brosur",
    image: brosur,
    line: "offset",
    title: {
      id: "Brosur",
      en: "Brochures",
      ms: "Brosur",
      zh: "宣传册",
      ja: "パンフレット",
      ko: "브로슈어",
    },
    description: {
      id: "Brosur lipat untuk memperkenalkan produk dan layanan.",
      en: "Folded brochures to introduce your products and services.",
      ms: "Brosur berlipat untuk memperkenalkan produk dan perkhidmatan anda.",
      zh: "折页宣传册，用于介绍您的产品和服务。",
      ja: "商品やサービスを紹介する折りパンフレット。",
      ko: "제품과 서비스를 소개하는 접지 브로슈어.",
    },
  },
  {
    id: "flyer",
    image: flyer,
    line: "offset",
    title: {
      id: "Flyer",
      en: "Flyers",
      ms: "Risalah",
      zh: "传单",
      ja: "チラシ",
      ko: "전단지",
    },
    description: {
      id: "Selebaran promosi untuk dibagikan dalam jumlah besar.",
      en: "Promotional leaflets to hand out in large numbers.",
      ms: "Risalah promosi untuk diedarkan dalam jumlah besar.",
      zh: "大量派发的宣传单页。",
      ja: "大量に配布する販促用のチラシ。",
      ko: "대량으로 배포하는 홍보용 전단지.",
    },
  },
  {
    id: "kartu-nama",
    image: kartuNama,
    line: "offset",
    title: {
      id: "Kartu Nama",
      en: "Business cards",
      ms: "Kad nama",
      zh: "名片",
      ja: "名刺",
      ko: "명함",
    },
    description: {
      id: "Pilihan kertas dan finishing untuk kartu nama karyawan.",
      en: "A choice of paper and finishes for staff business cards.",
      ms: "Pilihan kertas dan kemasan untuk kad nama kakitangan.",
      zh: "员工名片，可选多种纸张和后期工艺。",
      ja: "社員の名刺に。用紙と加工を選べます。",
      ko: "직원 명함용으로 용지와 후가공을 고를 수 있습니다.",
    },
  },
  {
    id: "kalender",
    image: kalender,
    line: "offset",
    title: {
      id: "Kalender",
      en: "Calendars",
      ms: "Kalendar",
      zh: "日历",
      ja: "カレンダー",
      ko: "달력",
    },
    description: {
      id: "Kalender dinding dan meja untuk hadiah klien.",
      en: "Wall and desk calendars as gifts for clients.",
      ms: "Kalendar dinding dan meja sebagai hadiah untuk pelanggan.",
      zh: "挂历和台历，适合送给客户。",
      ja: "取引先への贈り物に、壁掛けカレンダーと卓上カレンダー。",
      ko: "고객 선물용 벽걸이 달력과 탁상 달력.",
    },
  },
  {
    id: "kemasan",
    image: kemasan,
    line: "offset",
    title: {
      id: "Kemasan",
      en: "Packaging",
      ms: "Pembungkusan",
      zh: "包装盒",
      ja: "パッケージ",
      ko: "패키지",
    },
    description: {
      id: "Box produk dengan logo dan desain brand Anda.",
      en: "Product boxes with your logo and brand design.",
      ms: "Kotak produk dengan logo dan reka bentuk jenama anda.",
      zh: "印有您的标志和品牌设计的产品包装盒。",
      ja: "ロゴやブランドデザインを入れた商品箱。",
      ko: "로고와 브랜드 디자인을 넣은 제품 상자.",
    },
  },
  {
    id: "paper-bag",
    image: paperBag,
    ai: true,
    line: "offset",
    title: {
      id: "Paper Bag",
      en: "Paper bags",
      ms: "Beg kertas",
      zh: "纸袋",
      ja: "紙袋",
      ko: "종이 쇼핑백",
    },
    description: {
      id: "Tas kertas berlogo untuk klinik, toko, dan acara.",
      en: "Paper bags with your logo, for clinics, shops and events.",
      ms: "Beg kertas berlogo untuk klinik, kedai dan acara.",
      zh: "印有标志的纸袋，适合诊所、店铺和活动。",
      ja: "ロゴ入りの紙袋。クリニックや店舗、イベントに。",
      ko: "클리닉, 매장, 행사용 로고 인쇄 종이 쇼핑백.",
    },
    article: "cetak-paper-bag-tangerang",
  },
  {
    id: "buku",
    image: buku,
    line: "offset",
    title: {
      id: "Buku",
      en: "Books",
      ms: "Buku",
      zh: "书籍",
      ja: "書籍・冊子",
      ko: "책자",
    },
    description: {
      id: "Buku dan katalog dengan hasil cetak yang rapi.",
      en: "Books and catalogues, neatly printed.",
      ms: "Buku dan katalog dengan hasil cetakan yang kemas.",
      zh: "书籍和产品目录，印刷整洁。",
      ja: "書籍やカタログを、きれいに印刷します。",
      ko: "깔끔하게 인쇄한 책과 카탈로그.",
    },
  },
  {
    id: "company-profile",
    image: companyProfile,
    line: "offset",
    title: {
      id: "Company Profile",
      en: "Company profiles",
      ms: "Profil syarikat",
      zh: "企业画册",
      ja: "会社案内",
      ko: "회사 소개서",
    },
    description: {
      id: "Company profile untuk memperkenalkan perusahaan Anda.",
      en: "Company profiles to introduce your business.",
      ms: "Profil syarikat untuk memperkenalkan perniagaan anda.",
      zh: "用于介绍贵公司的企业画册。",
      ja: "御社を紹介する会社案内。",
      ko: "회사를 소개하는 회사 소개서.",
    },
  },
  // Sablon. Kolom kiri: foto Kaos (±1:1) + 1:1; kanan: 4:3 + 2:3.
  {
    id: "kaos",
    image: kaos,
    line: "sablon",
    title: {
      id: "Kaos",
      en: "T-shirts",
      ms: "Baju-T",
      zh: "T恤",
      ja: "Tシャツ",
      ko: "티셔츠",
    },
    description: {
      id: "Sablon kaos untuk komunitas dan acara.",
      en: "Screen-printed T-shirts for communities and events.",
      ms: "Baju-T bercetak skrin untuk komuniti dan acara.",
      zh: "为社团和活动定制的丝网印刷 T 恤。",
      ja: "サークルやイベント向けのシルクスクリーンプリントTシャツ。",
      ko: "동호회와 행사를 위한 실크스크린 인쇄 티셔츠.",
    },
  },
  {
    id: "seragam",
    image: seragam,
    line: "sablon",
    title: {
      id: "Seragam",
      en: "Uniforms",
      ms: "Pakaian seragam",
      zh: "制服",
      ja: "ユニフォーム",
      ko: "유니폼",
    },
    description: {
      id: "Seragam kantor dan komunitas dengan logo Anda.",
      en: "Office and community uniforms with your logo.",
      ms: "Pakaian seragam pejabat dan komuniti dengan logo anda.",
      zh: "印有您标志的办公室和团体制服。",
      ja: "ロゴ入りの会社・団体のユニフォーム。",
      ko: "로고를 넣은 회사·단체 유니폼.",
    },
  },
  {
    id: "totebag",
    image: totebag,
    line: "sablon",
    title: {
      id: "Totebag",
      en: "Tote bags",
      ms: "Beg tote",
      zh: "帆布袋",
      ja: "トートバッグ",
      ko: "에코백",
    },
    description: {
      id: "Totebag kain dengan sablon desain Anda sendiri.",
      en: "Fabric tote bags, screen-printed with your own design.",
      ms: "Beg tote kain dengan cetakan skrin reka bentuk anda sendiri.",
      zh: "印上您自己设计的布质手提袋。",
      ja: "オリジナルデザインをシルクスクリーンで印刷した布製トートバッグ。",
      ko: "직접 만든 디자인을 실크스크린으로 인쇄한 천 가방.",
    },
  },
  {
    id: "merchandise",
    image: merchandise,
    line: "sablon",
    title: {
      id: "Merchandise",
      en: "Merchandise",
      ms: "Cenderamata",
      zh: "定制礼品",
      ja: "ノベルティグッズ",
      ko: "판촉물",
    },
    description: {
      id: "Souvenir berlogo untuk acara dan hadiah klien.",
      en: "Souvenirs with your logo, for events and client gifts.",
      ms: "Cenderamata berlogo untuk acara dan hadiah pelanggan.",
      zh: "印有标志的纪念品，适合活动和客户礼品。",
      ja: "イベントや取引先への贈り物に、ロゴ入りの記念品。",
      ko: "행사와 고객 선물용 로고 기념품.",
    },
  },
  // Reklame. Kolom kiri: foto Neon Box (±11:8) + Huruf Timbul (16:9) + Huruf
  // Timbul Toko (9:16); kanan: foto Papan Nama (4:3) + Pole Sign (3:4) +
  // 4:3. Billboard sengaja terakhir karena masih placeholder.
  {
    id: "neon-box",
    image: neonBox,
    line: "reklame",
    title: {
      id: "Neon Box",
      en: "Neon box",
      ms: "Neon box",
      zh: "灯箱",
      ja: "電飾看板",
      ko: "라이트박스 간판",
    },
    description: {
      id: "Papan nama menyala yang tetap terlihat di malam hari.",
      en: "A lit signboard that stays visible at night.",
      ms: "Papan tanda bercahaya yang tetap kelihatan pada waktu malam.",
      zh: "夜间也清晰可见的发光招牌。",
      ja: "夜でも目立つ光る看板。",
      ko: "밤에도 잘 보이는 조명 간판.",
    },
  },
  {
    id: "huruf-timbul",
    image: hurufTimbul,
    line: "reklame",
    title: {
      id: "Huruf Timbul",
      en: "3D letters",
      ms: "Huruf timbul",
      zh: "立体发光字",
      ja: "立体文字",
      ko: "입체 문자",
    },
    description: {
      id: "Huruf akrilik berlampu LED untuk logo di dalam kantor.",
      en: "Acrylic letters with LED lights, for logos inside offices.",
      ms: "Huruf akrilik berlampu LED untuk logo di dalam pejabat.",
      zh: "带 LED 灯的亚克力字，用于办公室内的标志。",
      ja: "LEDで光るアクリル文字。オフィス内のロゴに。",
      ko: "LED 조명을 넣은 아크릴 문자로, 사무실 안 로고에 사용합니다.",
    },
    article: "jasa-huruf-timbul-led-tangerang",
  },
  {
    id: "huruf-timbul-toko",
    image: hurufTimbulToko,
    line: "reklame",
    title: {
      id: "Huruf Timbul Toko",
      en: "Shopfront 3D letters",
      ms: "Huruf timbul kedai",
      zh: "店面立体发光字",
      ja: "店舗用立体文字",
      ko: "매장용 입체 문자",
    },
    description: {
      id: "Huruf akrilik dan galvanis berlampu LED untuk fasad toko.",
      en: "Acrylic and galvanised letters with LED lights, for shop facades.",
      ms: "Huruf akrilik dan tergalvani berlampu LED untuk fasad kedai.",
      zh: "亚克力面板配镀锌侧板的 LED 发光字，用于店铺门面。",
      ja: "アクリルと亜鉛めっき鋼板で作るLED文字。店舗の外壁に。",
      ko: "아크릴과 아연도금 강판으로 만든 LED 문자로, 매장 외벽에 사용합니다.",
    },
    article: "jasa-papan-nama-toko-tangerang",
  },
  {
    id: "papan-nama",
    image: papanNama,
    line: "reklame",
    title: {
      id: "Papan Nama",
      en: "Signboards",
      ms: "Papan tanda",
      zh: "招牌",
      ja: "看板",
      ko: "간판",
    },
    description: {
      id: "Papan nama usaha untuk depan toko dan kantor.",
      en: "Business signboards for shopfronts and offices.",
      ms: "Papan tanda perniagaan untuk depan kedai dan pejabat.",
      zh: "用于店面和办公室的商业招牌。",
      ja: "店頭やオフィス向けの看板。",
      ko: "매장과 사무실을 위한 업체 간판.",
    },
    article: "jasa-papan-nama-toko-tangerang",
  },
  {
    id: "pole-sign",
    image: poleSign,
    line: "reklame",
    title: {
      id: "Pole Sign",
      en: "Pole signs",
      ms: "Pole sign",
      zh: "立柱招牌",
      ja: "ポールサイン",
      ko: "폴사인",
    },
    description: {
      id: "Papan nama di atas tiang. Huruf, papan, dan tiangnya kami buat.",
      en: "A signboard on top of a pole. We make the letters, the board and the pole.",
      ms: "Papan tanda di atas tiang. Huruf, papan dan tiangnya kami buat sendiri.",
      zh: "立在柱子顶端的招牌。文字、招牌板和立柱都由我们制作。",
      ja: "ポールの上に立てる看板。文字、看板、ポールまで当店で製作します。",
      ko: "기둥 위에 세우는 간판입니다. 글자, 간판, 기둥 모두 저희가 만듭니다.",
    },
    article: "jasa-papan-nama-toko-tangerang",
  },
  {
    id: "billboard",
    image: billboard,
    line: "reklame",
    title: {
      id: "Billboard",
      en: "Billboards",
      ms: "Papan iklan",
      zh: "户外广告牌",
      ja: "ビルボード",
      ko: "옥외 광고판",
    },
    description: {
      id: "Reklame luar ruang berukuran besar di pinggir jalan.",
      en: "Large outdoor advertising by the roadside.",
      ms: "Iklan luar bersaiz besar di tepi jalan.",
      zh: "路边的大型户外广告。",
      ja: "道路沿いの大型屋外広告。",
      ko: "도로변의 대형 옥외 광고.",
    },
  },
]

/**
 * Produk dengan `id` tertentu. Melempar error bila tidak ada, jadi salah
 * ketik `id` langsung ketahuan saat build (halaman dirender statis).
 */
export function getProduct(id: string): Product {
  const product = PRODUCTS.find((item) => item.id === id)
  if (!product) {
    throw new Error(`Produk "${id}" tidak ada di PRODUCTS (lib/products.ts).`)
  }
  return product
}

/** Bentuk barang di gambar pemesan cepat (`SizeDrawing`). */
export type OrderShape =
  | "banner"
  | "sticker"
  | "sheet"
  | "brochure"
  | "shirt"
  | "box"
  | "lightbox"

/** Isian awal pemesan cepat untuk satu produk. */
export type OrderDefaults = {
  shape: OrderShape
  unit: "m" | "cm"
  /**
   * Lebar & tinggi; untuk `box`: panjang, lebar & tinggi; untuk `shirt`:
   * jumlah kaos ukuran S, M, L & XL.
   */
  size: number[]
  /** Jumlah pesanan. Tidak dipakai `shirt` (jumlahnya ada di `size`). */
  quantity: number
  /** Satuan jumlah, mis. "box". */
  counter?: Localized
}

/**
 * Produk pilihan di Beranda, urut tampil: kartu "Produk pilihan" dan pilihan
 * di pemesan cepat. `order` adalah contoh isian awal yang bisa diganti
 * pengunjung, bukan penawaran.
 */
export const FEATURED_PRODUCTS: { id: string; order: OrderDefaults }[] = [
  {
    id: "spanduk",
    order: {
      shape: "banner",
      unit: "m",
      size: [3, 1],
      quantity: 1,
    },
  },
  {
    id: "stiker",
    order: {
      shape: "sticker",
      unit: "cm",
      size: [30, 20],
      quantity: 10,
    },
  },
  {
    id: "kartu-nama",
    order: {
      shape: "sheet",
      unit: "cm",
      size: [9, 5.5],
      quantity: 2,
      counter: {
        id: "box",
        en: "boxes",
        ms: "kotak",
        zh: "盒",
        ja: "箱",
        ko: "박스",
      },
    },
  },
  {
    id: "brosur",
    order: {
      shape: "brochure",
      unit: "cm",
      size: [29.7, 21],
      quantity: 1000,
    },
  },
  {
    id: "x-banner",
    order: {
      shape: "sheet",
      unit: "cm",
      size: [60, 160],
      quantity: 2,
      counter: {
        id: "set",
        en: "sets",
        ms: "set",
        zh: "套",
        ja: "セット",
        ko: "세트",
      },
    },
  },
  {
    id: "kaos",
    order: {
      shape: "shirt",
      unit: "cm",
      size: [6, 10, 8, 0],
      quantity: 24,
      counter: {
        id: "pcs",
        en: "pcs",
        ms: "helai",
        zh: "件",
        ja: "枚",
        ko: "장",
      },
    },
  },
  {
    id: "kemasan",
    order: {
      shape: "box",
      unit: "cm",
      size: [15, 10, 5],
      quantity: 500,
      counter: {
        id: "box",
        en: "boxes",
        ms: "kotak",
        zh: "盒",
        ja: "箱",
        ko: "박스",
      },
    },
  },
  {
    id: "neon-box",
    order: {
      shape: "lightbox",
      unit: "m",
      size: [2, 1],
      quantity: 1,
      counter: {
        id: "unit",
        en: "unit",
        ms: "unit",
        zh: "个",
        ja: "台",
        ko: "개",
      },
    },
  },
]

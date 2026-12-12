/**
 * Kalender musim cetak: momen yang membuat banyak orang mencetak, untuk
 * blok "Musim cetak" di Beranda.
 *
 * Tanggal hari raya mengikuti SKB libur nasional & cuti bersama 2027; awal
 * Ramadan masih prakiraan (menunggu sidang isbat). Perbarui daftar ini
 * setahun sekali, dan tambahkan musim baru di urutan yang benar. Teksnya
 * ditulis dalam setiap bahasa situs (`{ id, en, ms, zh, ja, ko }`).
 *
 * TODO: isi `deadline` (batas pesan yang disarankan) sesuai kapasitas
 * produksi. Selama `null`, batas pesan tidak ditampilkan.
 */
import { CONTACT } from "@/lib/contact"
import type { Localized } from "@/lib/i18n"

/** Satu momen di kalender musim cetak. */
export type Season = {
  id: string
  /** Awal masa pesan (YYYY-MM-DD); sejak tanggal ini momen dianggap "sedang musim". */
  start: string
  /** Hari H atau akhir momen (YYYY-MM-DD); sesudahnya momen tidak tampil lagi. */
  end: string
  /** Label tanggal untuk ditampilkan, mis. "12 Jan – 12 Feb 2027". */
  when: Localized
  title: Localized
  /** Produk yang biasa dicari pada momen ini (semuanya ada di katalog). */
  products: Localized
  /** Pembeli utama. */
  audience: Localized
  /**
   * Batas pesan yang disarankan, mis. `{ id: "18 Desember", en: "18 December" }`.
   * `null` = tidak tampil.
   */
  deadline: Localized | null
  /** Catatan tambahan, mis. libur panjang. */
  note?: Localized
}

export const SEASONS: Season[] = [
  {
    id: "akhir-tahun-2026",
    start: "2026-11-01",
    end: "2026-12-31",
    when: {
      id: "Desember 2026",
      en: "December 2026",
      ms: "Disember 2026",
      zh: "2026年12月",
      ja: "2026年12月",
      ko: "2026년 12월",
    },
    title: {
      id: "Kalender 2027 & akhir tahun",
      en: "2027 calendars & year end",
      ms: "Kalendar 2027 & hujung tahun",
      zh: "2027年日历与年末",
      ja: "2027年カレンダーと年末",
      ko: "2027년 달력과 연말",
    },
    products: {
      id: "Kalender dinding & meja, kemasan hampers, spanduk promo",
      en: "Wall & desk calendars, hamper packaging, promo banners",
      ms: "Kalendar dinding & meja, pembungkusan hamper, kain rentang promosi",
      zh: "挂历和台历、礼篮包装、促销横幅",
      ja: "壁掛け・卓上カレンダー、ギフトセットのパッケージ、販促用横断幕",
      ko: "벽걸이·탁상 달력, 선물 세트 포장, 홍보 현수막",
    },
    audience: {
      id: "Perusahaan, toko, UMKM",
      en: "Companies, shops, small businesses",
      ms: "Syarikat, kedai, perniagaan kecil",
      zh: "企业、店铺、小微企业",
      ja: "企業、店舗、中小事業者",
      ko: "기업, 매장, 소상공인",
    },
    deadline: null,
  },
  {
    id: "bulan-k3-2027",
    start: "2026-12-14",
    end: "2027-02-12",
    when: {
      id: "12 Jan – 12 Feb 2027",
      en: "12 Jan – 12 Feb 2027",
      ms: "12 Jan – 12 Feb 2027",
      zh: "2027年1月12日 – 2月12日",
      ja: "2027年1月12日～2月12日",
      ko: "2027년 1월 12일 ~ 2월 12일",
    },
    title: {
      id: "Bulan K3 Nasional",
      en: "National K3 Month",
      ms: "Bulan K3 Kebangsaan Indonesia",
      zh: "印尼全国 K3 安全月",
      ja: "全国K3(労働安全衛生)月間",
      ko: "인도네시아 국가 K3 안전의 달",
    },
    products: {
      id: "Stiker rambu K3, spanduk apel K3, banner safety talk",
      en: "K3 safety sign stickers, K3 assembly banners, safety talk banners",
      ms: "Pelekat papan tanda keselamatan K3, kain rentang perhimpunan K3, banner safety talk",
      zh: "K3 安全标识贴纸、K3 集会横幅、安全讲话横幅",
      ja: "安全標識(K3)のステッカー、K3朝礼用の横断幕、安全ミーティング用のバナー",
      ko: "K3 안전 표지 스티커, K3 조회 현수막, 안전 교육 배너",
    },
    audience: {
      id: "Pabrik & kawasan industri",
      en: "Factories & industrial estates",
      ms: "Kilang & kawasan perindustrian",
      zh: "工厂和工业园区",
      ja: "工場・工業団地",
      ko: "공장과 산업 단지",
    },
    deadline: null,
  },
  {
    id: "imlek-2027",
    start: "2027-01-11",
    end: "2027-02-06",
    when: {
      id: "6 Februari 2027",
      en: "6 February 2027",
      ms: "6 Februari 2027",
      zh: "2027年2月6日",
      ja: "2027年2月6日",
      ko: "2027년 2월 6일",
    },
    title: {
      id: "Imlek",
      en: "Chinese New Year",
      ms: "Tahun Baru Cina",
      zh: "春节",
      ja: "旧正月(春節)",
      ko: "음력 설(춘절)",
    },
    products: {
      id: "Spanduk promo, kemasan, stiker segel",
      en: "Promo banners, packaging, seal stickers",
      ms: "Kain rentang promosi, pembungkusan, pelekat pengedap",
      zh: "促销横幅、包装、封口贴纸",
      ja: "販促用横断幕、パッケージ、封印シール",
      ko: "홍보 현수막, 포장, 봉인 스티커",
    },
    audience: {
      id: "Toko & usaha kuliner",
      en: "Shops & food businesses",
      ms: "Kedai & perniagaan makanan",
      zh: "店铺和餐饮业",
      ja: "店舗・飲食店",
      ko: "매장과 음식점",
    },
    deadline: null,
  },
  {
    id: "ramadan-lebaran-2027",
    start: "2027-01-18",
    end: "2027-03-11",
    when: {
      id: "±8 Feb – 11 Mar 2027",
      en: "±8 Feb – 11 Mar 2027",
      ms: "±8 Feb – 11 Mac 2027",
      zh: "约2027年2月8日 – 3月11日",
      ja: "2027年2月8日頃～3月11日",
      ko: "2027년 2월 8일경 ~ 3월 11일",
    },
    title: {
      id: "Ramadan & Lebaran",
      en: "Ramadan & Eid",
      ms: "Ramadan & Hari Raya Aidilfitri",
      zh: "斋月与开斋节",
      ja: "ラマダンとレバラン(断食明け大祭)",
      ko: "라마단과 르바란(이드)",
    },
    products: {
      id: "Spanduk Ramadan, menu buka puasa, label takjil, paper bag & kemasan hampers",
      en: "Ramadan banners, iftar menus, labels for iftar snacks, paper bags & hamper packaging",
      ms: "Kain rentang Ramadan, menu berbuka puasa, label juadah berbuka, beg kertas & pembungkusan hamper",
      zh: "斋月横幅、开斋饭菜单、开斋小吃标签、纸袋和礼篮包装",
      ja: "ラマダンの横断幕、イフタール(断食明けの食事)のメニュー、軽食用ラベル、紙袋とギフトセットのパッケージ",
      ko: "라마단 현수막, 이프타르(금식 후 식사) 메뉴, 간식 라벨, 종이 쇼핑백과 선물 세트 포장",
    },
    audience: {
      id: "Usaha kuliner, masjid, perusahaan",
      en: "Food businesses, mosques, companies",
      ms: "Perniagaan makanan, masjid, syarikat",
      zh: "餐饮业、清真寺、企业",
      ja: "飲食店、モスク、企業",
      ko: "음식점, 모스크, 기업",
    },
    deadline: null,
    note: {
      id: "Libur panjang Nyepi & Lebaran: 6–15 Maret",
      en: "Long holiday for Nyepi & Eid: 6–15 March",
      ms: "Cuti panjang Nyepi & Hari Raya: 6–15 Mac",
      zh: "静居日和开斋节长假：3月6日–15日",
      ja: "ニュピとレバランの長期休暇：3月6日～15日",
      ko: "녜피와 르바란 연휴: 3월 6일~15일",
    },
  },
  {
    id: "wisuda-2027",
    start: "2027-04-15",
    end: "2027-07-31",
    when: {
      id: "Mei – Juli 2027",
      en: "May – July 2027",
      ms: "Mei – Julai 2027",
      zh: "2027年5月 – 7月",
      ja: "2027年5月～7月",
      ko: "2027년 5월 ~ 7월",
    },
    title: {
      id: "Wisuda & tahun ajaran baru",
      en: "Graduation & the new school year",
      ms: "Konvokesyen & tahun persekolahan baharu",
      zh: "毕业季与新学年",
      ja: "卒業式と新学年",
      ko: "졸업과 새 학년",
    },
    products: {
      id: "X-banner, buku, seragam, kaos angkatan",
      en: "X-banners, books, uniforms, class T-shirts",
      ms: "X-banner, buku, pakaian seragam, baju-T kelas",
      zh: "X展架、书籍、制服、班服 T 恤",
      ja: "Xバナー、冊子、ユニフォーム、クラスTシャツ",
      ko: "X배너, 책자, 유니폼, 반티",
    },
    audience: {
      id: "Sekolah, kampus, panitia",
      en: "Schools, universities, event committees",
      ms: "Sekolah, universiti, jawatankuasa acara",
      zh: "学校、大学、活动筹委会",
      ja: "学校、大学、イベント実行委員会",
      ko: "학교, 대학, 행사 준비위원회",
    },
    deadline: null,
  },
  {
    id: "agustusan-2027",
    start: "2027-07-12",
    end: "2027-08-17",
    when: {
      id: "17 Agustus 2027",
      en: "17 August 2027",
      ms: "17 Ogos 2027",
      zh: "2027年8月17日",
      ja: "2027年8月17日",
      ko: "2027년 8월 17일",
    },
    title: {
      id: "HUT RI ke-82",
      en: "82nd Independence Day",
      ms: "Hari Kemerdekaan Indonesia ke-82",
      zh: "印尼独立 82 周年",
      ja: "インドネシア独立記念日(82周年)",
      ko: "인도네시아 독립 82주년",
    },
    products: {
      id: "Spanduk, kaos lomba, baliho & X-banner acara",
      en: "Banners, T-shirts for competitions, roadside banners & X-banners for events",
      ms: "Kain rentang, baju-T pertandingan, papan iklan tepi jalan & X-banner acara",
      zh: "横幅、比赛 T 恤、路边广告和活动用 X展架",
      ja: "横断幕、競技大会用Tシャツ、ロードサイド看板、イベント用Xバナー",
      ko: "현수막, 대회용 티셔츠, 도로변 현수막, 행사용 X배너",
    },
    audience: {
      id: "RT/RW, kantor, sekolah",
      en: "Neighbourhood associations (RT/RW), offices, schools",
      ms: "Persatuan penduduk (RT/RW), pejabat, sekolah",
      zh: "社区组织(RT/RW)、办公室、学校",
      ja: "町内会(RT/RW)、オフィス、学校",
      ko: "주민 자치회(RT/RW), 사무실, 학교",
    },
    deadline: null,
  },
]

/** Tanggal `date` dalam format YYYY-MM-DD menurut zona waktu toko. */
function toShopDate(date: Date): string {
  // Locale "en-CA" menghasilkan format YYYY-MM-DD.
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: CONTACT.openingHours?.timeZone ?? "Asia/Jakarta",
  }).format(date)
}

/**
 * Momen yang sedang berlangsung atau akan datang pada `date`, urut dari yang
 * paling dekat. `isNow` bernilai `true` bila masa pesannya sedang berjalan.
 *
 * @param count - Jumlah momen maksimal yang dikembalikan.
 */
export function upcomingSeasons(date: Date, count = SEASONS.length) {
  const today = toShopDate(date)
  return SEASONS.filter((season) => season.end >= today)
    .map((season) => ({ ...season, isNow: season.start <= today }))
    .slice(0, count)
}

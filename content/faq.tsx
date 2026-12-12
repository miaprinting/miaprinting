/**
 * Tanya jawab umum, dipakai bersama halaman Kontak dan Beranda agar
 * jawabannya selalu sama di kedua halaman. Versi bahasa lainnya ada di bawah
 * versi Indonesia; ubah semuanya bersamaan.
 *
 * TODO: sesuaikan jawaban dengan kebijakan Mia Printing (format file yang
 * diterima, layanan cetak kilat, dan minimal pemesanan).
 */
import type { ReactNode } from "react"

import type { Localized } from "@/lib/i18n"

/** Satu pertanyaan beserta jawabannya (boleh berisi teks tebal atau link). */
export type FaqItem = { question: string; answer: ReactNode }

/** Teks tebal di dalam jawaban. */
function Strong({ children }: { children: ReactNode }) {
  return <strong className="font-semibold text-foreground">{children}</strong>
}

export const GENERAL_FAQ: Localized<FaqItem[]> = {
  id: [
    {
      question: "Format file apa yang diterima?",
      answer: (
        <>
          PDF, CDR, AI, PSD, atau JPG/PNG resolusi tinggi. Lewat WhatsApp, kirim
          sebagai <Strong>Dokumen</Strong> (bukan Foto) agar kualitasnya tidak
          turun. File berukuran besar bisa dikirim lewat link Google Drive.
        </>
      ),
    },
    {
      question: "Bisa selesai hari ini?",
      answer:
        "Tergantung jenis produk dan antrean produksi. Sebutkan tanggal dibutuhkan saat chat, admin akan memastikan jadwalnya.",
    },
    {
      question: "Berapa minimal pemesanan?",
      answer:
        "Berbeda untuk setiap produk. Cetak digital cocok untuk jumlah sedikit, sedangkan offset lebih hemat untuk jumlah banyak. Sebutkan perkiraan jumlah saat chat agar admin bisa menyarankan cara cetak yang paling hemat.",
    },
  ],
  en: [
    {
      question: "Which file formats do you accept?",
      answer: (
        <>
          PDF, CDR, AI, PSD, or high-resolution JPG/PNG. On WhatsApp, send it
          as a <Strong>Document</Strong> (not a Photo) so the quality does not
          drop. Large files can be sent through a Google Drive link.
        </>
      ),
    },
    {
      question: "Can it be ready today?",
      answer:
        "It depends on the product and the production queue. Tell us the date you need it when you chat, and our admin will confirm the schedule.",
    },
    {
      question: "What is the minimum order?",
      answer:
        "It is different for each product. Digital printing suits small quantities, while offset is cheaper for large ones. Give us a rough quantity when you chat, so our admin can suggest the cheapest way to print it.",
    },
  ],
  ms: [
    {
      question: "Format fail apakah yang diterima?",
      answer: (
        <>
          PDF, CDR, AI, PSD, atau JPG/PNG beresolusi tinggi. Melalui WhatsApp,
          hantar sebagai <Strong>Dokumen</Strong> (bukan Foto) supaya kualitinya
          tidak menurun. Fail bersaiz besar boleh dihantar melalui pautan
          Google Drive.
        </>
      ),
    },
    {
      question: "Boleh siap hari ini?",
      answer:
        "Bergantung pada jenis produk dan giliran pengeluaran. Nyatakan tarikh anda memerlukannya semasa berbual, dan admin akan mengesahkan jadualnya.",
    },
    {
      question: "Berapakah tempahan minimum?",
      answer:
        "Berbeza bagi setiap produk. Cetakan digital sesuai untuk kuantiti kecil, manakala offset lebih jimat untuk kuantiti besar. Nyatakan anggaran kuantiti semasa berbual supaya admin boleh mencadangkan cara cetakan yang paling jimat.",
    },
  ],
  zh: [
    {
      question: "接受哪些文件格式？",
      answer: (
        <>
          PDF、CDR、AI、PSD，或高分辨率的 JPG/PNG。通过 WhatsApp
          发送时，请选择<Strong>文档</Strong>（而不是照片），以免画质下降。大文件可以通过
          Google Drive 链接发送。
        </>
      ),
    },
    {
      question: "今天能做好吗？",
      answer:
        "取决于产品种类和生产排期。聊天时请告诉我们您需要的日期，客服会为您确认时间。",
    },
    {
      question: "最低起订量是多少？",
      answer:
        "每种产品不同。数码印刷适合小批量，胶印则在大批量时更划算。聊天时告诉我们大概数量，客服会为您推荐最省钱的印刷方式。",
    },
  ],
  ja: [
    {
      question: "どのファイル形式に対応していますか？",
      answer: (
        <>
          PDF、CDR、AI、PSD、または高解像度のJPG/PNGに対応しています。WhatsAppでは、画質が落ちないよう写真ではなく
          <Strong>ドキュメント</Strong>
          として送ってください。大きなファイルはGoogleドライブのリンクで送れます。
        </>
      ),
    },
    {
      question: "今日中に仕上がりますか？",
      answer:
        "製品の種類や制作の混み具合によります。チャットで必要な日をお知らせいただければ、担当者がスケジュールを確認します。",
    },
    {
      question: "最低注文数はありますか？",
      answer:
        "製品によって異なります。少部数ならデジタル印刷、大部数ならオフセット印刷が割安です。チャットでおおよその数量をお知らせいただければ、担当者が最も経済的な印刷方法をご提案します。",
    },
  ],
  ko: [
    {
      question: "어떤 파일 형식을 받나요?",
      answer: (
        <>
          PDF, CDR, AI, PSD 또는 고해상도 JPG/PNG를 받습니다. WhatsApp으로
          보낼 때는 화질이 떨어지지 않도록 사진이 아닌{" "}
          <Strong>문서</Strong>로 보내 주세요. 용량이 큰 파일은 Google 드라이브
          링크로 보내실 수 있습니다.
        </>
      ),
    },
    {
      question: "오늘 완성되나요?",
      answer:
        "제품 종류와 작업 일정에 따라 다릅니다. 채팅할 때 필요한 날짜를 알려 주시면 담당자가 일정을 확인해 드립니다.",
    },
    {
      question: "최소 주문 수량이 있나요?",
      answer:
        "제품마다 다릅니다. 소량은 디지털 인쇄가, 대량은 오프셋 인쇄가 더 경제적입니다. 채팅할 때 대략적인 수량을 알려 주시면 담당자가 가장 경제적인 인쇄 방법을 추천해 드립니다.",
    },
  ],
}

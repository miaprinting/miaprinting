"use client"

/**
 * Pemilih keperluan + pratinjau pesan WhatsApp (bagian kanan hero halaman
 * Kontak, dari Konsep A "Chat Dulu").
 *
 * Pengunjung memilih keperluannya, lalu tombol "Kirim lewat WhatsApp" membuka
 * chat dengan pesan yang sudah terisi format rapi. Admin langsung menerima
 * informasi yang dibutuhkan (produk, jumlah, tanggal) tanpa bertanya ulang.
 *
 * Client Component karena menyimpan pilihan keperluan di state.
 */
import { useState } from "react"
import {
  ArrowRight,
  Building,
  Ellipsis,
  Package,
  PenLine,
  Tag,
  type LucideIcon,
} from "lucide-react"

import { whatsappButtonClass } from "@/components/kontak/button-styles"
import { useLocale } from "@/components/locale-provider"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import {
  CONTACT,
  emailHref,
  NEEDS_INDONESIAN,
  phoneHref,
  whatsappHref,
  whatsappMessage,
} from "@/lib/contact"
import { localized, type Localized } from "@/lib/i18n"
import { cn } from "@/lib/utils"

/** Satu pilihan keperluan beserta templat pesan WhatsApp-nya. */
type Intent = {
  id: string
  label: Localized
  icon: LucideIcon
  /**
   * Kalimat pembuka dan baris isian yang otomatis terisi di WhatsApp.
   * Isian dalam (kurung) adalah contoh untuk pelanggan.
   */
  opening: Localized
  fields: Localized<string[]>
}

const INTENTS: Intent[] = [
  {
    id: "harga",
    label: {
      id: "Minta harga",
      en: "Ask for a price",
      ms: "Minta harga",
      zh: "询价",
      ja: "見積もり依頼",
      ko: "견적 요청",
    },
    icon: Tag,
    opening: {
      id: "saya mau minta harga.",
      en: "I would like a price.",
      ms: "saya ingin meminta harga.",
      zh: "我想询价。",
      ja: "見積もりをお願いします。",
      ko: "견적을 요청드립니다.",
    },
    fields: {
      id: [
        "Produk: (contoh: spanduk 3 × 1 m)",
        "Jumlah:",
        "Bahan / ukuran:",
        "Dibutuhkan tanggal:",
        "File desain: sudah ada / belum",
      ],
      en: [
        "Product: (e.g. banner 3 × 1 m)",
        "Quantity:",
        "Material / size:",
        "Needed by:",
        "Design file: ready / not yet",
      ],
      ms: [
        "Produk: (contoh: kain rentang 3 × 1 m)",
        "Kuantiti:",
        "Bahan / saiz:",
        "Diperlukan pada:",
        "Fail reka bentuk: sudah ada / belum ada",
      ],
      zh: [
        "产品: (例如: 横幅 3 × 1 m)",
        "数量:",
        "材料 / 尺寸:",
        "需要日期:",
        "设计文件: 已有 (sudah ada) / 还没有 (belum)",
      ],
      ja: [
        "製品: (例: 横断幕 3 × 1 m)",
        "数量:",
        "素材 / サイズ:",
        "必要な日:",
        "デザインデータ: あり (sudah ada) / なし (belum)",
      ],
      ko: [
        "제품: (예: 현수막 3 × 1 m)",
        "수량:",
        "재질 / 크기:",
        "필요한 날짜:",
        "디자인 파일: 있음 (sudah ada) / 없음 (belum)",
      ],
    },
  },
  {
    id: "desain",
    label: {
      id: "Konsultasi desain",
      en: "Design advice",
      ms: "Nasihat reka bentuk",
      zh: "设计咨询",
      ja: "デザイン相談",
      ko: "디자인 상담",
    },
    icon: PenLine,
    opening: {
      id: "saya mau konsultasi desain.",
      en: "I would like some advice on a design.",
      ms: "saya ingin mendapatkan nasihat tentang reka bentuk.",
      zh: "我想咨询一下设计。",
      ja: "デザインについて相談したいです。",
      ko: "디자인 상담을 받고 싶습니다.",
    },
    fields: {
      id: [
        "Untuk produk:",
        "Ide atau contoh referensi:",
        "Sudah punya logo: ya / belum",
        "Dibutuhkan tanggal:",
      ],
      en: [
        "For which product:",
        "Idea or reference example:",
        "Have a logo: yes / no",
        "Needed by:",
      ],
      ms: [
        "Untuk produk:",
        "Idea atau contoh rujukan:",
        "Sudah ada logo: ya / belum",
        "Diperlukan pada:",
      ],
      zh: [
        "用于产品:",
        "想法或参考示例:",
        "已有标志: 有 (ya) / 没有 (belum)",
        "需要日期:",
      ],
      ja: [
        "対象の製品:",
        "アイデアや参考例:",
        "ロゴ: あり (ya) / なし (belum)",
        "必要な日:",
      ],
      ko: [
        "제품:",
        "아이디어나 참고 예시:",
        "로고: 있음 (ya) / 없음 (belum)",
        "필요한 날짜:",
      ],
    },
  },
  {
    id: "status",
    label: {
      id: "Cek status pesanan",
      en: "Check an order",
      ms: "Semak status tempahan",
      zh: "查询订单",
      ja: "注文状況の確認",
      ko: "주문 상태 확인",
    },
    icon: Package,
    opening: {
      id: "saya mau cek status pesanan.",
      en: "I would like to check the status of my order.",
      ms: "saya ingin menyemak status tempahan.",
      zh: "我想查询订单状态。",
      ja: "注文の状況を確認したいです。",
      ko: "주문 상태를 확인하고 싶습니다.",
    },
    fields: {
      id: ["Nama pemesan:", "Nomor nota / referensi:", "Tanggal pesan:"],
      en: ["Name on the order:", "Receipt / reference number:", "Order date:"],
      ms: ["Nama penempah:", "Nombor resit / rujukan:", "Tarikh tempahan:"],
      zh: ["下单人姓名:", "收据号 / 参考号:", "下单日期:"],
      ja: ["注文者名:", "伝票番号 / 参照番号:", "注文日:"],
      ko: ["주문자 이름:", "영수증 / 참조 번호:", "주문 날짜:"],
    },
  },
  {
    id: "perusahaan",
    label: {
      id: "Pesanan perusahaan",
      en: "Company order",
      ms: "Tempahan syarikat",
      zh: "企业订单",
      ja: "法人のご注文",
      ko: "기업 주문",
    },
    icon: Building,
    opening: {
      id: "saya dari (nama perusahaan / instansi).",
      en: "I am from (company / institution name).",
      ms: "saya dari (nama syarikat / agensi).",
      zh: "我来自（公司 / 机构名称）。",
      ja: "（会社名・団体名）の者です。",
      ko: "(회사 / 기관명)에서 연락드립니다.",
    },
    fields: {
      id: [
        "Kebutuhan cetak:",
        "Perkiraan jumlah:",
        "Perlu penawaran resmi (PDF) & invoice: ya / tidak",
      ],
      en: [
        "What we need printed:",
        "Estimated quantity:",
        "Need a formal quotation (PDF) & invoice: yes / no",
      ],
      ms: [
        "Keperluan cetakan:",
        "Anggaran kuantiti:",
        "Perlu sebut harga rasmi (PDF) & invois: ya / tidak",
      ],
      zh: [
        "印刷需求:",
        "预计数量:",
        "需要正式报价单 (PDF) 和发票: 需要 (ya) / 不需要 (tidak)",
      ],
      ja: [
        "印刷したいもの:",
        "おおよその数量:",
        "正式な見積書 (PDF) と請求書: 必要 (ya) / 不要 (tidak)",
      ],
      ko: [
        "인쇄할 내용:",
        "예상 수량:",
        "정식 견적서 (PDF) 및 인보이스: 필요 (ya) / 불필요 (tidak)",
      ],
    },
  },
  {
    id: "lainnya",
    label: {
      id: "Lainnya",
      en: "Other",
      ms: "Lain-lain",
      zh: "其他",
      ja: "その他",
      ko: "기타",
    },
    icon: Ellipsis,
    opening: {
      id: "saya ingin bertanya tentang:",
      en: "I would like to ask about:",
      ms: "saya ingin bertanya tentang:",
      zh: "我想咨询：",
      ja: "次の件について質問があります：",
      ko: "다음 내용을 문의드립니다:",
    },
    fields: { id: [], en: [], ms: [], zh: [], ja: [], ko: [] },
  },
]

const TEXT = localized({
  id: {
    pick: "1. Pilih keperluan",
    check: "2. Periksa pesan Anda",
    admin: `Admin ${CONTACT.name}`,
    replies: (time: string) => `Biasanya membalas ± ${time}`,
    channel: "Lewat WhatsApp",
    editable: "Pesan tetap bisa Anda ubah sebelum dikirim",
    send: "Kirim lewat WhatsApp",
    noWhatsapp: "Tidak memakai WhatsApp?",
    call: "Telepon",
    or: "atau",
    email: "kirim email",
    end: ".",
    translated: "",
  },
  en: {
    pick: "1. Choose what you need",
    check: "2. Check your message",
    admin: `${CONTACT.name} admin`,
    replies: (time: string) => `Usually replies in ± ${time}`,
    channel: "On WhatsApp",
    editable: "You can still edit the message before sending it",
    send: "Send on WhatsApp",
    noWhatsapp: "Not on WhatsApp?",
    call: "Call",
    or: "or",
    email: "send an email",
    end: ".",
    translated: "",
  },
  ms: {
    pick: "1. Pilih keperluan",
    check: "2. Semak mesej anda",
    admin: `Admin ${CONTACT.name}`,
    replies: (time: string) => `Biasanya membalas dalam ± ${time}`,
    channel: "Melalui WhatsApp",
    editable: "Mesej masih boleh diubah sebelum dihantar",
    send: "Hantar melalui WhatsApp",
    noWhatsapp: "Tidak menggunakan WhatsApp?",
    call: "Telefon",
    or: "atau",
    email: "hantar e-mel",
    end: ".",
    translated:
      "Teks dalam [kurungan] ialah terjemahan bahasa Indonesia untuk admin kami.",
  },
  zh: {
    pick: "1. 选择需求",
    check: "2. 检查您的消息",
    admin: `${CONTACT.name} 客服`,
    replies: (time: string) => `通常在 ± ${time} 内回复`,
    channel: "通过 WhatsApp",
    editable: "发送前仍可修改消息",
    send: "通过 WhatsApp 发送",
    noWhatsapp: "不使用 WhatsApp？",
    call: "致电",
    or: "或",
    email: "发送邮件",
    end: "。",
    translated: "[方括号] 里是给我们客服看的印尼语翻译。",
  },
  ja: {
    pick: "1. ご用件を選ぶ",
    check: "2. メッセージを確認",
    admin: `${CONTACT.name} 担当者`,
    replies: (time: string) => `通常 ± ${time}で返信`,
    channel: "WhatsAppで対応",
    editable: "送信前にメッセージを編集できます",
    send: "WhatsAppで送信",
    noWhatsapp: "WhatsAppをお使いでない場合：",
    call: "電話",
    or: "または",
    email: "メールを送る",
    end: "",
    translated: "[ ] 内は当店の担当者向けのインドネシア語訳です。",
  },
  ko: {
    pick: "1. 용건 선택",
    check: "2. 메시지 확인",
    admin: `${CONTACT.name} 담당자`,
    replies: (time: string) => `보통 ± ${time} 안에 답장`,
    channel: "WhatsApp으로 연락",
    editable: "보내기 전에 메시지를 수정할 수 있습니다",
    send: "WhatsApp으로 보내기",
    noWhatsapp: "WhatsApp을 사용하지 않으시나요?",
    call: "전화",
    or: "또는",
    email: "이메일 보내기",
    end: ".",
    translated: "[ ] 안의 글은 저희 담당자를 위한 인도네시아어 번역입니다.",
  },
})

/** Inisial nama usaha untuk avatar admin, mis. "Mia Printing" → "MP". */
const INITIALS = CONTACT.name
  .split(" ")
  .map((word) => word[0])
  .join("")
  .slice(0, 2)
  .toUpperCase()

/**
 * Komponen pemilih keperluan.
 *
 * @param className - Class tambahan untuk kartu pembungkus.
 */
export function IntentPicker({ className }: { className?: string }) {
  const locale = useLocale()
  const text = TEXT[locale]
  const [selectedId, setSelectedId] = useState(INTENTS[0].id)
  const selected =
    INTENTS.find((intent) => intent.id === selectedId) ?? INTENTS[0]
  const message = whatsappMessage(locale, (lang) => ({
    opening: selected.opening[lang],
    fields: selected.fields[lang],
  }))
  const { phone, email, responseTime } = CONTACT

  return (
    <div
      className={cn(
        "rounded-3xl border border-white/10 bg-white/5 p-6 shadow-lg shadow-black/10 backdrop-blur-md sm:p-7",
        className
      )}
    >
      {/* Langkah 1: pilihan keperluan. Memakai radio asli yang disembunyikan,
          agar bisa dipilih dengan keyboard (tombol panah) dan dibacakan
          screen reader sebagai satu grup pilihan. */}
      <fieldset className="min-w-0">
        <legend className="text-sm font-semibold">{text.pick}</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {INTENTS.map(({ id, label, icon: Icon }) => (
            <label
              key={id}
              className="group/chip inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 text-[0.9375rem] font-medium text-foreground/85 transition-colors hover:bg-white/10 hover:text-foreground has-checked:border-cyan-400 has-checked:bg-cyan-400/15 has-checked:text-foreground has-focus-visible:ring-3 has-focus-visible:ring-cyan-300/50"
            >
              <input
                type="radio"
                name="keperluan"
                value={id}
                checked={id === selectedId}
                onChange={() => setSelectedId(id)}
                className="sr-only"
              />
              <Icon
                aria-hidden
                className="size-4.5 shrink-0 text-muted-foreground group-has-checked/chip:text-cyan-300"
              />
              {label[locale]}
            </label>
          ))}
        </div>
      </fieldset>

      {/* Langkah 2: pratinjau pesan yang akan terisi di WhatsApp. */}
      <figure className="mt-6" aria-labelledby="pratinjau-pesan">
        <p id="pratinjau-pesan" className="text-sm font-semibold">
          {text.check}
        </p>
        <div className="mt-3 rounded-2xl border border-white/10 bg-black/30 p-4">
          <div className="flex items-center gap-3">
            <span
              aria-hidden
              className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white font-heading text-sm font-bold text-neutral-950"
            >
              {INITIALS}
            </span>
            <div className="min-w-0">
              <p className="text-[0.9375rem] font-semibold">{text.admin}</p>
              <p className="text-[0.8125rem] text-muted-foreground">
                {responseTime
                  ? text.replies(responseTime[locale])
                  : text.channel}
              </p>
            </div>
          </div>
          {/* Gelembung chat; `whitespace-pre-line` menampilkan baris baru
              dari templat pesan. */}
          <p className="mt-3 ml-auto w-fit max-w-[94%] rounded-[18px_18px_6px_18px] border border-[#25D366]/30 bg-[#25D366]/15 px-4 py-3 text-[0.9375rem] leading-relaxed whitespace-pre-line text-green-50">
            {message}
          </p>
        </div>
        <figcaption className="mt-2 text-right text-xs text-muted-foreground">
          {text.editable}
          {/* Bahasa yang belum tentu dibaca admin: pesannya disertai
              terjemahan Indonesia dalam kurung siku (`NEEDS_INDONESIAN`). */}
          {NEEDS_INDONESIAN[locale] && (
            <span className="mt-1 block">{text.translated}</span>
          )}
        </figcaption>
      </figure>

      {/* CTA utama halaman. */}
      <a
        href={whatsappHref(message)}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          whatsappButtonClass,
          "mt-6 h-14 w-full has-data-[icon=inline-end]:pr-6"
        )}
      >
        <WhatsAppIcon className="size-5.5" />
        {text.send}
        <ArrowRight
          data-icon="inline-end"
          className="transition-transform group-hover/button:translate-x-0.5"
        />
      </a>

      {/* Jalur cadangan, hanya tampil bila nomor telepon/email sudah diisi. */}
      {(phone || email) && (
        <p className="mt-4 text-center text-sm text-muted-foreground">
          {text.noWhatsapp}{" "}
          {phone && (
            <a
              href={phoneHref(phone)}
              className="font-medium text-cyan-300 underline-offset-4 hover:underline"
            >
              {text.call} {phone.display}
            </a>
          )}
          {phone && email && ` ${text.or} `}
          {email && (
            <a
              href={emailHref(email)}
              className="font-medium text-cyan-300 underline-offset-4 hover:underline"
            >
              {text.email}
            </a>
          )}
          {text.end}
        </p>
      )}
    </div>
  )
}

/**
 * Bagian "Siap jadi rekanan" di Beranda (dari Konsep B "Mitra Perusahaan"):
 * jalur pemesanan dan dokumen untuk pembeli perusahaan, pabrik, dan
 * instansi, dalam kartu navy dengan aksen warna logo.
 *
 * Hanya dokumen yang benar-benar tersedia yang tampil. Legalitas dan
 * ketentuan pembayaran dibaca dari `lib/company.ts`; selama masih `null`,
 * barisnya otomatis disembunyikan.
 */
import type { ComponentProps, ReactNode } from "react"
import {
  BadgeCheck,
  CalendarDays,
  Download,
  FileText,
  Mail,
  Receipt,
  type LucideIcon,
} from "lucide-react"

import {
  glassButtonClass,
  whatsappButtonClass,
} from "@/components/kontak/button-styles"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { COMPANY } from "@/lib/company"
import {
  CONTACT,
  emailHref,
  whatsappHref,
  whatsappMessage,
} from "@/lib/contact"
import { localized, type Locale } from "@/lib/i18n"
import { cn } from "@/lib/utils"

const TEXT = localized({
  id: {
    badge: "Untuk perusahaan, pabrik & instansi",
    title: "Siap jadi rekanan perusahaan",
    lead: "Dari kartu nama karyawan dan stiker rambu K3 sampai huruf timbul di lobi. Dokumen yang biasa diminta tim pengadaan siap kami kirim.",
    quote: "Minta penawaran resmi",
    po: "Kirim PO lewat email",
    poSubject: "Permintaan penawaran / PO – [nama perusahaan]",
    // Pesan WhatsApp permintaan penawaran perusahaan.
    quoteOpening: "saya dari perusahaan dan mau minta penawaran resmi.",
    quoteFields: [
      "Nama perusahaan:",
      "Kebutuhan:",
      "Perkiraan jumlah:",
      "Dibutuhkan tanggal:",
      "Penawaran dikirim ke email:",
    ],
    quotation: "Penawaran resmi (PDF)",
    quotationDetail:
      "Spesifikasi dan harga per item, siap dilampirkan ke pengajuan internal.",
    invoice: "Invoice",
    invoiceByEmail: "Dikirim lewat email untuk proses pembayaran.",
    invoiceSent: "Dikirim untuk proses pembayaran.",
    poEmail: "PO lewat email",
    legal: "Legalitas usaha",
    taxInvoice: "Faktur pajak",
    taxInvoiceDetail:
      "Usaha berstatus PKP; faktur pajak diterbitkan bersama invoice.",
    paymentTerms: "Tempo pembayaran",
    profile: "Company profile",
    profileLink: "Unduh PDF untuk pendaftaran vendor",
  },
  en: {
    badge: "For companies, factories & institutions",
    title: "Ready to be your company's print vendor",
    lead: "From staff business cards and K3 safety sign stickers to 3D letters in the lobby. We can send the documents your procurement team usually asks for.",
    quote: "Request a formal quotation",
    po: "Send a PO by email",
    poSubject: "Quotation request / PO – [company name]",
    quoteOpening:
      "I am writing from a company and would like a formal quotation.",
    quoteFields: [
      "Company name:",
      "What we need:",
      "Estimated quantity:",
      "Needed by:",
      "Send the quotation to (email):",
    ],
    quotation: "Formal quotation (PDF)",
    quotationDetail:
      "Specifications and price per item, ready to attach to your internal request.",
    invoice: "Invoice",
    invoiceByEmail: "Sent by email for payment processing.",
    invoiceSent: "Sent for payment processing.",
    poEmail: "PO by email",
    legal: "Business registration",
    taxInvoice: "Tax invoice (faktur pajak)",
    taxInvoiceDetail:
      "We are a registered taxable business (PKP); tax invoices are issued with the invoice.",
    paymentTerms: "Payment terms",
    profile: "Company profile",
    profileLink: "Download the PDF for vendor registration",
  },
  ms: {
    badge: "Untuk syarikat, kilang & agensi",
    title: "Sedia menjadi rakan cetakan syarikat anda",
    lead: "Daripada kad nama kakitangan dan pelekat papan tanda keselamatan K3 hingga huruf timbul di lobi. Dokumen yang biasa diminta oleh pasukan perolehan sedia kami hantar.",
    quote: "Minta sebut harga rasmi",
    po: "Hantar PO melalui e-mel",
    poSubject: "Permintaan sebut harga / PO – [nama syarikat]",
    quoteOpening: "saya dari syarikat dan ingin meminta sebut harga rasmi.",
    quoteFields: [
      "Nama syarikat:",
      "Keperluan:",
      "Anggaran kuantiti:",
      "Diperlukan pada:",
      "Hantar sebut harga ke e-mel:",
    ],
    quotation: "Sebut harga rasmi (PDF)",
    quotationDetail:
      "Spesifikasi dan harga setiap item, sedia untuk dilampirkan pada permohonan dalaman.",
    invoice: "Invois",
    invoiceByEmail: "Dihantar melalui e-mel untuk proses pembayaran.",
    invoiceSent: "Dihantar untuk proses pembayaran.",
    poEmail: "PO melalui e-mel",
    legal: "Pendaftaran perniagaan",
    taxInvoice: "Invois cukai (faktur pajak)",
    taxInvoiceDetail:
      "Perniagaan berdaftar sebagai pengusaha kena cukai (PKP) di Indonesia; invois cukai dikeluarkan bersama invois.",
    paymentTerms: "Terma pembayaran",
    profile: "Profil syarikat",
    profileLink: "Muat turun PDF untuk pendaftaran vendor",
  },
  zh: {
    badge: "面向企业、工厂和机构",
    title: "随时成为贵公司的印刷供应商",
    lead: "从员工名片、K3 安全标识贴纸，到大堂里的立体发光字。采购部门常要的文件，我们都可以提供。",
    quote: "索取正式报价",
    po: "通过邮件发送采购单",
    poSubject: "询价 / 采购单 – [公司名称]",
    quoteOpening: "我代表公司，想索取正式报价。",
    quoteFields: [
      "公司名称:",
      "需求:",
      "预计数量:",
      "需要日期:",
      "报价发送至邮箱:",
    ],
    quotation: "正式报价单（PDF）",
    quotationDetail: "列明每项规格和价格，可直接附在内部申请中。",
    invoice: "发票",
    invoiceByEmail: "通过邮件发送，用于付款流程。",
    invoiceSent: "发送给您，用于付款流程。",
    poEmail: "邮件发送采购单",
    legal: "营业资质",
    taxInvoice: "税务发票（faktur pajak）",
    taxInvoiceDetail:
      "我们是在印尼登记的应税企业（PKP），税务发票随发票一同开具。",
    paymentTerms: "付款期限",
    profile: "企业画册",
    profileLink: "下载 PDF，用于供应商注册",
  },
  ja: {
    badge: "企業・工場・団体の皆さまへ",
    title: "法人の印刷パートナーとしてご利用ください",
    lead: "社員の名刺や安全標識（K3）ステッカーから、ロビーの立体文字まで。購買部門でよく求められる書類もお送りできます。",
    quote: "正式な見積書を依頼",
    po: "メールで発注書を送る",
    poSubject: "見積依頼 / 発注書 – [会社名]",
    quoteOpening: "会社の者ですが、正式な見積書をお願いしたいです。",
    quoteFields: [
      "会社名:",
      "ご要望:",
      "おおよその数量:",
      "必要な日:",
      "見積書の送付先メール:",
    ],
    quotation: "正式な見積書（PDF）",
    quotationDetail:
      "品目ごとの仕様と価格を記載。社内稟議にそのまま添付できます。",
    invoice: "請求書",
    invoiceByEmail: "お支払い手続き用にメールでお送りします。",
    invoiceSent: "お支払い手続き用にお送りします。",
    poEmail: "メールでの発注書",
    legal: "事業登録",
    taxInvoice: "税務インボイス（faktur pajak）",
    taxInvoiceDetail:
      "インドネシアの課税事業者（PKP）として登録済みで、税務インボイスを請求書と一緒に発行します。",
    paymentTerms: "支払条件",
    profile: "会社案内",
    profileLink: "取引先登録用のPDFをダウンロード",
  },
  ko: {
    badge: "기업, 공장, 기관을 위한 서비스",
    title: "기업의 인쇄 협력사가 되어 드립니다",
    lead: "직원 명함과 K3 안전 표지 스티커부터 로비의 입체 문자까지. 구매팀에서 자주 요청하는 서류도 보내 드릴 수 있습니다.",
    quote: "정식 견적 요청",
    po: "이메일로 발주서 보내기",
    poSubject: "견적 요청 / 발주서 – [회사명]",
    quoteOpening: "회사에서 연락드리며, 정식 견적을 요청드립니다.",
    quoteFields: [
      "회사명:",
      "필요한 내용:",
      "예상 수량:",
      "필요한 날짜:",
      "견적서 받을 이메일:",
    ],
    quotation: "정식 견적서 (PDF)",
    quotationDetail:
      "품목별 사양과 가격이 적혀 있어 내부 결재에 바로 첨부할 수 있습니다.",
    invoice: "인보이스",
    invoiceByEmail: "결제 처리를 위해 이메일로 보내 드립니다.",
    invoiceSent: "결제 처리를 위해 보내 드립니다.",
    poEmail: "이메일 발주서",
    legal: "사업자 등록",
    taxInvoice: "세금계산서 (faktur pajak)",
    taxInvoiceDetail:
      "인도네시아 과세사업자(PKP)로 등록되어 있으며, 세금계산서를 인보이스와 함께 발행합니다.",
    paymentTerms: "결제 조건",
    profile: "회사 소개서",
    profileLink: "협력사 등록용 PDF 다운로드",
  },
})

/** Gaya link di atas latar navy. */
const linkClass =
  "rounded-sm font-medium break-all text-[#a9acff] underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-[#a9acff]/50"

/**
 * Dokumen & ketentuan yang tersedia, urut dari yang paling sering diminta.
 * `wide`: kartu selebar dua kolom, untuk isi panjang seperti alamat email.
 */
function getDocuments(locale: Locale): {
  icon: LucideIcon
  title: string
  detail: ReactNode
  wide?: boolean
}[] {
  const text = TEXT[locale]
  const { email } = CONTACT
  const { nib, npwp, taxableEntrepreneur, paymentTerms, companyProfileUrl } =
    COMPANY
  const legal = [nib && `NIB ${nib}`, npwp && `NPWP ${npwp}`]
    .filter(Boolean)
    .join(" · ")

  return [
    {
      icon: FileText,
      title: text.quotation,
      detail: text.quotationDetail,
    },
    {
      icon: Receipt,
      title: text.invoice,
      detail: email ? text.invoiceByEmail : text.invoiceSent,
    },
    ...(email
      ? [
          {
            icon: Mail,
            title: text.poEmail,
            detail: (
              <a href={emailHref(email)} className={linkClass}>
                {email}
              </a>
            ),
            wide: true,
          },
        ]
      : []),
    ...(legal ? [{ icon: BadgeCheck, title: text.legal, detail: legal }] : []),
    ...(taxableEntrepreneur
      ? [
          {
            icon: Receipt,
            title: text.taxInvoice,
            detail: text.taxInvoiceDetail,
          },
        ]
      : []),
    ...(paymentTerms
      ? [
          {
            icon: CalendarDays,
            title: text.paymentTerms,
            detail: paymentTerms[locale],
          },
        ]
      : []),
    ...(companyProfileUrl
      ? [
          {
            icon: Download,
            title: text.profile,
            detail: (
              <a
                href={companyProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                {text.profileLink}
              </a>
            ),
            wide: true,
          },
        ]
      : []),
  ]
}

/**
 * @param locale - Bahasa halaman.
 */
export function PartnerSection({
  locale,
  className,
  ...props
}: ComponentProps<"section"> & { locale: Locale }) {
  const text = TEXT[locale]
  const { email } = CONTACT
  const poHref = email
    ? `${emailHref(email)}?subject=${encodeURIComponent(text.poSubject)}`
    : null

  return (
    <section
      aria-labelledby="rekanan-judul"
      className={cn("py-16 sm:py-24", className)}
      {...props}
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        {/* Kartu navy. `dark` memakai token warna gelap di dalamnya. */}
        <div className="dark relative isolate overflow-hidden rounded-[2rem] bg-[#0b0e2c] text-foreground">
          {/* Grid tipis seperti kertas milimeter + cahaya biru logo. */}
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.05)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:linear-gradient(to_right,black,transparent_80%)]"
          />
          <div
            aria-hidden
            className="absolute -top-40 -left-24 -z-10 size-[30rem] rounded-full bg-[#2E3192]/60 blur-3xl"
          />

          <div className="grid gap-10 p-7 sm:p-10 lg:grid-cols-[1fr_1.15fr] lg:gap-14 lg:p-14">
            <div className="flex flex-col items-start">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-sm text-white/85">
                <span
                  aria-hidden
                  className="size-1.5 rounded-full bg-[#ED1C24]"
                />
                {text.badge}
              </p>
              <h2
                id="rekanan-judul"
                className="mt-6 font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl"
              >
                {text.title}
              </h2>
              <p className="mt-4 max-w-md text-lg text-pretty text-muted-foreground">
                {text.lead}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={whatsappHref(
                    whatsappMessage(locale, (lang) => ({
                      opening: TEXT[lang].quoteOpening,
                      fields: TEXT[lang].quoteFields,
                    }))
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={whatsappButtonClass}
                >
                  <WhatsAppIcon className="size-5" />
                  {text.quote}
                </a>
                {poHref && (
                  <a href={poHref} className={cn(glassButtonClass, "h-12 px-5")}>
                    <Mail aria-hidden />
                    {text.po}
                  </a>
                )}
              </div>
            </div>

            <ul className="grid content-start gap-3 sm:grid-cols-2">
              {getDocuments(locale).map(({ icon: Icon, title, detail, wide }) => (
                <li
                  key={title}
                  className={cn(
                    "flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5",
                    wide && "sm:col-span-2"
                  )}
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#2E3192] text-white">
                    <Icon aria-hidden className="size-4.5" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-semibold">{title}</h3>
                    <p className="mt-1 text-sm text-pretty text-muted-foreground">
                      {detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

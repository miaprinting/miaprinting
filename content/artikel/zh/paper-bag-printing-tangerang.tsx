/**
 * Versi bahasa Mandarin artikel `cetak-paper-bag-tangerang.tsx`: paper bag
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
  "AI 生成图：印有 Klinik Medika Utama 的白色纸袋，配青绿色绳提手和金属气眼，放在诊所前台上"

export const article: Article = {
  slug: "paper-bag-printing-tangerang",
  locale: "zh",
  title: "丹格朗纸袋印刷：适合诊所和公司活动",
  name: "纸袋",
  seoTitle: "丹格朗定制纸袋印刷：诊所与公司活动",
  description:
    "印有您标志的纸袋，适合诊所、药店和公司活动。尺寸不限，少量也可订，通常3至5个工作日完成。位于丹格朗 Pasar Kemis。",
  intro:
    "像图中这样的纸袋，我们从印刷一直做到成品，每一个都是手工折叠、粘合的。这张图本身是用 AI 生成的示例，不是客户订单的照片。诊所、药店和公司都在我们这里订过纸袋。通常3至5个工作日就能做好。",
  category: "layanan",
  line: "offset",
  publishedAt: "2026-12-21",
  readingMinutes: 3,
  // Dinding gelap seperti tulisan biru tua di tas, huruf putih seperti
  // kertasnya.
  sign: { wall: "gelap", light: "putih" },
  answers: [
    {
      question: "每个多少钱？",
      answer: "按订单报价",
      detail: "由数量、尺寸、纸张和提手决定。",
    },
    {
      question: "最少订多少？",
      answer: "少量也可以",
      detail: "只是单价会更高。",
    },
    {
      question: "需要多久？",
      answer: "3至5个工作日",
      detail: "通常从确认设计和价格起计算。",
    },
  ],
  hero: {
    image: tasDekat,
    full: tas,
    alt: ALT_TAS,
    subject: "AI 生成图，不是客户订单",
    ai: true,
    points: [
      { x: 45.1, y: 19.8, labelX: 31, labelY: 20, text: "绳提手" },
      { x: 43, y: 31.4, labelX: 24, labelY: 35, text: "金属气眼" },
      {
        x: 64,
        y: 58.5,
        labelX: 81,
        labelY: 47,
        labelWidth: 12,
        text: "侧面折边，手工粘合",
      },
      {
        x: 47.8,
        y: 88,
        labelX: 24,
        labelY: 88,
        text: "联系方式已特意模糊",
      },
    ],
  },
  cover: { image: tasSampul, alt: ALT_TAS, ai: true },
  ogImage: "/artikel/cetak-paper-bag-tangerang/og.jpg",
  service: {
    price: "按订单报价，取决于数量、尺寸、纸张和提手",
    duration: "3至5个工作日",
    durationNote: "从确认设计和价格起",
    material: "铜版纸、白卡纸、牛皮纸或灰底白板纸",
    extra: { label: "尺寸", value: "不限，按需定制" },
    examples: "AI 生成的诊所纸袋示意图",
  },
  order: {
    opening: "我想询问纸袋的价格。",
    files: "标志和设计文件",
    fields: [
      {
        id: "use",
        type: "choice",
        label: "用途",
        line: "用途",
        options: ["诊所或药店", "公司活动", "店铺", "其他"],
      },
      {
        id: "qty",
        type: "text",
        label: "数量",
        line: "数量",
        placeholder: "300 个",
      },
      {
        id: "size",
        type: "text",
        label: "尺寸（长 × 宽 × 高，如已确定）",
        line: "尺寸",
        placeholder: "25 × 10 × 35 cm",
      },
      {
        id: "paper",
        type: "choice",
        label: "纸张",
        line: "纸张",
        options: ["铜版纸", "白卡纸", "牛皮纸", "灰底白板纸", UNKNOWN.zh],
      },
      {
        id: "handle",
        type: "choice",
        label: "提手",
        line: "提手",
        options: [
          "绳提手加气眼",
          "扭纸绳",
          "丝带或棉绳",
          "无绳（手提孔）",
          UNKNOWN.zh,
        ],
      },
      {
        id: "laminate",
        type: "choice",
        label: "覆膜",
        line: "覆膜",
        options: ["哑膜", "亮膜", UNKNOWN.zh],
      },
      {
        id: "date",
        type: "date",
        label: "需要日期（如果有）",
        line: "需要日期",
      },
    ],
  },
  cta: {
    title: "发来标志和数量，我们为您计算价格",
    text: "也请告诉我们尺寸，或者袋子里要装什么。纸张和提手可以之后再定。",
    visit: "欢迎来店里看看纸张样品。做好的纸袋也在这里取货。",
    note: "先咨询也没问题。",
  },
  toc: [
    { id: "folded-by-hand", title: "每个纸袋都是手工折叠粘合的" },
    { id: "price", title: "为什么少量订购单价更高" },
    { id: "paper-and-handles", title: "如何选择纸张和提手" },
    { id: "when-not", title: "什么时候不适合用纸袋" },
    { id: "how-to-order", title: "下单方式" },
    { id: "questions", title: "问答" },
  ],
  Body,
}

function Body() {
  const { email } = CONTACT

  return (
    <>
      <H2 id="folded-by-hand">每个纸袋都是手工折叠粘合的</H2>
      <P>
        纸张先印刷，然后用按您的袋子尺寸专门制作的刀模裁切。接下来是最费工的部分：每个纸袋都要一个一个手工折叠、粘合，包括侧面和底部的折边。
      </P>
      <P>
        因为是手工成型，几百个的订单比几十个的订单需要更长时间。如果纸袋是为活动准备的，请一开始就告诉我们数量和日期，以便安排时间。
      </P>

      <H2 id="price">为什么少量订购单价更高</H2>
      <P>
        少量也可以订，只是单价会更高。有些费用不论订50个还是1000个都一样：调机和印版，以及按您的袋子尺寸制作的刀模。纸张也是按整张大纸采购的，用不完的边角料同样要算进去。订得越多，这些费用摊到每个袋子上就越少。
      </P>
      <PaperBagCostDrawing
        locale="zh"
        levels={[
          {
            note: "最便宜",
            title: "灰底白板纸、无绳，大量订购",
            text: "纸张最便宜，也不用装提手。",
          },
          {
            note: "较贵",
            title: "白色纸袋配绳提手，大量订购",
            text: "用铜版纸，穿绳孔装金属气眼。",
          },
          {
            note: "单价最贵",
            title: "同样的袋子，少量订购",
            text: "调机、刀模和剩余纸张的费用，只由少数几个袋子分摊。",
          },
        ]}
        caption="以相同尺寸的袋子比较。袋子越大，用纸越多，价格也随之上升。"
      />
      <P>
        所以，如果一年里有几场活动都要用纸袋，一次订齐更省钱。如果需要两种尺寸，请记得每种尺寸都需要单独的刀模。
      </P>
      {email && (
        <MarginNote>
          对于企业客户，我们通过邮箱 <a href={emailHref(email)}>{email}</a>{" "}
          发送正式报价单和发票。
        </MarginNote>
      )}

      <H2 id="paper-and-handles">如何选择纸张和提手</H2>
      <P>
        纸张有四种可选。铜版纸和白卡纸都是白色的；铜版纸表面光滑，白卡纸更挺。印在牛皮纸上，标志的颜色会因为纸是棕色而显得更深，所以浅色的标志不太看得清。灰底白板纸外面白、里面灰，是四种里最便宜的。表面可以覆哑膜（不反光）或亮膜（有光泽）。
      </P>
      <P>
        提手也有四种：像图中那样的绳提手加金属气眼、扭纸绳、丝带或棉绳，以及无绳，也就是直接在纸上冲出手提孔。最便宜的是无绳。
      </P>
      <Photo
        ai
        image={tali}
        alt="AI 生成图：青绿色绳提手穿过白色纸袋袋口的金属气眼"
        caption="AI 生成图，由上图放大。"
        points={[
          { x: 38.9, y: 35.7, labelX: 18, labelY: 16, text: "绳提手" },
          { x: 34.1, y: 56.4, labelX: 15, labelY: 66, text: "金属气眼" },
        ]}
      />
      <P>
        如果是诊所用，先量一下要装的最大物品，比如化验报告文件夹或药盒。纸袋尺寸不限，可以做得刚好合适。
      </P>

      <H2 id="when-not">什么时候不适合用纸袋</H2>
      <P>
        装重物或湿的东西，比如瓶子、液体或冷藏物品，我们不建议用纸袋。纸会受潮破裂。这类物品更适合用
        <Link href="/zh/products#screen-printing">帆布袋</Link>或塑料袋。
      </P>

      <H2 id="how-to-order">下单方式</H2>
      <P>请通过 WhatsApp 发来以下资料：</P>
      <Checklist
        items={[
          "标志或设计文件，最好是 CDR、AI 或 PDF 格式。",
          "需要的数量。",
          "尺寸（长 × 宽 × 高），或者袋子里要装的东西。",
          "想要的纸张、提手和覆膜，如果已经选好。",
          "需要纸袋的日期。",
        ]}
      />
      <OrderForm />
      <P>
        我们会回复价格。设计和价格确认后，纸袋通常3至5个工作日就能做好。做好的纸袋在我们店里取货。
      </P>

      <H2 id="questions">问答</H2>
      <Faq
        items={[
          {
            question: "文章里的图片是真实照片吗？",
            answer:
              "不是。这张图是用 Google 的 AI Gemini 生成的，作为诊所纸袋的示例。Klinik Medika Utama 只是 AI 编出来的名字，不是我们的客户，袋子上的联系方式也已经被我们模糊处理。",
          },
          {
            question: "还没有设计，可以帮忙吗？",
            answer: "可以。发来标志和要印的文字，客服会协助准备。",
          },
          {
            question: "可以先看看纸张样品吗？",
            answer: "可以。直接来我们店里，就能亲手摸一摸纸样。",
          },
        ]}
      />
    </>
  )
}

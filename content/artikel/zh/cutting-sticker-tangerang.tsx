/**
 * Versi bahasa Mandarin artikel `jasa-cutting-sticker-tangerang.tsx`:
 * cutting sticker untuk rambu K3, kaca, kendaraan, dan label mesin.
 *
 * Isinya terjemahan artikel Indonesianya, dengan fakta yang sama persis.
 * Kalau artikel Indonesianya berubah, ubah juga file ini (lihat bagian
 * "Versi bahasa lain" di `PANDUAN.md`). Foto, penanda, dan alat bantunya
 * sama; hanya teksnya yang diterjemahkan.
 *
 * Produknya disebut "刻字贴纸" (cutting sticker), bukan stiker vinyl:
 * warnanya dari lembaran stiker yang dipotong mesin, tidak dicetak.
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
import { ColorLayers } from "@/components/artikel/color-layers"
import { MaskingSteps } from "@/components/artikel/masking-steps"
import { OrderForm } from "@/components/artikel/order-form"
import { StickerCostDrawing } from "@/components/artikel/sticker-cost-drawing"
import { CONTACT, emailHref } from "@/lib/contact"
import { UNKNOWN } from "@/lib/order"

import hurufKecil from "@/public/artikel/jasa-cutting-sticker-tangerang/huruf-kecil-rambu-k3.webp"
import kartu from "@/public/artikel/jasa-cutting-sticker-tangerang/cutting-sticker-rambu-k3.webp"
import rambu from "@/public/artikel/jasa-cutting-sticker-tangerang/rambu-k3-cutting-sticker.webp"
import rambuDekat from "@/public/artikel/jasa-cutting-sticker-tangerang/rambu-k3-cutting-sticker-dekat.webp"

const ALT_RAMBU =
  "一叠用红色和蓝色刻字贴纸贴在白色底上做成的 K3 安全标识，写着 WARNING 和 NO SMOKING AREA，由 Mia Printing 制作"

export const article: Article = {
  slug: "cutting-sticker-tangerang",
  locale: "zh",
  title: "丹格朗刻字贴纸：不用印刷的 K3 安全标识",
  name: "刻字贴纸",
  seoTitle: "丹格朗刻字贴纸与 K3 安全标识",
  description:
    "用于 K3 安全标识、玻璃、车辆和机器标签的刻字贴纸，在丹格朗 Pasar Kemis 按颜色逐层切割。通常1至2个工作日。",
  intro:
    "照片里的标识是一家工厂订的，没有一个是印刷的。红色和蓝色是用机器从彩色贴纸上切出来的，再叠贴在白色贴纸上。这就是我们说的刻字贴纸（cutting sticker），通常1至2个工作日就能做好。我们的店在丹格朗的 Pasar Kemis。",
  category: "layanan",
  line: "digital-printing",
  publishedAt: "2026-12-08",
  readingMinutes: 4,
  // Senada dengan kepala rambu di foto: huruf putih di atas merah.
  sign: { wall: "merah", light: "putih" },
  answers: [
    {
      question: "多少钱？",
      answer: "按米计价",
      detail: "每种颜色至少一米。可以少量订购，但单价会高一些。",
    },
    {
      question: "需要多久？",
      answer: "1至2个工作日",
      detail: "通常从确认设计和价格起算。",
    },
    {
      question: "也负责安装吗？",
      answer: "可以，由我们的团队安装",
      detail: "安装费另计。您也可以自己贴。",
    },
  ],
  hero: {
    image: rambuDekat,
    full: rambu,
    alt: ALT_RAMBU,
    subject: "为工厂制作的 K3 安全标识",
    points: [
      {
        x: 51.3,
        y: 30.5,
        labelX: 58,
        labelY: 9,
        text: "红色贴纸",
      },
      {
        x: 78.6,
        y: 41.5,
        labelX: 86,
        labelY: 26,
        text: "蓝色贴纸",
      },
      {
        x: 18,
        y: 60,
        labelX: 14,
        labelY: 88,
        text: "底层是白色贴纸",
      },
    ],
  },
  cover: { image: kartu, alt: ALT_RAMBU },
  ogImage: "/artikel/jasa-cutting-sticker-tangerang/og.jpg",
  service: {
    price: "按米计价，每种颜色至少一米",
    duration: "1至2个工作日",
    durationNote: "从确认设计和价格起",
    material: "彩色贴纸，不经印刷",
    extra: { label: "也可用于", value: "玻璃和车辆" },
    examples: "工厂订购的 K3 安全标识",
  },
  order: {
    opening: "我想询问刻字贴纸的价格。",
    files: "设计文件",
    fields: [
      {
        id: "use",
        type: "choice",
        label: "用途",
        line: "用途",
        options: ["K3 安全标识", "玻璃", "车辆", "机器标签", "其他"],
      },
      {
        id: "text",
        type: "text",
        label: "文字内容",
        line: "文字",
        placeholder: "No Smoking",
      },
      {
        id: "size",
        type: "text",
        label: "尺寸和数量",
        line: "尺寸和数量",
        placeholder: "30 × 20 cm，10 张",
      },
      {
        id: "colors",
        type: "text",
        label: "颜色",
        line: "颜色",
        placeholder: "红、蓝、白",
      },
      {
        id: "install",
        type: "choice",
        label: "安装",
        line: "安装",
        options: ["自己贴", "由 Mia Printing 团队安装", UNKNOWN.zh],
      },
      {
        id: "address",
        type: "text",
        label: "地址（如需安装）",
        line: "地址",
        placeholder: "街道和区",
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
    title: "发来文字内容和尺寸，我们为您计算价格",
    text: "也请告诉我们颜色和要贴的位置。如果需要我们的团队安装，请附上地址。",
    visit:
      "欢迎到店看贴纸样品。做好的订单也在这里取，除非由我们的团队上门安装。",
    note: "先咨询也没问题。",
  },
  toc: [
    { id: "by-colour", title: "一块标识由三张贴纸组成" },
    { id: "price", title: "按米、按颜色计价" },
    { id: "when-to-print", title: "什么时候更适合印刷" },
    { id: "installing", title: "自己贴，还是我们来装" },
    { id: "how-to-order", title: "下单方式" },
    { id: "questions", title: "问答" },
  ],
  Body,
}

function Body() {
  const { email } = CONTACT

  return (
    <>
      <H2 id="by-colour">一块标识由三张贴纸组成</H2>
      <P>
        标识的文件是工厂提供的，所以我们只需要按颜色拆分。比如一块禁烟标识，就会拆成三张。
      </P>
      <ColorLayers
        title="按颜色拆分的禁烟标识"
        layers={[
          { color: "红色", part: "标题栏、圆圈和文字" },
          { color: "蓝色", part: "边框和香烟图案" },
          { color: "白色", part: "底层，与标识同样大小" },
        ]}
        note="根据照片中的标识绘制。"
      >
        三种颜色就是三张。价格也是据此计算的。
      </ColorLayers>
      <P>
        最难的是文字。照片里的一块 WARNING 标识有 87
        个小字母，因为文字是两种语言的。机器只切出轮廓，字母之间多余的贴纸，包括
        a、e、o 里面的小孔，都要一个一个用手揭掉。
      </P>
      <Photo
        image={hurufKecil}
        alt="WARNING 标识的特写，白色贴纸上有两种语言的蓝色小字"
        caption="与上面同一张照片，放大后。"
        points={[
          {
            x: 87,
            y: 33,
            labelX: 78,
            labelY: 9,
            text: "大块区域，揭得快",
          },
          {
            x: 57.8,
            y: 91.5,
            labelX: 82,
            labelY: 84,
            labelWidth: 12,
            text: "小字母，每个孔都要手揭",
          },
        ]}
      />
      <P>
        所以，如果标识上的文字可以缩短，就缩短吧。这样字可以做得更大，标识也能在更远处看清。
      </P>

      <H2 id="price">按米、按颜色计价</H2>
      <P>
        材料按每种颜色至少一米计算。在此之上，价格取决于贴纸的尺寸和字有多小。
      </P>
      <StickerCostDrawing
        locale="zh"
        levels={[
          {
            note: "最便宜",
            title: "玻璃上的营业时间",
            text: "一种颜色，所以材料至少一米。字比较大。",
          },
          {
            note: "较贵",
            title: "车身上的名称和标志",
            text: "两种颜色，所以材料至少两米。",
          },
          {
            note: "最贵",
            title: "三色标识",
            text: "材料至少三米，还有很多小字。",
          },
        ]}
        caption="以上是小批量订单的例子。尺寸大或数量多时，费用会相应增加。"
      />
      <P>
        可以只订一张，但会贵一些，因为即使只用了一小部分，那一米也照样计费。想物尽其用，可以同时订同一颜色的其他贴纸，比如机器编号或房间名称。可以问问客服还能再放多少。
      </P>
      {email && (
        <MarginNote>
          对于企业客户，我们通过邮箱 <a href={emailHref(email)}>{email}</a>{" "}
          发送正式报价单和发票。
        </MarginNote>
      )}

      <H2 id="when-to-print">什么时候更适合印刷</H2>
      <P>
        一张贴纸只有一种纯色。照片和渐变无法用这种方式做，这类图案更适合印刷，比如带产品照片的
        <Link href="/zh/products#digital-printing">包装标签</Link>。
      </P>
      <P>
        颜色多的标志也要先算一算。五种颜色就是至少五米材料，即使一张小贴纸只用到一点点。试试把标志换成单色看看，如果还是很好认，就用单色版本。
      </P>

      <H2 id="installing">自己贴，还是我们来装</H2>
      <P>
        我们会在贴纸上贴好转移膜。转移膜是一层载体，能把所有字固定在原位，这样整段文字可以一次贴上，而不用一个字一个字地贴。如果您想自己贴，顺序如下。
      </P>
      <MaskingSteps
        locale="zh"
        steps={[
          {
            title: "清洁",
            text: "把表面的灰尘和油污擦干净，等它干透。",
          },
          {
            title: "贴上",
            text: "揭掉底纸，从一边开始慢慢把贴纸贴上。",
          },
          {
            title: "刮平",
            text: "用塑料卡片从中间向边缘刮，直到每个字都贴牢。",
          },
          {
            title: "揭下转移膜",
            text: "贴着表面低角度慢慢往回揭。如果有字跟着翘起来，就再刮一遍。",
          },
        ]}
      />
      <P>
        车身和大面积玻璃自己贴比较难。我们的团队可以上门安装，安装费另计。聊天时请告诉我们地址，方便一并计算。
      </P>

      <H2 id="how-to-order">下单方式</H2>
      <P>请通过 WhatsApp 发来以下资料：</P>
      <Checklist
        items={[
          "打好字的文字内容。如果有很多块标识，一块一行。",
          "如果有设计文件，最好是 CDR、AI 或 PDF。",
          "想要的尺寸、数量和颜色。",
          "要贴在哪里，比如玻璃、机器铭牌或车身。",
        ]}
      />
      <OrderForm />
      <P>
        我们会回复价格。设计和价格确认后，贴纸通常1至2个工作日就能做好。几百张的订单需要更长时间，所以请一开始就告诉我们数量和日期。
      </P>

      <H2 id="questions">问答</H2>
      <Faq
        items={[
          {
            question: "和印刷的 vinyl 贴纸有什么不同？",
            answer:
              "通常所说的 vinyl 贴纸是印刷的，图案来自墨水。刻字贴纸不经印刷，颜色来自贴纸本身，机器直接从贴纸上切出文字或形状。",
          },
          {
            question: "玻璃上会有底色吗？",
            answer: "不会。只有字贴在上面，字与字之间的玻璃依然透明。",
          },
          {
            question: "颜色能和我们的标志一致吗？",
            answer:
              "这取决于我们现有的贴纸。发来标志，客服会帮您找最接近的颜色。",
          },
          {
            question: "还没有设计，可以帮忙吗？",
            answer: "可以。发来文字内容和您喜欢的样例，客服会协助准备。",
          },
          {
            question: "K3 安全标识必须贴在哪里？",
            answer:
              "贴在容易看到、容易读的地方。这是印尼《工作安全法》（1970 年第 1 号法律第 14 条）的要求，具体位置按劳动监察员或 K3 专员的指示。",
          },
          {
            question: "丹格朗以外的地方可以安装吗？",
            answer: "请先发来地址，客服会确认时间安排和费用。",
          },
        ]}
      />
    </>
  )
}

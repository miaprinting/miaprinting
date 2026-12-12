/**
 * Versi bahasa Mandarin artikel `jasa-huruf-timbul-led-tangerang.tsx`: huruf
 * timbul LED untuk logo kantor, dari proyek PT Global Inti Solusindo.
 *
 * Isinya terjemahan artikel Indonesianya, dengan fakta yang sama persis.
 * Kalau artikel Indonesianya berubah, ubah juga file ini (lihat bagian
 * "Versi bahasa lain" di `PANDUAN.md`). Foto, penanda, dan alat bantunya
 * sama; hanya teksnya yang diterjemahkan.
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
  PhotoPair,
} from "@/components/artikel/article-blocks"
import { LetterCount } from "@/components/artikel/letter-count"
import { OrderForm } from "@/components/artikel/order-form"
import { Schedule } from "@/components/artikel/schedule"
import { TryName } from "@/components/artikel/try-name"
import { WallFitTool } from "@/components/artikel/wall-fit-tool"
import { CONTACT, emailHref } from "@/lib/contact"
import { UNKNOWN } from "@/lib/order"

import hasil from "@/public/artikel/jasa-huruf-timbul-led-tangerang/huruf-timbul-led-menyala.webp"
import hasilDekat from "@/public/artikel/jasa-huruf-timbul-led-tangerang/huruf-timbul-led-menyala-dekat.webp"
import jalurKabel from "@/public/artikel/jasa-huruf-timbul-led-tangerang/jalur-kabel-huruf-timbul.webp"
import pemasangan from "@/public/artikel/jasa-huruf-timbul-led-tangerang/pemasangan-huruf-timbul.webp"
import pemasanganDekat from "@/public/artikel/jasa-huruf-timbul-led-tangerang/pemasangan-huruf-timbul-dekat.webp"
import pola from "@/public/artikel/jasa-huruf-timbul-led-tangerang/pola-posisi-huruf-timbul.webp"
import polaDekat from "@/public/artikel/jasa-huruf-timbul-led-tangerang/pola-posisi-huruf-timbul-dekat.webp"

const ALT_HASIL =
  "Mia Printing 制作的绿色发光 LED 立体字，组成 GIS 标志和 PT. Global Inti Solusindo 字样"

export const article: Article = {
  slug: "3d-led-letters-tangerang",
  locale: "zh",
  title: "丹格朗 LED 立体发光字：半天装好 21 个字",
  name: "办公室 LED 立体发光字",
  seoTitle: "丹格朗办公室 LED 立体发光字",
  description:
    "用于办公室标志的 LED 立体发光字，由丹格朗 Pasar Kemis 的 Mia Printing 制作并安装。通常1至2周，可以夜间安装。",
  intro:
    "PT Global Inti Solusindo 这个名称有 21 个字母，每个字母都有自己的电线。这张照片里看不到电线，因为我们把它们都藏进了墙里。安装用了半天，从确认价格到安装通常需要1至2周。我们的店在丹格朗的 Pasar Kemis。",
  category: "layanan",
  line: "reklame",
  publishedAt: "2026-12-06",
  updatedAt: "2026-12-07",
  readingMinutes: 3,
  // Senada dengan dinding kantor dan nyala hijau di foto utama.
  sign: { wall: "putih", light: "hijau" },
  answers: [
    {
      question: "多少钱？",
      answer: "按项目报价",
      detail: "含安装费。",
    },
    {
      question: "需要多久？",
      answer: "1至2周",
      detail: "通常从确认价格到安装完成。",
    },
    {
      question: "办公室正在使用？",
      answer: "可以夜间或周末安装",
      detail: "由我们自己的团队安装。",
    },
  ],
  hero: {
    image: hasilDekat,
    full: hasil,
    alt: ALT_HASIL,
    subject: "PT Global Inti Solusindo",
    points: [
      {
        x: 36,
        y: 38,
        labelX: 19,
        labelY: 14,
        text: "标志和文字都是亚克力",
      },
      {
        x: 83,
        y: 67.5,
        labelX: 85,
        labelY: 45,
        // Cukup sempit supaya tidak menutupi logonya.
        labelWidth: 10,
        text: "每个字都有自己的灯",
      },
      { x: 42, y: 94, labelX: 57.5, labelY: 94, text: "走线位置" },
    ],
  },
  cover: { image: hasil, alt: ALT_HASIL },
  ogImage: "/artikel/jasa-huruf-timbul-led-tangerang/og.jpg",
  service: {
    price: "按项目报价，含安装",
    duration: "1至2周",
    durationNote: "到安装完成",
    material: "亚克力，LED 灯装在字内",
    extra: { label: "保修", value: "3 个月" },
    examples: "PT Global Inti Solusindo",
  },
  order: {
    opening: "我想为我们办公室的 LED 立体发光字询价。",
    files: "照片和标志",
    fields: [
      {
        id: "name",
        type: "text",
        label: "公司名称",
        line: "公司名称",
        placeholder: "PT Global Inti Solusindo",
      },
      {
        id: "wall",
        type: "choice",
        label: "墙面类型",
        line: "墙面",
        options: ["砖墙", "隔断墙", UNKNOWN.zh],
      },
      {
        id: "size",
        type: "text",
        label: "墙面尺寸",
        line: "墙面尺寸",
        placeholder: "大概的宽和高",
      },
      {
        id: "address",
        type: "text",
        label: "办公室地址",
        line: "办公室地址",
        placeholder: "大楼名称和街道",
      },
      {
        id: "date",
        type: "date",
        label: "最晚安装日期（如果有）",
        line: "最晚安装日期",
      },
    ],
  },
  cta: {
    title: "发来墙面照片，我们为您报价",
    text: "请附上标志和办公室地址。我们会回复建议尺寸和含安装的价格。",
    visit:
      "欢迎到店看材料样品或商量尺寸。如果没时间，直接在 WhatsApp 上发来墙面照片和标志就行。",
    note: "先咨询也没问题。",
  },
  toc: [
    { id: "project", title: "那 21 个字是怎么装的" },
    { id: "price", title: "价格为什么不同" },
    { id: "logo-or-name", title: "只做标志，还是加上全名？" },
    { id: "how-to-order", title: "下单方式" },
    { id: "questions", title: "问答" },
  ],
  Body,
}

function Body() {
  const { email } = CONTACT

  return (
    <>
      <H2 id="project">那 21 个字是怎么装的</H2>
      <P>
        这些字分两步安装。先按照纸模板，把装灯的后壳一个一个用螺丝固定在墙上；等所有电线都处理好，再装上面板。
      </P>
      <PhotoPair
        photos={[
          {
            image: polaDekat,
            full: pola,
            alt: "Mia Printing 的安装师傅沿着办公室墙上的蓝色纸模板安装立体字",
            caption: "字母 L 正在对准纸模板。上方的 GIS 标志已经装好。",
            points: [
              {
                x: 41,
                y: 12,
                labelX: 21,
                labelY: 10,
                text: "标志，还没装面板",
              },
              { x: 46, y: 68, labelX: 35, labelY: 92, text: "字母 L" },
              { x: 80, y: 62, labelX: 84, labelY: 86, text: "纸模板" },
            ],
          },
          {
            image: pemasanganDekat,
            full: pemasangan,
            alt: "两位 Mia Printing 的安装师傅在办公室墙上整理 PT. Global Inti Solusindo 立体字的电线",
            caption: "几乎所有字都装上了，电线还垂着。",
            points: [
              {
                x: 55,
                y: 19,
                labelX: 76,
                labelY: 26,
                text: "后壳，装着灯",
              },
              {
                x: 32,
                y: 72,
                labelX: 22,
                labelY: 90,
                text: "每个字的电线",
              },
            ],
          },
        ]}
      />
      <P>最难的是电线，因为每个字都有自己的电线。</P>
      <P>文字下方的墙面开了三处口，电线放进去后再封好。</P>
      <Photo
        strip
        image={jalurKabel}
        alt="亮着绿光的 PT. Global Inti Solusindo 字样下方墙上的三个细长方框"
        caption="文字下方的三个细长方框，就是墙面开口的位置。"
        // Di HP fotonya dipotong supaya kotaknya cukup besar untuk dilihat.
        plainOnPhone
        imageClassName="max-md:aspect-[3.5] max-md:object-cover max-md:object-[18%_50%]"
        points={[
          { x: 8.5, y: 79, labelX: 24, labelY: 82, text: "走线 1" },
          { x: 41, y: 77, labelX: 58, labelY: 82, text: "走线 2" },
          { x: 72, y: 75, labelX: 89, labelY: 82, text: "走线 3" },
        ]}
      />
      <P>
        所以，如果您的办公室正在装修，请在墙面刷漆之前联系我们。走线可以同时做好，墙面就不用重新刷漆。对于已经在使用的办公室，我们的团队可以在夜间或周末安装。
      </P>

      <H2 id="price">价格为什么不同</H2>
      <P>
        每个项目单独报价，并且含安装。最大的因素是字数，因为每个字都要单独制作、装灯和接线。
      </P>
      <LetterCount
        example="PT Maju Bersama"
        reference="PT Global Inti Solusindo"
      />
      <P>
        最便宜的是只做标志。加上全名后，价格会随字数增加。仅 PT Global Inti
        Solusindo 这个名称就有 21 个字母，还不算标志。
      </P>
      {email && (
        <MarginNote>
          我们通过邮箱 <a href={emailHref(email)}>{email}</a>{" "}
          发送正式报价单和发票。
        </MarginNote>
      )}

      <H2 id="logo-or-name">只做标志，还是加上全名？</H2>
      <P>
        先看墙面的宽度。窄墙上放长名称，字就会很小，标志也得跟着缩小才协调。这样的墙，不如只做标志，做大一些。
      </P>
      <WallFitTool example="PT Global Inti Solusindo" />
      <P>
        如果以后想加上名称，请一开始就告诉我们。我们可以预留位置，这样标志就不用挪动。
      </P>

      <TryName
        title="试试贵公司的名称"
        label="公司名称"
        example="贵公司"
        wall="putih"
        light="hijau"
      />

      <H2 id="how-to-order">下单方式</H2>
      <P>请通过 WhatsApp 发来以下资料：</P>
      <Checklist
        items={[
          "墙面正面照片，以及大概的宽和高。也请告诉我们是砖墙还是隔断墙，因为走线方式不同。",
          "标志，最好是原始文件（CDR、AI 或 PDF）。",
          "办公室地址，以及什么时候可以进场安装。",
        ]}
      />
      <OrderForm />
      <P>
        我们会回复建议尺寸和价格。您同意后，我们开始制作文字，团队上门安装。整个工作通常需要1至2周。
      </P>
      <Schedule question="什么时候需要装好？" done="安装完成" weeks={[1, 2]} />

      <H2 id="questions">问答</H2>
      <Faq
        items={[
          {
            question: "需要在墙上钻孔吗？",
            answer:
              "需要，每个字都用螺丝固定在墙上。如果办公室是租的，请先问问大楼管理方，墙面能否钻孔并开口走线。",
          },
          {
            question: "我们的标志很复杂，能做吗？",
            answer:
              "照片里的 GIS 标志也是弯曲的，字母还互相交叉。请先发来标志文件，我们帮您看看。",
          },
          {
            question: "还没有标志文件？",
            answer: "发来您手上最清晰的标志照片，客服会协助准备。",
          },
          {
            question: "可以用在户外吗？",
            answer: (
              <>
                可以，但材料不同。户外用的侧边是镀锌钢板。例子可以看我们的文章《
                <Link href="/zh/articles/shop-signs-tangerang">店铺招牌</Link>
                》。
              </>
            ),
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

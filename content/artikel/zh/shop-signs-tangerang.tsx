/**
 * Versi bahasa Mandarin artikel `jasa-papan-nama-toko-tangerang.tsx`: papan
 * nama toko dari huruf timbul LED, di fasad dan di tiang (pole sign).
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
import { CostDrawing } from "@/components/artikel/cost-drawing"
import { LetterHeightTool } from "@/components/artikel/letter-height-tool"
import { OrderForm } from "@/components/artikel/order-form"
import { PoleSignDrawing } from "@/components/artikel/pole-sign-drawing"
import { Schedule } from "@/components/artikel/schedule"
import { TryName } from "@/components/artikel/try-name"
import { CONTACT, emailHref } from "@/lib/contact"
import { UNKNOWN } from "@/lib/order"

import bright from "@/public/artikel/jasa-papan-nama-toko-tangerang/bright-eyewear.webp"
import brightDekat from "@/public/artikel/jasa-papan-nama-toko-tangerang/bright-eyewear-dekat.webp"
import brightRangka from "@/public/artikel/jasa-papan-nama-toko-tangerang/bright-eyewear-rangka.webp"
import fasadMalam from "@/public/artikel/jasa-papan-nama-toko-tangerang/huruf-timbul-toko-menyala-malam.webp"
import neonBoxBpjs from "@/public/artikel/jasa-papan-nama-toko-tangerang/neon-box-bpjs-optik-joy.webp"
import papanFasad from "@/public/artikel/jasa-papan-nama-toko-tangerang/papan-nama-toko-huruf-timbul.webp"
import poleSign from "@/public/artikel/jasa-papan-nama-toko-tangerang/pole-sign-optik-tangsel.webp"
import poleSignDekat from "@/public/artikel/jasa-papan-nama-toko-tangerang/pole-sign-optik-tangsel-dekat.webp"

const ALT_BRIGHT =
  "Mia Printing 制作的白色立体字 Bright Eyewear 和眼镜图标，装在金棕色的店铺门面上"

export const article: Article = {
  slug: "shop-signs-tangerang",
  locale: "zh",
  title: "丹格朗店铺招牌，从文字到立柱",
  name: "店铺招牌",
  seoTitle: "丹格朗店铺招牌与立柱招牌",
  description:
    "店铺用的 LED 立体发光字和立柱招牌。Mia Printing 在丹格朗 Pasar Kemis 制作文字、招牌板和立柱。通常2至4周完成。",
  intro:
    "为 Optik Tangsel，我们制作了文字和招牌板，还竖起了立柱。这样的店铺招牌从确认价格起通常需要2至4周，所以如果您的店已经定好开业日期，别太晚下单。我们的店在丹格朗的 Pasar Kemis。",
  category: "layanan",
  line: "reklame",
  publishedAt: "2026-12-06",
  updatedAt: "2026-12-13",
  readingMinutes: 3,
  // Senada dengan fasad cokelat dan huruf putih Bright Eyewear.
  sign: { wall: "cokelat", light: "putih" },
  answers: [
    {
      question: "多少钱？",
      answer: "按项目报价",
      detail: "含安装费。",
    },
    {
      question: "需要多久？",
      answer: "2至4周",
      detail: "通常从确认价格到安装完成。",
    },
    {
      question: "也负责安装吗？",
      answer: "是的，由我们自己的团队安装",
      detail: "包括立柱的安装。",
    },
  ],
  hero: {
    image: brightDekat,
    full: bright,
    alt: ALT_BRIGHT,
    subject: "Bright Eyewear",
    points: [
      {
        x: 49.4,
        y: 75,
        labelX: 29,
        labelY: 21,
        labelWidth: 12,
        text: "字装在框架上，不直接装在墙上",
      },
      {
        x: 55.5,
        y: 32,
        labelX: 66,
        labelY: 13,
        text: "墙面是波纹板",
      },
      {
        x: 69,
        y: 70,
        labelX: 80,
        labelY: 47,
        text: "眼镜图标与文字材质相同",
      },
    ],
  },
  cover: { image: papanFasad, alt: ALT_BRIGHT },
  ogImage: "/artikel/jasa-papan-nama-toko-tangerang/og.jpg",
  service: {
    price: "按项目报价，含安装",
    duration: "2至4周",
    durationNote: "到安装完成",
    material: "亚克力面板，镀锌钢板侧边",
    extra: { label: "保修", value: "3 个月" },
    examples: "Optik Tangsel 和 Bright Eyewear",
  },
  order: {
    opening: "我想为我的店铺招牌询价。",
    files: "照片和标志",
    fields: [
      {
        id: "name",
        type: "text",
        label: "店名",
        line: "店名",
        placeholder: "Optik Tangsel",
      },
      {
        id: "place",
        type: "choice",
        label: "安装位置",
        line: "安装位置",
        options: ["门面", "立柱", UNKNOWN.zh],
      },
      {
        id: "address",
        type: "text",
        label: "店铺地址",
        line: "店铺地址",
        placeholder: "街道和区",
      },
      {
        id: "date",
        type: "date",
        label: "开业日期（如果有）",
        line: "开业日期",
      },
    ],
  },
  cta: {
    title: "发来店铺照片，我们为您报价",
    text: "请附上标志和地址。我们会回复建议尺寸和含安装的价格。",
    visit:
      "欢迎到店看材料样品或商量尺寸。如果您走不开，直接在 WhatsApp 上发来所有资料，我们的团队会上门安装。",
    note: "先咨询也没问题。",
  },
  toc: [
    { id: "optik-tangsel", title: "Optik Tangsel：门面和立柱" },
    { id: "bright-eyewear", title: "Bright Eyewear：波纹墙面" },
    { id: "price", title: "价格为什么不同" },
    {
      id: "when-you-do-not-need-a-pole-sign",
      title: "什么时候不需要立柱招牌",
    },
    { id: "how-to-order", title: "下单方式" },
    { id: "questions", title: "问答" },
  ],
  Body,
}

function Body() {
  const { email } = CONTACT

  return (
    <>
      <H2 id="optik-tangsel">Optik Tangsel：门面和立柱</H2>
      <P>
        Optik Tangsel
        的店名装在两个地方。门面上的那个带有标志里的椭圆线条；立柱上的只有店名，所以文字可以做到和招牌板一样大。
      </P>
      <PhotoPair
        photos={[
          {
            image: poleSignDekat,
            full: poleSign,
            alt: "Mia Printing 制作的 Optik Tangsel 立柱招牌，红色招牌板上的白色立体字，白天拍摄",
            caption: "白天的立柱招牌。文字、招牌板和立柱都由我们制作。",
            zoomClassName: "top-auto bottom-3",
            points: [
              { x: 40, y: 24, labelX: 22, labelY: 12, text: "文字" },
              { x: 91, y: 14, labelX: 74, labelY: 6, text: "招牌板" },
              { x: 58, y: 63, labelX: 78, labelY: 63, text: "立柱" },
              {
                x: 9,
                y: 80,
                labelX: 29,
                labelY: 92,
                text: "安装门面用的脚手架",
              },
            ],
          },
          {
            image: fasadMalam,
            full: fasadMalam,
            alt: "夜晚店铺门面上亮起白光的 Optik Tangsel LED 立体字和椭圆线条",
            caption: "夜晚的门面。",
            zoomClassName: "top-auto bottom-3",
            points: [
              {
                x: 55,
                y: 28.5,
                labelX: 34,
                labelY: 13,
                text: "椭圆线条也会亮",
              },
              {
                x: 93,
                y: 62,
                labelX: 58,
                labelY: 80,
                text: "红色面板几乎看不见",
              },
            ],
          },
        ]}
      />
      <P>
        最难的是高处安装。门面需要搭脚手架，在白天那张照片的左侧角落还能看到。
      </P>
      <P>
        再看夜晚的照片。红色面板几乎消失，只有亮起的部分能看清。我们在椭圆线条里也装了灯，所以标志的形状保持完整。
      </P>
      <MarginNote>
        如果您的标志除了店名还有重要的部分，请一开始就告诉我们，这样那部分也能亮起来。
      </MarginNote>

      <H2 id="bright-eyewear">Bright Eyewear：波纹墙面</H2>
      <P>
        如果把字直接装在那样的墙上，有的会凸出来，有的会陷进去。所以我们把字装在立于墙前的框架上。
      </P>
      <Photo
        image={brightRangka}
        alt="Bright Eyewear 文字的特写，后面有细细的深色框架"
        caption="与上面同一张照片，放大后。"
        points={[
          {
            x: 29,
            y: 35,
            labelX: 29,
            labelY: 12,
            text: "字后面的框架",
          },
          { x: 51.7, y: 94, labelX: 64, labelY: 94, text: "框架的支脚" },
          { x: 78, y: 23, labelX: 62, labelY: 12, text: "眼镜图标" },
        ]}
      />
      <P>
        框架又细又暗，只有把照片放大才看得到。眼镜图标和文字用的是同一种材料。
      </P>

      <TryName
        title="试试您的店名"
        label="店名"
        example="您的店"
        wall="cokelat"
        light="putih"
      />

      <H2 id="price">价格为什么不同</H2>
      <P>每个项目单独报价，依据是字数、字高和安装难度。</P>
      <CostDrawing
        locale="zh"
        levels={[
          {
            note: "最便宜",
            title: "门面上的短店名",
            text: "用梯子就够得着的高度。",
          },
          {
            note: "较贵",
            title: "装在高楼层",
            text: "需要搭脚手架，安装时间更长。",
          },
          {
            note: "最贵",
            title: "立柱招牌",
            text: "还要制作招牌板和立柱。",
          },
        ]}
      />
      <P>
        Optik JOY Express 的 BPJS
        灯箱就属于中间这一种。它装在高楼层，在雨棚上方，所以我们搭了脚手架来安装。
      </P>
      <Photo
        image={neonBoxBpjs}
        alt="Mia Printing 制作的 Optik JOY Express 门面白色灯箱，写着 Melayani Peserta BPJS Kesehatan，下方是红色雨棚"
        caption="灯箱正好占满两根柱子之间的宽度。"
        plainOnPhone
        points={[
          { x: 80, y: 66, labelX: 80, labelY: 90, text: "灯箱" },
          { x: 40, y: 85, labelX: 30, labelY: 92, text: "雨棚" },
          { x: 4, y: 35, labelX: 11, labelY: 90, text: "柱子" },
        ]}
      />
      <P>
        如果预算有限，只装店名就好。电话号码和服务项目从马路上看不清，做成前窗上的
        <Link href="/zh/articles/cutting-sticker-tangerang">贴纸</Link>
        效果更好。聊天时告诉我们您的预算，我们可以直接建议合适的尺寸。
      </P>
      {email && (
        <MarginNote>
          对于企业客户，我们通过邮箱 <a href={emailHref(email)}>{email}</a>{" "}
          发送正式报价单和发票。
        </MarginNote>
      )}

      <H2 id="when-you-do-not-need-a-pole-sign">什么时候不需要立柱招牌</H2>
      <PoleSignDrawing
        locale="zh"
        facade="如果您的店在一排店屋中，行人就从门前经过，先不要装立柱招牌。门面招牌就够了，这笔钱用来把字做大更划算。"
        pole="当建筑离马路较远或被树挡住，门面招牌要走到跟前才看得清时，立柱招牌才值得。"
      />
      <LetterHeightTool>
        字的大小要看阅读距离。每 10 米大约需要 8 cm 的字高，所以要在 30
        米外看清楚，字高大约需要 25 cm。
      </LetterHeightTool>

      <H2 id="how-to-order">下单方式</H2>
      <P>请通过 WhatsApp 发来以下资料：</P>
      <Checklist
        items={[
          "店面照片。请从马路对面拍，这样我们能看到可能挡住招牌的东西。",
          "标志，最好是原始文件（CDR、AI 或 PDF）。",
          "店铺地址，方便我们把安装费算进去。",
        ]}
      />
      <OrderForm />
      <P>
        我们会回复建议尺寸和价格。您同意后，我们开始制作文字，团队上门安装。离开前我们会测试每一盏灯。
      </P>
      <P>
        从确认价格到安装通常需要2至4周。如果您的店已经定好开业日期，提前一个月联系我们比较稳妥。
      </P>
      <Schedule
        question="您的店哪天开业？"
        done="开业"
        weeks={[2, 4]}
        chatMonthBefore
      />

      <H2 id="questions">问答</H2>
      <Faq
        items={[
          {
            question: "字是用什么材料做的？",
            answer:
              "正面是亚克力，侧边是镀锌钢板，LED 灯装在字的里面。Optik Tangsel 和 Bright Eyewear 用的就是这种材料。保修 3 个月。",
          },
          {
            question: "我还没有标志，可以帮忙吗？",
            answer: "可以。发来店名和您喜欢的字体样例，客服会协助准备。",
          },
          {
            question: "店铺招牌要交广告税吗？",
            answer:
              "这取决于当地规定。固定在建筑上或放在自家场地内的商号招牌，如果尺寸符合当地法规，可以免缴广告税。下单前，尤其是立柱招牌，请先向地方税务机构（Bapenda）确认。",
          },
          {
            question: "丹格朗以外的地方可以安装吗？",
            answer: "请先发来地址，客服会确认时间安排和费用。",
          },
          {
            question: "可以做办公室室内用的吗？",
            answer: (
              <>
                可以。一个例子是 PT Global Inti Solusindo
                的标志，详情见我们的文章《
                <Link href="/zh/articles/3d-led-letters-tangerang">
                  办公室 LED 立体发光字
                </Link>
                》。
              </>
            ),
          },
        ]}
      />
    </>
  )
}

/**
 * Versi bahasa Jepang artikel `jasa-cutting-sticker-tangerang.tsx`: cutting
 * sticker untuk rambu K3, kaca, kendaraan, dan label mesin.
 *
 * Isinya terjemahan artikel Indonesianya, dengan fakta yang sama persis.
 * Kalau artikel Indonesianya berubah, ubah juga file ini (lihat bagian
 * "Versi bahasa lain" di `PANDUAN.md`). Foto, penanda, dan alat bantunya
 * sama; hanya teksnya yang diterjemahkan.
 *
 * Produknya disebut "カッティングステッカー" (cutting sticker), bukan stiker
 * vinyl: warnanya dari lembaran stiker yang dipotong mesin, tidak dicetak.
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
  "白い下地に赤と青のカッティングステッカーで作った、WARNINGやNO SMOKING AREAと書かれた安全標識（K3）の束。Mia Printing製作"

export const article: Article = {
  slug: "cutting-sticker-tangerang",
  locale: "ja",
  title: "タンゲランのカッティングステッカー：印刷しない安全標識（K3）",
  name: "カッティングステッカー",
  seoTitle: "タンゲランのカッティングステッカー・安全標識",
  description:
    "安全標識（K3）、ガラス、車両、機械ラベル向けのカッティングステッカー。タンゲランのPasar Kemisで色ごとにカットします。通常1～2営業日。",
  intro:
    "この写真の標識は工場からのご注文で、どれも印刷していません。赤と青は色付きのステッカーシートから機械でカットし、白いステッカーの上に重ねて貼っています。これが当店のいうカッティングステッカーで、通常1～2営業日で仕上がります。当店はタンゲランのPasar Kemisにあります。",
  category: "layanan",
  line: "digital-printing",
  publishedAt: "2026-12-08",
  readingMinutes: 4,
  // Senada dengan kepala rambu di foto: huruf putih di atas merah.
  sign: { wall: "merah", light: "putih" },
  answers: [
    {
      question: "いくらですか？",
      answer: "メートル単位の価格",
      detail:
        "1色につき最低1メートル。少量でも注文できますが、1枚あたりは割高になります。",
    },
    {
      question: "どのくらいかかりますか？",
      answer: "1～2営業日",
      detail: "通常、デザインと価格の承認から。",
    },
    {
      question: "取り付けもしてもらえますか？",
      answer: "はい、当店のチームが行います",
      detail: "取付費は別途。ご自分で貼ることもできます。",
    },
  ],
  hero: {
    image: rambuDekat,
    full: rambu,
    alt: ALT_RAMBU,
    subject: "工場向けの安全標識（K3）",
    points: [
      {
        x: 51.3,
        y: 30.5,
        labelX: 58,
        labelY: 9,
        text: "赤いステッカーから",
      },
      {
        x: 78.6,
        y: 41.5,
        labelX: 86,
        labelY: 26,
        text: "青いステッカーから",
      },
      {
        x: 18,
        y: 60,
        labelX: 14,
        labelY: 88,
        text: "下地は白いステッカー",
      },
    ],
  },
  cover: { image: kartu, alt: ALT_RAMBU },
  ogImage: "/artikel/jasa-cutting-sticker-tangerang/og.jpg",
  service: {
    price: "メートル単位の価格、1色につき最低1メートル",
    duration: "1～2営業日",
    durationNote: "デザインと価格の承認から",
    material: "色付きのステッカー（印刷なし）",
    extra: { label: "ほかの用途", value: "ガラス、車両" },
    examples: "工場からご注文の安全標識（K3）",
  },
  order: {
    opening: "カッティングステッカーの見積もりをお願いします。",
    files: "デザインデータ",
    fields: [
      {
        id: "use",
        type: "choice",
        label: "用途",
        line: "用途",
        options: ["安全標識（K3）", "ガラス", "車両", "機械ラベル", "その他"],
      },
      {
        id: "text",
        type: "text",
        label: "文言",
        line: "文言",
        placeholder: "No Smoking",
      },
      {
        id: "size",
        type: "text",
        label: "サイズと数量",
        line: "サイズと数量",
        placeholder: "30 × 20 cm、10枚",
      },
      {
        id: "colors",
        type: "text",
        label: "色",
        line: "色",
        placeholder: "赤、青、白",
      },
      {
        id: "install",
        type: "choice",
        label: "取り付け",
        line: "取り付け",
        options: ["自分で貼る", "Mia Printingのチームが取り付け", UNKNOWN.ja],
      },
      {
        id: "address",
        type: "text",
        label: "住所（取り付けを希望する場合）",
        line: "住所",
        placeholder: "通りと地区",
      },
      {
        id: "date",
        type: "date",
        label: "必要な日（あれば）",
        line: "必要な日",
      },
    ],
  },
  cta: {
    title: "文言とサイズを送っていただければ、価格を計算します",
    text: "色と貼る場所も教えてください。当店のチームの取り付けをご希望の場合は、住所もお送りください。",
    visit:
      "ステッカーのサンプルを見にご来店いただくのも歓迎です。仕上がった品も、当店のチームが取り付ける場合を除き、店舗でのお受け取りとなります。",
    note: "まずはご質問だけでも大丈夫です。",
  },
  toc: [
    { id: "by-colour", title: "標識は3枚のステッカーでできている" },
    { id: "price", title: "メートル単位・色ごとの価格" },
    { id: "when-to-print", title: "印刷のほうが向いている場合" },
    { id: "installing", title: "自分で貼るか、取り付けを頼むか" },
    { id: "how-to-order", title: "ご注文方法" },
    { id: "questions", title: "よくある質問" },
  ],
  Body,
}

function Body() {
  const { email } = CONTACT

  return (
    <>
      <H2 id="by-colour">標識は3枚のステッカーでできている</H2>
      <P>
        標識のデータは工場からいただいたので、当店は色ごとに分けるだけでした。たとえば禁煙の標識は3枚になります。
      </P>
      <ColorLayers
        title="色ごとに分けた禁煙の標識"
        layers={[
          { color: "赤", part: "見出し、円、文字" },
          { color: "青", part: "枠とたばこの絵" },
          { color: "白", part: "下地（標識と同じ大きさ）" },
        ]}
        note="写真の標識をもとに描いています。"
      >
        3色なら3枚です。価格もそこから計算します。
      </ColorLayers>
      <P>
        いちばん大変なのは文字です。写真のWARNINGの標識1枚には、文言が2か国語のため87個の小さな文字があります。機械が切るのは輪郭だけです。文字の間に残ったステッカーは、a、e、oの中の穴も含めて、1つずつ手ではがします。
      </P>
      <Photo
        image={hurufKecil}
        alt="WARNINGの標識の拡大写真。白いステッカーに2か国語の青い小さな文字"
        caption="上と同じ写真を拡大したもの。"
        points={[
          {
            x: 87,
            y: 33,
            labelX: 78,
            labelY: 9,
            text: "広い部分はすぐはがせる",
          },
          {
            x: 57.8,
            y: 91.5,
            labelX: 82,
            labelY: 84,
            labelWidth: 12,
            text: "小さな文字は穴を1つずつ手で",
          },
        ]}
      />
      <P>
        ですから、標識の文言を短くできるなら短くしましょう。文字を大きくでき、より遠くから読めるようになります。
      </P>

      <H2 id="price">メートル単位・色ごとの価格</H2>
      <P>
        材料費は1色につき最低1メートル分かかります。そのうえで、ステッカーの大きさと文字の細かさで価格が変わります。
      </P>
      <StickerCostDrawing
        locale="ja"
        levels={[
          {
            note: "いちばん安い",
            title: "ガラスに営業時間",
            text: "1色なので材料は最低1メートル。文字は大きめ。",
          },
          {
            note: "やや高い",
            title: "車に名前とロゴ",
            text: "2色なので材料は最低2メートル。",
          },
          {
            note: "いちばん高い",
            title: "3色の標識",
            text: "材料は最低3メートルで、小さな文字が多い。",
          },
        ]}
        caption="少量のご注文の例です。サイズが大きい場合や数量が多い場合は、その分費用が上がります。"
      />
      <P>
        1枚だけでも注文できますが、割高になります。少ししか使わなくても、1メートル分の料金がかかるからです。無駄なく使うには、機械番号や部屋名など、同じ色のほかのステッカーも一緒にご注文ください。あとどれくらい入るかは担当者にお尋ねください。
      </P>
      {email && (
        <MarginNote>
          法人のお客様には、正式な見積書と請求書を
          <a href={emailHref(email)}>{email}</a>
          からメールでお送りします。
        </MarginNote>
      )}

      <H2 id="when-to-print">印刷のほうが向いている場合</H2>
      <P>
        ステッカーシートは単色です。写真やグラデーションはこの方法では作れないので、そのような絵柄は印刷のほうが向いています。たとえば、商品の写真が入った
        <Link href="/ja/products#digital-printing">パッケージのラベル</Link>
        などです。
      </P>
      <P>
        色数の多いロゴも、先に検討が必要です。5色なら、小さなステッカー1枚に少ししか使わなくても、材料は最低5メートル分になります。ロゴを1色にして見てみてください。それでもわかりやすければ、その版を使いましょう。
      </P>

      <H2 id="installing">自分で貼るか、取り付けを頼むか</H2>
      <P>
        ステッカーには転写シートを貼ってお渡しします。転写シートは文字をすべて定位置に保つ台紙のようなもので、1文字ずつではなく、文言をまとめて一度に貼れます。ご自分で貼る場合の手順は次のとおりです。
      </P>
      <MaskingSteps
        locale="ja"
        steps={[
          {
            title: "きれいにする",
            text: "表面のほこりや油分を拭き取り、乾くまで待ちます。",
          },
          {
            title: "貼る",
            text: "台紙をはがし、片側からゆっくりステッカーを貼ります。",
          },
          {
            title: "こする",
            text: "プラスチックのカードで中央から端へこすり、すべての文字を密着させます。",
          },
          {
            title: "転写シートをはがす",
            text: "低い角度でゆっくりはがします。文字が一緒に浮いてきたら、もう一度こすります。",
          },
        ]}
      />
      <P>
        車体や広いガラスはご自分で貼るのが難しくなります。当店のチームが取り付けでき、取付費は別途です。チャットの際に住所をお知らせいただければ、合わせてお見積もりします。
      </P>

      <H2 id="how-to-order">ご注文方法</H2>
      <P>WhatsAppで次のものを送ってください：</P>
      <Checklist
        items={[
          "文言をテキストで。標識が多い場合は、1枚につき1行で。",
          "デザインデータがあれば、できればCDR、AI、PDFで。",
          "ご希望のサイズ、数量、色。",
          "貼る場所。たとえばガラス、機械のプレート、車体など。",
        ]}
      />
      <OrderForm />
      <P>
        価格をお返事します。デザインと価格をご承認いただければ、ステッカーは通常1～2営業日で仕上がります。数百枚のご注文はもっと時間がかかるので、数量と日付を最初にお知らせください。
      </P>

      <H2 id="questions">よくある質問</H2>
      <Faq
        items={[
          {
            question: "いわゆるビニールステッカーとの違いは？",
            answer:
              "一般にビニールステッカーと呼ばれるものは印刷で、絵柄はインクで表現します。カッティングステッカーは印刷しません。色はステッカーシートそのものの色で、機械が文字や形を直接切り抜きます。",
          },
          {
            question: "ガラスに背景は残りますか？",
            answer:
              "いいえ。貼られるのは文字だけなので、文字の間のガラスは透明なままです。",
          },
          {
            question: "ロゴと同じ色にできますか？",
            answer:
              "当店にあるステッカーシートによります。ロゴを送っていただければ、担当者がいちばん近い色を確認します。",
          },
          {
            question: "デザインがまだありません。手伝ってもらえますか？",
            answer:
              "はい。文言とお好みの例を送ってください。担当者が準備をお手伝いします。",
          },
          {
            question: "安全標識（K3）はどこに貼る必要がありますか？",
            answer:
              "見やすく読みやすい場所です。インドネシアの労働安全法（1970年法律第1号第14条）でそう定められており、具体的な位置は労働監督官やK3専門家の指示に従います。",
          },
          {
            question: "タンゲラン以外でも取り付けできますか？",
            answer:
              "まず住所をお送りください。担当者が日程と費用を確認します。",
          },
        ]}
      />
    </>
  )
}

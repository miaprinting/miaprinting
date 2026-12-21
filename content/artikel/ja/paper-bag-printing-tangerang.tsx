/**
 * Versi bahasa Jepang artikel `cetak-paper-bag-tangerang.tsx`: paper bag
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
  "AI生成画像：Klinik Medika Utamaと印刷された白い紙袋。青緑色のロープの持ち手と金属のハトメ付きで、クリニックの受付カウンターに置かれている"

export const article: Article = {
  slug: "paper-bag-printing-tangerang",
  locale: "ja",
  title: "タンゲランの紙袋印刷：クリニックや会社のイベントに",
  name: "紙袋",
  seoTitle: "タンゲランの紙袋印刷・クリニック向け",
  description:
    "クリニックや薬局、会社のイベント向けのロゴ入り紙袋。サイズは自由、少量のご注文も可能で、通常3～5営業日で仕上がります。タンゲランのPasar Kemisにあります。",
  intro:
    "この画像のような紙袋を、印刷から仕上げまで当店で作っています。1枚ずつ手で折り、のり付けしています。画像そのものは見本としてAIで作ったもので、お客様のご注文の写真ではありません。これまでにクリニック、薬局、会社からご注文をいただいています。通常3～5営業日で仕上がります。",
  category: "layanan",
  line: "offset",
  publishedAt: "2026-12-21",
  readingMinutes: 3,
  // Dinding gelap seperti tulisan biru tua di tas, huruf putih seperti
  // kertasnya.
  sign: { wall: "gelap", light: "putih" },
  answers: [
    {
      question: "1枚いくらですか？",
      answer: "ご注文ごとにお見積もり",
      detail: "数量、サイズ、紙、持ち手で決まります。",
    },
    {
      question: "最低何枚からですか？",
      answer: "少量でも大丈夫です",
      detail: "ただし1枚あたりの価格は高くなります。",
    },
    {
      question: "どのくらいかかりますか？",
      answer: "3～5営業日",
      detail: "通常、デザインと価格の承認から。",
    },
  ],
  hero: {
    image: tasDekat,
    full: tas,
    alt: ALT_TAS,
    subject: "AI生成画像（ご注文品ではありません）",
    ai: true,
    points: [
      { x: 45.1, y: 19.8, labelX: 31, labelY: 20, text: "ロープの持ち手" },
      { x: 43, y: 31.4, labelX: 24, labelY: 35, text: "金属のハトメ" },
      {
        x: 64,
        y: 58.5,
        labelX: 81,
        labelY: 47,
        labelWidth: 12,
        text: "側面の折り目、手でのり付け",
      },
      {
        x: 47.8,
        y: 88,
        labelX: 24,
        labelY: 88,
        text: "連絡先はわざとぼかしています",
      },
    ],
  },
  cover: { image: tasSampul, alt: ALT_TAS, ai: true },
  ogImage: "/artikel/cetak-paper-bag-tangerang/og.jpg",
  service: {
    price: "ご注文ごとにお見積もり、数量・サイズ・紙・持ち手で決まります",
    duration: "3～5営業日",
    durationNote: "デザインと価格の承認から",
    material: "アートポスト、アイボリー、茶クラフト、コートボール",
    extra: { label: "サイズ", value: "自由、ご注文に合わせて" },
    examples: "AIで作ったクリニック用紙袋の見本",
  },
  order: {
    opening: "紙袋の見積もりをお願いします。",
    files: "ロゴとデザインデータ",
    fields: [
      {
        id: "use",
        type: "choice",
        label: "用途",
        line: "用途",
        options: ["クリニック・薬局", "会社のイベント", "店舗", "その他"],
      },
      {
        id: "qty",
        type: "text",
        label: "数量",
        line: "数量",
        placeholder: "300枚",
      },
      {
        id: "size",
        type: "text",
        label: "サイズ（幅 × マチ × 高さ、決まっていれば）",
        line: "サイズ",
        placeholder: "25 × 10 × 35 cm",
      },
      {
        id: "paper",
        type: "choice",
        label: "紙",
        line: "紙",
        options: [
          "アートポスト",
          "アイボリー",
          "茶クラフト",
          "コートボール",
          UNKNOWN.ja,
        ],
      },
      {
        id: "handle",
        type: "choice",
        label: "持ち手",
        line: "持ち手",
        options: [
          "ロープとハトメ",
          "紙ひも",
          "リボンまたは綿ロープ",
          "持ち手なし（手穴）",
          UNKNOWN.ja,
        ],
      },
      {
        id: "laminate",
        type: "choice",
        label: "PP加工",
        line: "PP加工",
        options: ["マット", "グロス", UNKNOWN.ja],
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
    title: "ロゴと数量を送っていただければ、価格を計算します",
    text: "サイズ、または袋に入れる物も教えてください。紙と持ち手は後から決めても大丈夫です。",
    visit:
      "紙の見本を見にご来店ください。仕上がった紙袋もこちらでお受け取りいただけます。",
    note: "まずはご質問だけでも大丈夫です。",
  },
  toc: [
    { id: "folded-by-hand", title: "紙袋は1枚ずつ手で折ってのり付け" },
    { id: "price", title: "少量だと1枚あたりが高くなる理由" },
    { id: "paper-and-handles", title: "紙と持ち手の選び方" },
    { id: "when-not", title: "紙袋が向かない場合" },
    { id: "how-to-order", title: "ご注文方法" },
    { id: "questions", title: "よくある質問" },
  ],
  Body,
}

function Body() {
  const { email } = CONTACT

  return (
    <>
      <H2 id="folded-by-hand">紙袋は1枚ずつ手で折ってのり付け</H2>
      <P>
        まず紙を印刷し、袋のサイズに合わせて専用に作った抜き型で裁断します。そのあとがいちばん手間のかかる工程です。側面と底の折り目も含めて、1枚ずつ手で折り、のり付けします。
      </P>
      <P>
        手作業で組み立てるため、数百枚のご注文は数十枚より時間がかかります。イベント用でしたら、日程を組めるように数量と日付を最初にお知らせください。
      </P>

      <H2 id="price">少量だと1枚あたりが高くなる理由</H2>
      <P>
        少量のご注文もできますが、1枚あたりの価格は高くなります。50枚でも1,000枚でも同じだけかかる費用があるからです。機械と刷版の準備、それに袋のサイズに合わせた抜き型です。紙も全紙で仕入れるので、使わない端材の分も計算に入ります。枚数が多いほど、これらの費用は1枚あたり薄く分けられます。
      </P>
      <PaperBagCostDrawing
        locale="ja"
        levels={[
          {
            note: "いちばん安い",
            title: "コートボール・持ち手なし、大量",
            text: "紙がいちばん安く、持ち手も付けません。",
          },
          {
            note: "やや高い",
            title: "白い紙にロープの持ち手、大量",
            text: "紙はアートポスト。ロープの穴に金属のハトメを付けます。",
          },
          {
            note: "1枚あたりいちばん高い",
            title: "同じ袋、少量",
            text: "準備、抜き型、余った紙の費用を少ない枚数で分けます。",
          },
        ]}
        caption="同じサイズの袋で比べています。袋が大きいほど紙を多く使うので、価格も上がります。"
      />
      <P>
        ですから、1年にいくつかのイベントで使うなら、まとめて注文したほうが割安です。サイズが2種類必要な場合は、サイズごとに抜き型が要ることも覚えておいてください。
      </P>
      {email && (
        <MarginNote>
          法人のお客様には、正式な見積書と請求書を
          <a href={emailHref(email)}>{email}</a>
          からメールでお送りします。
        </MarginNote>
      )}

      <H2 id="paper-and-handles">紙と持ち手の選び方</H2>
      <P>
        紙は4種類から選べます。アートポストとアイボリーはどちらも白で、アートポストは表面がなめらか、アイボリーはより硬めです。茶クラフトは紙が茶色なので、ロゴの色が暗めに出て、淡い色のロゴは見えにくくなります。コートボールは表が白、裏がグレーで、4種類の中でいちばん安価です。表面は、つやのないマットPPか、つやのあるグロスPPで仕上げられます。
      </P>
      <P>
        持ち手も4種類あります。画像のようなロープと金属のハトメ、紙ひも、リボンまたは綿ロープ、そして紙に手穴を開ける持ち手なしです。いちばん安いのは持ち手なしです。
      </P>
      <Photo
        ai
        image={tali}
        alt="AI生成画像：白い紙袋の口の金属のハトメに通した青緑色のロープの持ち手"
        caption="AI生成画像。上の画像を拡大したものです。"
        points={[
          { x: 38.9, y: 35.7, labelX: 18, labelY: 16, text: "ロープの持ち手" },
          { x: 34.1, y: 56.4, labelX: 15, labelY: 66, text: "金属のハトメ" },
        ]}
      />
      <P>
        クリニック用なら、まず袋に入れる物の中でいちばん大きい物を測ってください。たとえば検査結果のファイルや薬の箱です。サイズは自由なので、それにぴったり合わせて作れます。
      </P>

      <H2 id="when-not">紙袋が向かない場合</H2>
      <P>
        重い物や濡れた物、たとえば瓶、液体、冷たい物には、紙袋はおすすめしません。紙が湿って破れることがあります。そういう物には、
        <Link href="/ja/products#screen-printing">布製のトートバッグ</Link>
        やポリ袋のほうが向いています。
      </P>

      <H2 id="how-to-order">ご注文方法</H2>
      <P>WhatsAppで次のものを送ってください：</P>
      <Checklist
        items={[
          "ロゴまたはデザインデータ。CDR、AI、PDFが便利です。",
          "必要な枚数。",
          "サイズ（幅 × マチ × 高さ）、または袋に入れる物。",
          "ご希望の紙、持ち手、PP加工（決まっていれば）。",
          "紙袋が必要な日。",
        ]}
      />
      <OrderForm />
      <P>
        価格をお返事します。デザインと価格をご承認いただければ、紙袋は通常3～5営業日で仕上がります。お受け取りは当店でお願いします。
      </P>

      <H2 id="questions">よくある質問</H2>
      <Faq
        items={[
          {
            question: "この記事の画像は実際の写真ですか？",
            answer:
              "いいえ。GoogleのAI、Geminiで作った、クリニック用紙袋の見本です。Klinik Medika UtamaはAIが作った架空の名前で、当店のお客様ではありません。袋の連絡先はぼかしてあります。",
          },
          {
            question: "デザインがまだありません。手伝ってもらえますか？",
            answer:
              "はい。ロゴと印刷したい文字を送ってください。担当者が準備をお手伝いします。",
          },
          {
            question: "先に紙の見本を見られますか？",
            answer:
              "はい。当店にお越しいただければ、紙の見本を実際に手に取ってご覧いただけます。",
          },
        ]}
      />
    </>
  )
}

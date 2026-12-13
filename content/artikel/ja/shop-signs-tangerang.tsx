/**
 * Versi bahasa Jepang artikel `jasa-papan-nama-toko-tangerang.tsx`: papan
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
  "Mia Printingが製作した、金茶色の店舗外壁に付いた白い立体文字「Bright Eyewear」とメガネのアイコン"

export const article: Article = {
  slug: "shop-signs-tangerang",
  locale: "ja",
  title: "タンゲランの店舗看板：文字からポールまで",
  name: "店舗看板",
  seoTitle: "タンゲランの店舗看板・ポールサイン",
  description:
    "店舗向けのLED立体文字とポールサイン。タンゲランのPasar KemisにあるMia Printingが、文字、看板、ポールまで製作します。通常2～4週間。",
  intro:
    "Optik Tangselでは、文字と看板を製作し、ポールも立てました。このような店舗看板は、価格の承認から通常2～4週間かかります。開店日が決まっている場合は、早めにご注文ください。当店はタンゲランのPasar Kemisにあります。",
  category: "layanan",
  line: "reklame",
  publishedAt: "2026-12-06",
  updatedAt: "2026-12-13",
  readingMinutes: 3,
  // Senada dengan fasad cokelat dan huruf putih Bright Eyewear.
  sign: { wall: "cokelat", light: "putih" },
  answers: [
    {
      question: "いくらですか？",
      answer: "案件ごとにお見積もり",
      detail: "取付費込みです。",
    },
    {
      question: "どのくらいかかりますか？",
      answer: "2～4週間",
      detail: "通常、価格の承認から設置まで。",
    },
    {
      question: "取り付けもしてもらえますか？",
      answer: "はい、当店のチームが行います",
      detail: "ポールの設置も含みます。",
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
        text: "文字は壁ではなくフレームに取り付け",
      },
      {
        x: 55.5,
        y: 32,
        labelX: 66,
        labelY: 13,
        text: "壁は波板",
      },
      {
        x: 69,
        y: 70,
        labelX: 80,
        labelY: 47,
        text: "メガネのアイコンも文字と同じ素材",
      },
    ],
  },
  cover: { image: papanFasad, alt: ALT_BRIGHT },
  ogImage: "/artikel/jasa-papan-nama-toko-tangerang/og.jpg",
  service: {
    price: "案件ごとのお見積もり（取付費込み）",
    duration: "2～4週間",
    durationNote: "設置完了まで",
    material: "アクリル、側面は亜鉛めっき鋼板",
    extra: { label: "保証", value: "3か月" },
    examples: "Optik TangselとBright Eyewear",
  },
  order: {
    opening: "店舗の看板の見積もりをお願いします。",
    files: "写真やロゴ",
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
        label: "取り付け場所",
        line: "取り付け場所",
        options: ["外壁", "ポール", UNKNOWN.ja],
      },
      {
        id: "address",
        type: "text",
        label: "店舗の住所",
        line: "店舗の住所",
        placeholder: "通りと地区",
      },
      {
        id: "date",
        type: "date",
        label: "開店日（決まっていれば）",
        line: "開店日",
      },
    ],
  },
  cta: {
    title: "お店の写真を送っていただければ、お見積もりします",
    text: "ロゴと住所も一緒にお送りください。おすすめのサイズと、取付費込みの価格をお返事します。",
    visit:
      "素材サンプルを見たり、サイズを相談したりしにご来店いただくのも歓迎です。お店を離れられない場合は、WhatsAppですべて送っていただければ、当店のチームが取り付けに伺います。",
    note: "まずはご質問だけでも大丈夫です。",
  },
  toc: [
    { id: "optik-tangsel", title: "Optik Tangsel：外壁とポール" },
    { id: "bright-eyewear", title: "Bright Eyewear：波板の壁" },
    { id: "price", title: "価格が変わる理由" },
    {
      id: "when-you-do-not-need-a-pole-sign",
      title: "ポールサインがいらない場合",
    },
    { id: "how-to-order", title: "ご注文方法" },
    { id: "questions", title: "よくある質問" },
  ],
  Body,
}

function Body() {
  const { email } = CONTACT

  return (
    <>
      <H2 id="optik-tangsel">Optik Tangsel：外壁とポール</H2>
      <P>
        Optik
        Tangselの店名は2か所に付けました。外壁のものはロゴの楕円のラインも入っています。ポールのものは店名だけなので、文字を看板いっぱいの大きさにできました。
      </P>
      <PhotoPair
        photos={[
          {
            image: poleSignDekat,
            full: poleSign,
            alt: "Mia Printingが製作したOptik Tangselのポールサイン。赤い看板に白い立体文字。昼間に撮影",
            caption: "昼間のポールサイン。文字、看板、ポールまで当店で製作しました。",
            zoomClassName: "top-auto bottom-3",
            points: [
              { x: 40, y: 24, labelX: 22, labelY: 12, text: "文字" },
              { x: 91, y: 14, labelX: 74, labelY: 6, text: "看板" },
              { x: 58, y: 63, labelX: 78, labelY: 63, text: "ポール" },
              {
                x: 9,
                y: 80,
                labelX: 29,
                labelY: 92,
                text: "外壁工事用の足場",
              },
            ],
          },
          {
            image: fasadMalam,
            full: fasadMalam,
            alt: "夜、店舗の外壁で白く光るOptik TangselのLED立体文字と楕円のライン",
            caption: "夜の外壁。",
            zoomClassName: "top-auto bottom-3",
            points: [
              {
                x: 55,
                y: 28.5,
                labelX: 34,
                labelY: 13,
                text: "楕円のラインも光る",
              },
              {
                x: 93,
                y: 62,
                labelX: 58,
                labelY: 80,
                text: "赤いパネルはほとんど見えない",
              },
            ],
          },
        ]}
      />
      <P>
        いちばん大変だったのは高所での取り付けです。外壁には足場が必要で、昼間の写真の左隅にまだ写っています。
      </P>
      <P>
        次に夜の写真をご覧ください。赤いパネルはほとんど見えなくなり、読めるのは光っている部分だけです。楕円のラインにも明かりを入れたので、ロゴの形が崩れません。
      </P>
      <MarginNote>
        ロゴに店名以外の大事な部分がある場合は、最初にお知らせください。その部分も光らせることができます。
      </MarginNote>

      <H2 id="bright-eyewear">Bright Eyewear：波板の壁</H2>
      <P>
        あのような壁に文字を直接付けると、出っ張る文字と引っ込む文字ができてしまいます。そこで、壁の前に立てたフレームに取り付けました。
      </P>
      <Photo
        image={brightRangka}
        alt="Bright Eyewearの文字の拡大写真。後ろに細く暗い色のフレーム"
        caption="上と同じ写真を拡大したもの。"
        points={[
          {
            x: 29,
            y: 35,
            labelX: 29,
            labelY: 12,
            text: "文字の後ろのフレーム",
          },
          { x: 51.7, y: 94, labelX: 64, labelY: 94, text: "フレームの脚" },
          { x: 78, y: 23, labelX: 62, labelY: 12, text: "メガネのアイコン" },
        ]}
      />
      <P>
        フレームは細く暗い色なので、写真を拡大しないと見えません。メガネのアイコンは文字と同じ素材で作っています。
      </P>

      <TryName
        title="お店の名前で試してみる"
        label="店名"
        example="あなたのお店"
        wall="cokelat"
        light="putih"
      />

      <H2 id="price">価格が変わる理由</H2>
      <P>
        価格は案件ごとに、文字数、文字の高さ、取り付けの難しさをもとにお見積もりします。
      </P>
      <CostDrawing
        locale="ja"
        levels={[
          {
            note: "いちばん安い",
            title: "外壁に短い店名",
            text: "はしごで届く高さ。",
          },
          {
            note: "やや高い",
            title: "上の階に設置",
            text: "足場が必要で、取り付けに時間がかかります。",
          },
          {
            note: "いちばん高い",
            title: "ポールサイン",
            text: "看板とポールも製作します。",
          },
        ]}
      />
      <P>
        Optik JOY
        ExpressにあるBPJSの電飾看板は、真ん中の例です。上の階、ひさしの上にあるので、足場を組んで取り付けました。
      </P>
      <Photo
        image={neonBoxBpjs}
        alt="Mia Printingが製作した、Optik JOY Expressの外壁の白い電飾看板。「Melayani Peserta BPJS Kesehatan」の文字。下に赤いひさし"
        caption="電飾看板は、柱から柱までの幅いっぱいです。"
        plainOnPhone
        points={[
          { x: 80, y: 66, labelX: 80, labelY: 90, text: "電飾看板" },
          { x: 40, y: 85, labelX: 30, labelY: 92, text: "ひさし" },
          { x: 4, y: 35, labelX: 11, labelY: 90, text: "柱" },
        ]}
      />
      <P>
        予算が限られている場合は、店名だけにしましょう。電話番号やサービスの一覧は道路からは読めないので、正面の窓に貼る
        <Link href="/ja/articles/cutting-sticker-tangerang">ステッカー</Link>
        のほうが向いています。チャットで予算をお知らせいただければ、それに合うサイズをすぐにご提案します。
      </P>
      {email && (
        <MarginNote>
          法人のお客様には、正式な見積書と請求書を
          <a href={emailHref(email)}>{email}</a>
          からメールでお送りします。
        </MarginNote>
      )}

      <H2 id="when-you-do-not-need-a-pole-sign">ポールサインがいらない場合</H2>
      <PoleSignDrawing
        locale="ja"
        facade="お店がショップハウスの並びにあり、人が店の目の前を通るなら、ポールサインはまだ必要ありません。外壁の看板で十分で、その分を文字を大きくするのに使うほうが効果的です。"
        pole="建物が道路から奥まっていたり、木に隠れていたりして、目の前に来ないと外壁の看板が読めない場合は、ポールサインを立てる価値があります。"
      />
      <LetterHeightTool>
        文字の大きさは、読まれる距離で決めます。10メートルごとに文字の高さが約8
        cm必要なので、30メートル先からはっきり読ませるには、約25 cmの高さが必要です。
      </LetterHeightTool>

      <H2 id="how-to-order">ご注文方法</H2>
      <P>WhatsAppで次のものを送ってください：</P>
      <Checklist
        items={[
          "店舗正面の写真。道路の向かい側から撮ってください。看板の邪魔になりそうなものがないか確認できます。",
          "ロゴ。できれば元データ（CDR、AI、PDF）。",
          "店舗の住所。取付費を含めてお見積もりします。",
        ]}
      />
      <OrderForm />
      <P>
        おすすめのサイズと価格をお返事します。ご同意いただいたら文字を製作し、当店のチームが取り付けに伺います。帰る前にすべての明かりを点検します。
      </P>
      <P>
        価格の承認から設置までは通常2～4週間です。開店日が決まっている場合は、1か月前にご連絡いただくと安心です。
      </P>
      <Schedule
        question="開店日はいつですか？"
        done="開店"
        weeks={[2, 4]}
        chatMonthBefore
      />

      <H2 id="questions">よくある質問</H2>
      <Faq
        items={[
          {
            question: "文字は何でできていますか？",
            answer:
              "前面はアクリル、側面は亜鉛めっき鋼板で、LEDライトは文字の中に入っています。Optik TangselとBright Eyewearで使った素材です。保証は3か月です。",
          },
          {
            question: "ロゴがまだありません。手伝ってもらえますか？",
            answer:
              "はい。店名とお好みの文字の例を送ってください。担当者が準備をお手伝いします。",
          },
          {
            question: "店舗の看板に広告税はかかりますか？",
            answer:
              "地域の規則によります。建物に取り付けた、または自分の敷地内に置いた店名の看板は、大きさが地域の規則に合っていれば広告税が免除される場合があります。ご注文の前に、特にポールサインの場合は、地方税務局（Bapenda）にご確認ください。",
          },
          {
            question: "タンゲラン以外でも取り付けできますか？",
            answer:
              "まず住所をお送りください。担当者が日程と費用を確認します。",
          },
          {
            question: "オフィスの室内用も作れますか？",
            answer: (
              <>
                はい。一例がPT Global Inti Solusindoのロゴです。詳しくは記事「
                <Link href="/ja/articles/3d-led-letters-tangerang">
                  オフィス向けLED立体文字
                </Link>
                」をご覧ください。
              </>
            ),
          },
        ]}
      />
    </>
  )
}

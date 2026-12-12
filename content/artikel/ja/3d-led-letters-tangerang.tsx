/**
 * Versi bahasa Jepang artikel `jasa-huruf-timbul-led-tangerang.tsx`: huruf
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
  "Mia Printingが製作した、緑色に光るLED立体文字のGISロゴとPT. Global Inti Solusindoの社名"

export const article: Article = {
  slug: "3d-led-letters-tangerang",
  locale: "ja",
  title: "タンゲランのLED立体文字：21文字を半日で設置",
  name: "オフィス向けLED立体文字",
  seoTitle: "タンゲランのオフィス向けLED立体文字",
  description:
    "オフィスのロゴ用LED立体文字。タンゲランのPasar KemisにあるMia Printingが製作・設置します。通常1～2週間で、夜間の設置も可能です。",
  intro:
    "PT Global Inti Solusindoという社名は21文字で、1文字ずつに配線があります。この写真で配線が見えないのは、すべて壁の中に通したからです。取り付けは半日で、価格の承認から設置までは通常1～2週間です。当店はタンゲランのPasar Kemisにあります。",
  category: "layanan",
  line: "reklame",
  publishedAt: "2026-12-06",
  updatedAt: "2026-12-07",
  readingMinutes: 3,
  // Senada dengan dinding kantor dan nyala hijau di foto utama.
  sign: { wall: "putih", light: "hijau" },
  answers: [
    {
      question: "いくらですか？",
      answer: "案件ごとにお見積もり",
      detail: "取付費込みです。",
    },
    {
      question: "どのくらいかかりますか？",
      answer: "1～2週間",
      detail: "通常、価格の承認から設置まで。",
    },
    {
      question: "オフィスが営業中でも？",
      answer: "夜間・週末も対応できます",
      detail: "当店のチームが取り付けます。",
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
        text: "ロゴも文字もアクリル",
      },
      {
        x: 83,
        y: 67.5,
        labelX: 85,
        labelY: 45,
        // Cukup sempit supaya tidak menutupi logonya.
        labelWidth: 10,
        text: "1文字ずつに明かり",
      },
      { x: 42, y: 94, labelX: 57.5, labelY: 94, text: "配線のルート" },
    ],
  },
  cover: { image: hasil, alt: ALT_HASIL },
  ogImage: "/artikel/jasa-huruf-timbul-led-tangerang/og.jpg",
  service: {
    price: "案件ごとのお見積もり（取付費込み）",
    duration: "1～2週間",
    durationNote: "設置完了まで",
    material: "アクリル、LEDライトは文字の中",
    extra: { label: "保証", value: "3か月" },
    examples: "PT Global Inti Solusindo",
  },
  order: {
    opening: "オフィス用のLED立体文字の見積もりをお願いします。",
    files: "写真やロゴ",
    fields: [
      {
        id: "name",
        type: "text",
        label: "会社名",
        line: "会社名",
        placeholder: "PT Global Inti Solusindo",
      },
      {
        id: "wall",
        type: "choice",
        label: "壁の種類",
        line: "壁",
        options: ["レンガ壁", "間仕切り壁", UNKNOWN.ja],
      },
      {
        id: "size",
        type: "text",
        label: "壁のサイズ",
        line: "壁のサイズ",
        placeholder: "おおよその幅と高さ",
      },
      {
        id: "address",
        type: "text",
        label: "オフィスの住所",
        line: "オフィスの住所",
        placeholder: "ビル名と通り",
      },
      {
        id: "date",
        type: "date",
        label: "設置期限（あれば）",
        line: "設置期限",
      },
    ],
  },
  cta: {
    title: "壁の写真を送っていただければ、お見積もりします",
    text: "ロゴとオフィスの住所も一緒にお送りください。おすすめのサイズと、取付費込みの価格をお返事します。",
    visit:
      "素材サンプルを見たり、サイズを相談したりしにご来店いただくのも歓迎です。お時間がない場合は、壁の写真とロゴをWhatsAppで送ってください。",
    note: "まずはご質問だけでも大丈夫です。",
  },
  toc: [
    { id: "project", title: "21文字をどう取り付けたか" },
    { id: "price", title: "価格が変わる理由" },
    { id: "logo-or-name", title: "ロゴだけか、社名も入れるか" },
    { id: "how-to-order", title: "ご注文方法" },
    { id: "questions", title: "よくある質問" },
  ],
  Body,
}

function Body() {
  const { email } = CONTACT

  return (
    <>
      <H2 id="project">21文字をどう取り付けたか</H2>
      <P>
        文字は2段階で取り付けます。まず、明かりが入った後ろの部分を、型紙に沿って1つずつ壁にねじで固定します。表面のパネルは、配線がすべて終わってから付けます。
      </P>
      <PhotoPair
        photos={[
          {
            image: polaDekat,
            full: pola,
            alt: "オフィスの壁の青い型紙に沿って立体文字を取り付けるMia Printingの施工スタッフ",
            caption:
              "Lの文字を型紙に合わせているところ。上のGISロゴはすでに取り付け済み。",
            points: [
              {
                x: 41,
                y: 12,
                labelX: 21,
                labelY: 10,
                text: "ロゴ（表面はまだ）",
              },
              { x: 46, y: 68, labelX: 35, labelY: 92, text: "Lの文字" },
              { x: 80, y: 62, labelX: 84, labelY: 86, text: "型紙" },
            ],
          },
          {
            image: pemasanganDekat,
            full: pemasangan,
            alt: "オフィスの壁でPT. Global Inti Solusindoの立体文字の配線を整える2人のMia Printingの施工スタッフ",
            caption:
              "ほとんどの文字が付き、配線はまだ垂れ下がっている状態。",
            points: [
              {
                x: 55,
                y: 19,
                labelX: 76,
                labelY: 26,
                text: "後ろの部分（明かりが入る）",
              },
              {
                x: 32,
                y: 72,
                labelX: 22,
                labelY: 90,
                text: "各文字の配線",
              },
            ],
          },
        ]}
      />
      <P>いちばん大変だったのは配線です。1文字ずつに配線があるからです。</P>
      <P>
        文字の下の壁を3か所切り、配線を中に通してから、切った部分をふさぎました。
      </P>
      <Photo
        strip
        image={jalurKabel}
        alt="緑色に光るPT. Global Inti Solusindoの文字の下、壁にある3つの細長い枠"
        caption="文字の下の3つの細長い枠が、壁を切った場所です。"
        // Di HP fotonya dipotong supaya kotaknya cukup besar untuk dilihat.
        plainOnPhone
        imageClassName="max-md:aspect-[3.5] max-md:object-cover max-md:object-[18%_50%]"
        points={[
          { x: 8.5, y: 79, labelX: 24, labelY: 82, text: "配線ルート1" },
          { x: 41, y: 77, labelX: 58, labelY: 82, text: "配線ルート2" },
          { x: 72, y: 75, labelX: 89, labelY: 82, text: "配線ルート3" },
        ]}
      />
      <P>
        ですから、オフィスを改装中なら、壁を塗る前にご連絡ください。配線ルートを同時に作れるので、塗り直しが不要になります。すでに使用中のオフィスでも、当店のチームが夜間や週末に取り付けできます。
      </P>

      <H2 id="price">価格が変わる理由</H2>
      <P>
        価格は案件ごとのお見積もりで、取付費込みです。いちばん影響するのは文字数です。1文字ずつ製作し、明かりを入れ、配線するからです。
      </P>
      <LetterCount
        example="PT Maju Bersama"
        reference="PT Global Inti Solusindo"
      />
      <P>
        いちばん安いのはロゴだけの場合です。社名を加えると、文字数に応じて価格が上がります。PT
        Global Inti Solusindoという社名だけで、ロゴを除いて21文字あります。
      </P>
      {email && (
        <MarginNote>
          正式な見積書と請求書は <a href={emailHref(email)}>{email}</a>{" "}
          からメールでお送りします。
        </MarginNote>
      )}

      <H2 id="logo-or-name">ロゴだけか、社名も入れるか</H2>
      <P>
        まず壁の幅を見てください。狭い壁に長い社名を入れると文字が小さくなり、バランスを取るためにロゴも小さくしなければなりません。そのような壁なら、ロゴだけを大きく作るほうがよいでしょう。
      </P>
      <WallFitTool example="PT Global Inti Solusindo" />
      <P>
        あとから社名を加えたい場合は、最初にお知らせください。スペースを空けておけば、ロゴを動かす必要がありません。
      </P>

      <TryName
        title="御社の名前で試してみる"
        label="会社名"
        example="御社名"
        wall="putih"
        light="hijau"
      />

      <H2 id="how-to-order">ご注文方法</H2>
      <P>WhatsAppで次のものを送ってください：</P>
      <Checklist
        items={[
          "壁を正面から撮った写真と、おおよその幅と高さ。レンガ壁か間仕切り壁かも教えてください。配線ルートが変わります。",
          "ロゴ。できれば元データ（CDR、AI、PDF）。",
          "オフィスの住所と、取り付け作業ができる日時。",
        ]}
      />
      <OrderForm />
      <P>
        おすすめのサイズと価格をお返事します。ご同意いただいたら文字を製作し、当店のチームが取り付けに伺います。全体で通常1～2週間です。
      </P>
      <Schedule
        question="いつまでに設置が必要ですか？"
        done="設置完了"
        weeks={[1, 2]}
      />

      <H2 id="questions">よくある質問</H2>
      <Faq
        items={[
          {
            question: "壁に穴を開けますか？",
            answer:
              "はい、すべての文字を壁にねじで固定します。賃貸のオフィスの場合は、壁に穴を開けたり配線用に切ったりしてよいか、先にビルの管理会社にご確認ください。",
          },
          {
            question: "ロゴが複雑ですが、作れますか？",
            answer:
              "写真のGISロゴも曲線があり、文字同士が交差しています。まずロゴのデータを送ってください。確認します。",
          },
          {
            question: "ロゴのデータがない場合は？",
            answer:
              "お手元でいちばん鮮明なロゴの写真を送ってください。担当者が準備をお手伝いします。",
          },
          {
            question: "屋外でも使えますか？",
            answer: (
              <>
                はい、ただし素材が変わります。屋外用は側面が亜鉛めっき鋼板です。例は記事「
                <Link href="/ja/articles/shop-signs-tangerang">店舗看板</Link>
                」でご覧いただけます。
              </>
            ),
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

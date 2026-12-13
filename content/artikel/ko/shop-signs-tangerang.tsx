/**
 * Versi bahasa Korea artikel `jasa-papan-nama-toko-tangerang.tsx`: papan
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
  "Mia Printing이 만든 흰색 입체 문자 Bright Eyewear와 안경 아이콘, 황갈색 매장 외벽에 설치"

export const article: Article = {
  slug: "shop-signs-tangerang",
  locale: "ko",
  title: "탕에랑 매장 간판, 글자부터 기둥까지",
  name: "매장 간판",
  seoTitle: "탕에랑 매장 간판·폴사인",
  description:
    "매장용 LED 입체 문자와 폴사인. 탕에랑 Pasar Kemis의 Mia Printing이 글자, 간판, 기둥까지 만듭니다. 보통 2~4주.",
  intro:
    "Optik Tangsel의 경우 글자와 간판을 만들고 기둥까지 세웠습니다. 이런 매장 간판은 보통 가격 승인 후 2~4주가 걸리니, 개업 날짜가 정해져 있다면 너무 늦게 주문하지 마세요. 저희 매장은 탕에랑 Pasar Kemis에 있습니다.",
  category: "layanan",
  line: "reklame",
  publishedAt: "2026-12-06",
  updatedAt: "2026-12-13",
  readingMinutes: 3,
  // Senada dengan fasad cokelat dan huruf putih Bright Eyewear.
  sign: { wall: "cokelat", light: "putih" },
  answers: [
    {
      question: "가격은 얼마인가요?",
      answer: "프로젝트별 견적",
      detail: "설치비가 포함됩니다.",
    },
    {
      question: "얼마나 걸리나요?",
      answer: "2~4주",
      detail: "보통 가격 승인부터 설치까지입니다.",
    },
    {
      question: "설치도 해 주나요?",
      answer: "네, 저희 팀이 직접 합니다",
      detail: "기둥 설치도 포함됩니다.",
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
        text: "글자는 벽이 아닌 프레임에 고정",
      },
      {
        x: 55.5,
        y: 32,
        labelX: 66,
        labelY: 13,
        text: "벽은 골판 패널",
      },
      {
        x: 69,
        y: 70,
        labelX: 80,
        labelY: 47,
        text: "안경 아이콘도 글자와 같은 재료",
      },
    ],
  },
  cover: { image: papanFasad, alt: ALT_BRIGHT },
  ogImage: "/artikel/jasa-papan-nama-toko-tangerang/og.jpg",
  service: {
    price: "프로젝트별 견적, 설치비 포함",
    duration: "2~4주",
    durationNote: "설치 완료까지",
    material: "아크릴, 옆면은 아연도금 강판",
    extra: { label: "보증", value: "3개월" },
    examples: "Optik Tangsel, Bright Eyewear",
  },
  order: {
    opening: "저희 매장 간판 견적을 요청드립니다.",
    files: "사진과 로고",
    fields: [
      {
        id: "name",
        type: "text",
        label: "상호",
        line: "상호",
        placeholder: "Optik Tangsel",
      },
      {
        id: "place",
        type: "choice",
        label: "설치 위치",
        line: "설치 위치",
        options: ["외벽", "기둥", UNKNOWN.ko],
      },
      {
        id: "address",
        type: "text",
        label: "매장 주소",
        line: "매장 주소",
        placeholder: "도로명과 지역",
      },
      {
        id: "date",
        type: "date",
        label: "개업 날짜 (정해졌다면)",
        line: "개업 날짜",
      },
    ],
  },
  cta: {
    title: "매장 사진을 보내 주시면 견적을 드립니다",
    text: "로고와 주소도 함께 보내 주세요. 추천 크기와 설치비가 포함된 가격으로 답장해 드립니다.",
    visit:
      "재료 샘플을 보거나 크기를 상의하러 매장에 오셔도 좋습니다. 매장을 비우기 어려우시면 WhatsApp으로 모두 보내 주세요. 저희 팀이 설치하러 갑니다.",
    note: "먼저 문의만 하셔도 괜찮습니다.",
  },
  toc: [
    { id: "optik-tangsel", title: "Optik Tangsel, 외벽과 기둥에" },
    { id: "bright-eyewear", title: "Bright Eyewear, 골판 벽에" },
    { id: "price", title: "가격이 달라지는 이유" },
    {
      id: "when-you-do-not-need-a-pole-sign",
      title: "폴사인이 필요 없을 때",
    },
    { id: "how-to-order", title: "주문 방법" },
    { id: "questions", title: "질문과 답변" },
  ],
  Body,
}

function Body() {
  const { email } = CONTACT

  return (
    <>
      <H2 id="optik-tangsel">Optik Tangsel, 외벽과 기둥에</H2>
      <P>
        Optik Tangsel의 상호는 두 곳에 달았습니다. 외벽의 것은 로고의 타원
        라인까지 들어가 있습니다. 기둥의 것은 상호만 있어서 글자를 간판
        크기만큼 크게 만들 수 있었습니다.
      </P>
      <PhotoPair
        photos={[
          {
            image: poleSignDekat,
            full: poleSign,
            alt: "Mia Printing이 만든 Optik Tangsel 폴사인, 빨간 간판 위의 흰색 입체 문자, 낮에 촬영",
            caption: "낮에 본 폴사인. 글자, 간판, 기둥 모두 저희가 만들었습니다.",
            zoomClassName: "top-auto bottom-3",
            points: [
              { x: 40, y: 24, labelX: 22, labelY: 12, text: "글자" },
              { x: 91, y: 14, labelX: 74, labelY: 6, text: "간판" },
              { x: 58, y: 63, labelX: 78, labelY: 63, text: "기둥" },
              {
                x: 9,
                y: 80,
                labelX: 29,
                labelY: 92,
                text: "외벽 작업용 비계",
              },
            ],
          },
          {
            image: fasadMalam,
            full: fasadMalam,
            alt: "밤에 매장 외벽에서 하얗게 빛나는 Optik Tangsel LED 입체 문자와 타원 라인",
            caption: "밤의 외벽.",
            zoomClassName: "top-auto bottom-3",
            points: [
              {
                x: 55,
                y: 28.5,
                labelX: 34,
                labelY: 13,
                text: "타원 라인도 빛남",
              },
              {
                x: 93,
                y: 62,
                labelX: 58,
                labelY: 80,
                text: "빨간 패널은 거의 안 보임",
              },
            ],
          },
        ]}
      />
      <P>
        가장 어려웠던 부분은 높은 곳에서의 설치였습니다. 외벽에는 비계가
        필요했고, 낮 사진의 왼쪽 구석에 아직 보입니다.
      </P>
      <P>
        이제 밤 사진을 보세요. 빨간 패널은 거의 사라지고, 빛나는 부분만
        읽힙니다. 타원 라인에도 조명을 넣어서 로고 모양이 그대로 유지됩니다.
      </P>
      <MarginNote>
        로고에 상호 외에 중요한 부분이 있다면 처음부터 알려 주세요. 그 부분도
        빛나게 만들 수 있습니다.
      </MarginNote>

      <H2 id="bright-eyewear">Bright Eyewear, 골판 벽에</H2>
      <P>
        그런 벽에 글자를 바로 붙이면 튀어나오는 글자와 들어가는 글자가
        생깁니다. 그래서 벽 앞에 세운 프레임에 고정했습니다.
      </P>
      <Photo
        image={brightRangka}
        alt="Bright Eyewear 글자 확대 사진, 뒤에 가늘고 어두운 프레임"
        caption="위와 같은 사진을 확대한 것."
        points={[
          {
            x: 29,
            y: 35,
            labelX: 29,
            labelY: 12,
            text: "글자 뒤의 프레임",
          },
          { x: 51.7, y: 94, labelX: 64, labelY: 94, text: "프레임 다리" },
          { x: 78, y: 23, labelX: 62, labelY: 12, text: "안경 아이콘" },
        ]}
      />
      <P>
        프레임은 가늘고 어두운 색이라 사진을 확대해야 보입니다. 안경 아이콘은
        글자와 같은 재료로 만들었습니다.
      </P>

      <TryName
        title="우리 가게 이름으로 미리 보기"
        label="상호"
        example="우리 가게"
        wall="cokelat"
        light="putih"
      />

      <H2 id="price">가격이 달라지는 이유</H2>
      <P>
        가격은 프로젝트마다 글자 수, 글자 높이, 설치 난이도에 따라 따로
        정합니다.
      </P>
      <CostDrawing
        locale="ko"
        levels={[
          {
            note: "가장 저렴",
            title: "외벽의 짧은 상호",
            text: "사다리로 닿는 높이입니다.",
          },
          {
            note: "더 비쌈",
            title: "위층에 설치",
            text: "비계가 필요하고 설치 시간이 더 걸립니다.",
          },
          {
            note: "가장 비쌈",
            title: "폴사인",
            text: "간판과 기둥도 만듭니다.",
          },
        ]}
      />
      <P>
        Optik JOY Express에 있는 BPJS 라이트박스 간판이 가운데 경우의
        예입니다. 위층의 차양 위에 있어서 비계를 설치해 달았습니다.
      </P>
      <Photo
        image={neonBoxBpjs}
        alt="Mia Printing이 만든 Optik JOY Express 외벽의 흰색 라이트박스 간판, Melayani Peserta BPJS Kesehatan 문구, 아래에 빨간 차양"
        caption="라이트박스 간판이 건물 기둥 사이의 폭을 꽉 채웁니다."
        plainOnPhone
        points={[
          { x: 80, y: 66, labelX: 80, labelY: 90, text: "라이트박스 간판" },
          { x: 40, y: 85, labelX: 30, labelY: 92, text: "차양" },
          { x: 4, y: 35, labelX: 11, labelY: 90, text: "건물 기둥" },
        ]}
      />
      <P>
        예산이 빠듯하다면 상호만 다세요. 전화번호나 서비스 목록은 도로에서
        읽히지 않으니, 앞 유리창에 붙이는{" "}
        <Link href="/ko/articles/cutting-sticker-tangerang">스티커</Link>로
        만드는 편이 낫습니다. 채팅할 때 예산을 알려 주시면 그에 맞는 크기를
        바로 추천해 드립니다.
      </P>
      {email && (
        <MarginNote>
          기업 고객에게는 정식 견적서와 인보이스를{" "}
          <a href={emailHref(email)}>{email}</a>에서 이메일로 보내 드립니다.
        </MarginNote>
      )}

      <H2 id="when-you-do-not-need-a-pole-sign">폴사인이 필요 없을 때</H2>
      <PoleSignDrawing
        locale="ko"
        facade="매장이 숍하우스가 줄지어 있는 곳에 있고 사람들이 매장 바로 앞을 지나간다면, 아직 폴사인은 필요 없습니다. 외벽 간판으로 충분하고, 그 비용은 글자를 크게 만드는 데 쓰는 편이 낫습니다."
        pole="건물이 도로에서 안쪽으로 들어가 있거나 나무에 가려져서 바로 앞에 와야만 외벽 간판이 읽힌다면, 폴사인을 세울 만합니다."
      />
      <LetterHeightTool>
        글자 크기는 읽는 거리를 기준으로 정합니다. 10미터마다 글자 높이가 약 8
        cm 필요하므로, 30미터 거리에서 잘 읽히려면 글자 높이가 약 25 cm는
        되어야 합니다.
      </LetterHeightTool>

      <H2 id="how-to-order">주문 방법</H2>
      <P>WhatsApp으로 다음을 보내 주세요:</P>
      <Checklist
        items={[
          "매장 정면 사진. 길 건너편에서 찍어 주시면 간판을 가릴 만한 것이 있는지 확인할 수 있습니다.",
          "로고, 가능하면 원본 파일(CDR, AI 또는 PDF).",
          "매장 주소. 설치비를 포함해 견적을 드리기 위해서입니다.",
        ]}
      />
      <OrderForm />
      <P>
        추천 크기와 가격으로 답장해 드립니다. 동의하시면 글자를 만들고, 저희
        팀이 설치하러 갑니다. 떠나기 전에 모든 조명을 점검합니다.
      </P>
      <P>
        가격 승인부터 설치까지 보통 2~4주가 걸립니다. 개업 날짜가 정해져
        있다면 한 달 전에 연락 주시는 것이 안전합니다.
      </P>
      <Schedule
        question="매장은 언제 개업하나요?"
        done="개업"
        weeks={[2, 4]}
        chatMonthBefore
      />

      <H2 id="questions">질문과 답변</H2>
      <Faq
        items={[
          {
            question: "글자는 무엇으로 만드나요?",
            answer:
              "앞면은 아크릴, 옆면은 아연도금 강판이며 LED 조명은 글자 안에 들어갑니다. Optik Tangsel과 Bright Eyewear에 사용한 재료입니다. 보증 기간은 3개월입니다.",
          },
          {
            question: "아직 로고가 없는데 도와주실 수 있나요?",
            answer:
              "네. 상호와 마음에 드는 글씨체 예시를 보내 주시면 담당자가 준비를 도와드립니다.",
          },
          {
            question: "매장 간판에도 광고세가 붙나요?",
            answer:
              "지역 규정에 따라 다릅니다. 건물에 붙이거나 자기 부지 안에 세운 상호 간판은 크기가 지역 규정에 맞으면 광고세가 면제될 수 있습니다. 주문 전에, 특히 폴사인이라면 지방 세무 기관(Bapenda)에 확인해 보세요.",
          },
          {
            question: "탕에랑 밖에서도 설치할 수 있나요?",
            answer:
              "먼저 주소를 보내 주시면 담당자가 일정과 비용을 확인해 드립니다.",
          },
          {
            question: "사무실 실내용도 만들 수 있나요?",
            answer: (
              <>
                네. 한 예로 PT Global Inti Solusindo 로고가 있습니다. 자세한
                이야기는{" "}
                <Link href="/ko/articles/3d-led-letters-tangerang">
                  사무실용 LED 입체 문자
                </Link>{" "}
                아티클에 있습니다.
              </>
            ),
          },
        ]}
      />
    </>
  )
}

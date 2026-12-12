/**
 * Versi bahasa Korea artikel `jasa-cutting-sticker-tangerang.tsx`: cutting
 * sticker untuk rambu K3, kaca, kendaraan, dan label mesin.
 *
 * Isinya terjemahan artikel Indonesianya, dengan fakta yang sama persis.
 * Kalau artikel Indonesianya berubah, ubah juga file ini (lihat bagian
 * "Versi bahasa lain" di `PANDUAN.md`). Foto, penanda, dan alat bantunya
 * sama; hanya teksnya yang diterjemahkan.
 *
 * Produknya disebut "커팅 스티커" (cutting sticker), bukan stiker vinyl:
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
  "흰 바탕에 빨간색과 파란색 커팅 스티커로 만든 K3 안전 표지 더미, WARNING과 NO SMOKING AREA라고 적혀 있음, Mia Printing 제작"

export const article: Article = {
  slug: "cutting-sticker-tangerang",
  locale: "ko",
  title: "탕에랑 커팅 스티커: 인쇄하지 않는 K3 안전 표지",
  name: "커팅 스티커",
  seoTitle: "탕에랑 커팅 스티커·K3 안전 표지",
  description:
    "K3 안전 표지, 유리, 차량, 기계 라벨용 커팅 스티커. 탕에랑 Pasar Kemis에서 색깔별로 재단합니다. 보통 1~2영업일.",
  intro:
    "이 사진의 표지는 한 공장에서 주문한 것으로, 하나도 인쇄하지 않았습니다. 빨간색과 파란색은 컬러 스티커 시트에서 기계로 재단한 뒤 흰색 스티커 위에 겹쳐 붙였습니다. 이것이 저희가 말하는 커팅 스티커이며, 보통 1~2영업일이면 완성됩니다. 저희 매장은 탕에랑 Pasar Kemis에 있습니다.",
  category: "layanan",
  line: "digital-printing",
  publishedAt: "2026-12-08",
  readingMinutes: 4,
  // Senada dengan kepala rambu di foto: huruf putih di atas merah.
  sign: { wall: "merah", light: "putih" },
  answers: [
    {
      question: "가격은 얼마인가요?",
      answer: "미터 단위 가격",
      detail:
        "색상마다 최소 1미터. 소량 주문도 가능하지만 개당 가격은 더 비쌉니다.",
    },
    {
      question: "얼마나 걸리나요?",
      answer: "1~2영업일",
      detail: "보통 디자인과 가격 승인 후부터입니다.",
    },
    {
      question: "설치도 해 주나요?",
      answer: "네, 저희 팀이 할 수 있습니다",
      detail: "설치비는 별도입니다. 직접 붙이셔도 됩니다.",
    },
  ],
  hero: {
    image: rambuDekat,
    full: rambu,
    alt: ALT_RAMBU,
    subject: "공장용 K3 안전 표지",
    points: [
      {
        x: 51.3,
        y: 30.5,
        labelX: 58,
        labelY: 9,
        text: "빨간 스티커로",
      },
      {
        x: 78.6,
        y: 41.5,
        labelX: 86,
        labelY: 26,
        text: "파란 스티커로",
      },
      {
        x: 18,
        y: 60,
        labelX: 14,
        labelY: 88,
        text: "바탕은 흰색 스티커",
      },
    ],
  },
  cover: { image: kartu, alt: ALT_RAMBU },
  ogImage: "/artikel/jasa-cutting-sticker-tangerang/og.jpg",
  service: {
    price: "미터 단위 가격, 색상마다 최소 1미터",
    duration: "1~2영업일",
    durationNote: "디자인과 가격 승인 후부터",
    material: "컬러 스티커, 인쇄 아님",
    extra: { label: "다른 용도", value: "유리와 차량" },
    examples: "공장에서 주문한 K3 안전 표지",
  },
  order: {
    opening: "커팅 스티커 견적을 요청드립니다.",
    files: "디자인 파일",
    fields: [
      {
        id: "use",
        type: "choice",
        label: "용도",
        line: "용도",
        options: ["K3 안전 표지", "유리", "차량", "기계 라벨", "기타"],
      },
      {
        id: "text",
        type: "text",
        label: "문구",
        line: "문구",
        placeholder: "No Smoking",
      },
      {
        id: "size",
        type: "text",
        label: "크기와 수량",
        line: "크기와 수량",
        placeholder: "30 × 20 cm, 10장",
      },
      {
        id: "colors",
        type: "text",
        label: "색상",
        line: "색상",
        placeholder: "빨강, 파랑, 흰색",
      },
      {
        id: "install",
        type: "choice",
        label: "설치",
        line: "설치",
        options: ["직접 붙임", "Mia Printing 팀이 설치", UNKNOWN.ko],
      },
      {
        id: "address",
        type: "text",
        label: "주소 (설치를 원하시는 경우)",
        line: "주소",
        placeholder: "도로명과 지역",
      },
      {
        id: "date",
        type: "date",
        label: "필요한 날짜 (있다면)",
        line: "필요한 날짜",
      },
    ],
  },
  cta: {
    title: "문구와 크기를 보내 주시면 가격을 계산해 드립니다",
    text: "색상과 붙일 위치도 알려 주세요. 저희 팀의 설치를 원하시면 주소도 함께 보내 주세요.",
    visit:
      "스티커 샘플을 보러 매장에 오셔도 좋습니다. 완성된 주문품도 저희 팀이 설치하는 경우가 아니면 매장에서 받아 가시면 됩니다.",
    note: "먼저 문의만 하셔도 괜찮습니다.",
  },
  toc: [
    { id: "by-colour", title: "표지 하나는 스티커 세 장으로 만듭니다" },
    { id: "price", title: "미터 단위, 색상별 가격" },
    { id: "when-to-print", title: "인쇄가 더 나은 경우" },
    { id: "installing", title: "직접 붙일지, 저희가 설치할지" },
    { id: "how-to-order", title: "주문 방법" },
    { id: "questions", title: "질문과 답변" },
  ],
  Body,
}

function Body() {
  const { email } = CONTACT

  return (
    <>
      <H2 id="by-colour">표지 하나는 스티커 세 장으로 만듭니다</H2>
      <P>
        표지 파일은 공장에서 받았기 때문에 저희는 색깔별로 나누기만 하면
        됐습니다. 예를 들어 금연 표지는 세 장이 됩니다.
      </P>
      <ColorLayers
        title="색깔별로 나눈 금연 표지"
        layers={[
          { color: "빨강", part: "표지 머리, 원, 글자" },
          { color: "파랑", part: "테두리와 담배 그림" },
          { color: "흰색", part: "바탕, 표지와 같은 크기" },
        ]}
        note="사진 속 표지를 보고 그렸습니다."
      >
        세 가지 색이면 세 장입니다. 가격도 여기서 계산합니다.
      </ColorLayers>
      <P>
        가장 어려운 부분은 글자입니다. 사진 속 WARNING 표지 한 장에는 문구가
        두 언어로 되어 있어 작은 글자가 87개나 됩니다. 기계는 윤곽만
        자릅니다. 글자 사이에 남은 스티커는 a, e, o 안의 구멍까지 하나하나
        손으로 떼어 냅니다.
      </P>
      <Photo
        image={hurufKecil}
        alt="WARNING 표지 확대 사진, 흰 스티커 위에 두 언어로 된 파란 작은 글자"
        caption="위와 같은 사진을 확대한 것."
        points={[
          {
            x: 87,
            y: 33,
            labelX: 78,
            labelY: 9,
            text: "넓은 부분은 빨리 떼어짐",
          },
          {
            x: 57.8,
            y: 91.5,
            labelX: 82,
            labelY: 84,
            labelWidth: 12,
            text: "작은 글자는 구멍 하나하나 손으로",
          },
        ]}
      />
      <P>
        그러니 표지 문구를 줄일 수 있다면 줄이세요. 글자를 더 크게 만들 수
        있고, 더 먼 곳에서도 읽힙니다.
      </P>

      <H2 id="price">미터 단위, 색상별 가격</H2>
      <P>
        재료비는 색상마다 최소 1미터로 계산합니다. 그다음에는 스티커 크기와
        글자가 얼마나 작은지가 중요합니다.
      </P>
      <StickerCostDrawing
        locale="ko"
        levels={[
          {
            note: "가장 저렴",
            title: "유리에 영업시간",
            text: "한 가지 색이라 재료는 최소 1미터. 글자가 큽니다.",
          },
          {
            note: "더 비쌈",
            title: "차량에 상호와 로고",
            text: "두 가지 색이라 재료는 최소 2미터.",
          },
          {
            note: "가장 비쌈",
            title: "3색 표지",
            text: "재료는 최소 3미터이고 작은 글자가 많습니다.",
          },
        ]}
        caption="소량 주문의 예입니다. 크기가 크거나 수량이 많으면 비용도 그만큼 올라갑니다."
      />
      <P>
        한 장만 주문하셔도 되지만 더 비쌉니다. 조금만 써도 1미터 값은 그대로
        계산되기 때문입니다. 알뜰하게 쓰려면 기계 번호나 방 이름처럼 같은 색의
        다른 스티커도 함께 주문하세요. 얼마나 더 들어가는지는 담당자에게
        물어보세요.
      </P>
      {email && (
        <MarginNote>
          기업 고객에게는 정식 견적서와 인보이스를{" "}
          <a href={emailHref(email)}>{email}</a>에서 이메일로 보내 드립니다.
        </MarginNote>
      )}

      <H2 id="when-to-print">인쇄가 더 나은 경우</H2>
      <P>
        스티커 시트는 단색 하나뿐입니다. 사진이나 그러데이션은 이 방식으로
        만들 수 없으니, 그런 그림은 인쇄가 더 낫습니다. 예를 들면 제품 사진이
        들어간{" "}
        <Link href="/ko/products#digital-printing">포장 라벨</Link>입니다.
      </P>
      <P>
        색이 많은 로고도 먼저 따져 봐야 합니다. 다섯 가지 색이면 작은 스티커 한
        장에 조금만 써도 재료는 최소 5미터입니다. 로고를 한 가지 색으로 바꿔
        보세요. 그래도 알아보기 쉽다면 그 버전을 쓰세요.
      </P>

      <H2 id="installing">직접 붙일지, 저희가 설치할지</H2>
      <P>
        스티커에는 전사 테이프를 붙여 드립니다. 전사 테이프는 모든 글자를
        제자리에 잡아 주는 층이라, 글자를 하나씩이 아니라 문구 전체를 한 번에
        붙일 수 있습니다. 직접 붙이신다면 순서는 이렇습니다.
      </P>
      <MaskingSteps
        locale="ko"
        steps={[
          {
            title: "닦기",
            text: "표면의 먼지와 기름기를 닦아 내고 마를 때까지 기다립니다.",
          },
          {
            title: "붙이기",
            text: "뒷면 종이를 떼고 한쪽부터 천천히 스티커를 붙입니다.",
          },
          {
            title: "문지르기",
            text: "플라스틱 카드로 가운데에서 가장자리 쪽으로 문질러 모든 글자가 붙게 합니다.",
          },
          {
            title: "전사 테이프 떼기",
            text: "낮은 각도로 천천히 떼어 냅니다. 글자가 같이 들리면 다시 문지르세요.",
          },
        ]}
      />
      <P>
        차체나 넓은 유리는 직접 붙이기 어렵습니다. 저희 팀이 설치할 수 있으며,
        설치비는 별도입니다. 채팅할 때 주소를 알려 주시면 함께 계산해 드립니다.
      </P>

      <H2 id="how-to-order">주문 방법</H2>
      <P>WhatsApp으로 다음을 보내 주세요:</P>
      <Checklist
        items={[
          "문구를 글자로 입력해서. 표지가 많으면 한 줄에 표지 하나씩.",
          "디자인 파일이 있다면, 가능하면 CDR, AI 또는 PDF로.",
          "원하시는 크기, 수량, 색상.",
          "붙일 곳. 예를 들어 유리, 기계 판, 차체.",
        ]}
      />
      <OrderForm />
      <P>
        가격으로 답장해 드립니다. 디자인과 가격이 승인되면 스티커는 보통 1~2
        영업일이면 완성됩니다. 수백 장 주문은 더 오래 걸리니, 처음부터 수량과
        날짜를 알려 주세요.
      </P>

      <H2 id="questions">질문과 답변</H2>
      <Faq
        items={[
          {
            question: "일반 비닐 스티커와 무엇이 다른가요?",
            answer:
              "흔히 비닐 스티커라고 부르는 것은 인쇄한 것이라 그림이 잉크로 표현됩니다. 커팅 스티커는 인쇄하지 않습니다. 색은 스티커 시트 자체의 색이고, 기계가 글자나 모양을 시트에서 바로 잘라 냅니다.",
          },
          {
            question: "유리에 바탕이 남나요?",
            answer:
              "아니요. 글자만 붙기 때문에 글자 사이의 유리는 투명하게 남습니다.",
          },
          {
            question: "로고와 같은 색으로 할 수 있나요?",
            answer:
              "저희가 가진 스티커 시트에 따라 다릅니다. 로고를 보내 주시면 담당자가 가장 가까운 색을 확인해 드립니다.",
          },
          {
            question: "아직 디자인이 없는데 도와주실 수 있나요?",
            answer:
              "네. 문구와 마음에 드는 예시를 보내 주시면 담당자가 준비를 도와드립니다.",
          },
          {
            question: "K3 안전 표지는 어디에 붙여야 하나요?",
            answer:
              "잘 보이고 읽기 쉬운 곳입니다. 인도네시아 산업안전법(1970년 법률 제1호 제14조)이 그렇게 정하고 있으며, 정확한 위치는 노동 감독관이나 K3 전문가의 지시를 따릅니다.",
          },
          {
            question: "탕에랑 밖에서도 설치할 수 있나요?",
            answer:
              "먼저 주소를 보내 주시면 담당자가 일정과 비용을 확인해 드립니다.",
          },
        ]}
      />
    </>
  )
}

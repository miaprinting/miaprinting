/**
 * Versi bahasa Korea artikel `cetak-paper-bag-tangerang.tsx`: paper bag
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
  "AI 생성 이미지: Klinik Medika Utama가 인쇄된 흰색 종이 쇼핑백. 청록색 로프 손잡이와 금속 아일렛이 달려 있고, 클리닉 접수대 위에 놓여 있다"

export const article: Article = {
  slug: "paper-bag-printing-tangerang",
  locale: "ko",
  title: "탕에랑 종이 쇼핑백 인쇄: 클리닉과 회사 행사용",
  name: "종이 쇼핑백",
  seoTitle: "탕에랑 종이 쇼핑백 인쇄·클리닉용",
  description:
    "클리닉, 약국, 회사 행사용 로고 인쇄 종이 쇼핑백. 크기는 자유롭고 소량도 가능하며, 보통 3~5영업일이면 완성됩니다. 탕에랑 Pasar Kemis.",
  intro:
    "이 그림 같은 종이 쇼핑백을 저희가 인쇄부터 완성까지 만듭니다. 한 장 한 장 손으로 접고 풀칠합니다. 그림 자체는 예시로 AI가 만든 것이며, 고객 주문 사진이 아닙니다. 클리닉, 약국, 회사에서 주문하신 적이 있습니다. 보통 3~5영업일이면 완성됩니다.",
  category: "layanan",
  line: "offset",
  publishedAt: "2026-12-21",
  readingMinutes: 3,
  // Dinding gelap seperti tulisan biru tua di tas, huruf putih seperti
  // kertasnya.
  sign: { wall: "gelap", light: "putih" },
  answers: [
    {
      question: "개당 얼마인가요?",
      answer: "주문마다 견적",
      detail: "수량, 크기, 종이, 손잡이에 따라 정해집니다.",
    },
    {
      question: "최소 주문 수량은요?",
      answer: "소량도 가능",
      detail: "다만 개당 가격이 더 높습니다.",
    },
    {
      question: "얼마나 걸리나요?",
      answer: "3~5영업일",
      detail: "보통 디자인과 가격 승인 후부터.",
    },
  ],
  hero: {
    image: tasDekat,
    full: tas,
    alt: ALT_TAS,
    subject: "AI 생성 이미지, 실제 주문품 아님",
    ai: true,
    points: [
      { x: 45.1, y: 19.8, labelX: 31, labelY: 20, text: "로프 손잡이" },
      { x: 43, y: 31.4, labelX: 24, labelY: 35, text: "금속 아일렛" },
      {
        x: 64,
        y: 58.5,
        labelX: 81,
        labelY: 47,
        labelWidth: 12,
        text: "옆면 접힘, 손으로 풀칠",
      },
      {
        x: 47.8,
        y: 88,
        labelX: 24,
        labelY: 88,
        text: "연락처는 일부러 흐리게 처리",
      },
    ],
  },
  cover: { image: tasSampul, alt: ALT_TAS, ai: true },
  ogImage: "/artikel/cetak-paper-bag-tangerang/og.jpg",
  service: {
    price: "주문마다 견적, 수량·크기·종이·손잡이에 따라 결정",
    duration: "3~5영업일",
    durationNote: "디자인과 가격 승인 후부터",
    material: "아트지, 아이보리, 크라프트지, 마닐라지",
    extra: { label: "크기", value: "자유, 주문에 맞춤" },
    examples: "AI로 만든 클리닉 종이 쇼핑백 예시",
  },
  order: {
    opening: "종이 쇼핑백 견적을 요청드립니다.",
    files: "로고와 디자인 파일",
    fields: [
      {
        id: "use",
        type: "choice",
        label: "용도",
        line: "용도",
        options: ["클리닉 또는 약국", "회사 행사", "매장", "기타"],
      },
      {
        id: "qty",
        type: "text",
        label: "수량",
        line: "수량",
        placeholder: "300장",
      },
      {
        id: "size",
        type: "text",
        label: "크기 (가로 × 폭 × 높이, 정해졌다면)",
        line: "크기",
        placeholder: "25 × 10 × 35 cm",
      },
      {
        id: "paper",
        type: "choice",
        label: "종이",
        line: "종이",
        options: ["아트지", "아이보리", "크라프트지", "마닐라지", UNKNOWN.ko],
      },
      {
        id: "handle",
        type: "choice",
        label: "손잡이",
        line: "손잡이",
        options: [
          "로프와 아일렛",
          "종이끈",
          "리본 또는 면끈",
          "손잡이 없음 (타공)",
          UNKNOWN.ko,
        ],
      },
      {
        id: "laminate",
        type: "choice",
        label: "코팅",
        line: "코팅",
        options: ["무광", "유광", UNKNOWN.ko],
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
    title: "로고와 수량을 보내 주시면 가격을 계산해 드립니다",
    text: "크기나 쇼핑백에 넣을 물건도 알려 주세요. 종이와 손잡이는 나중에 정하셔도 됩니다.",
    visit:
      "종이 샘플을 보러 매장에 오셔도 좋습니다. 완성된 쇼핑백도 이곳에서 찾아가시면 됩니다.",
    note: "먼저 문의만 하셔도 괜찮습니다.",
  },
  toc: [
    { id: "folded-by-hand", title: "쇼핑백은 한 장씩 손으로 접고 풀칠합니다" },
    { id: "price", title: "소량 주문이 개당 더 비싼 이유" },
    { id: "paper-and-handles", title: "종이와 손잡이 고르기" },
    { id: "when-not", title: "종이 쇼핑백이 맞지 않는 경우" },
    { id: "how-to-order", title: "주문 방법" },
    { id: "questions", title: "질문과 답변" },
  ],
  Body,
}

function Body() {
  const { email } = CONTACT

  return (
    <>
      <H2 id="folded-by-hand">쇼핑백은 한 장씩 손으로 접고 풀칠합니다</H2>
      <P>
        먼저 종이를 인쇄한 뒤, 쇼핑백 크기에 맞춰 따로 만든 목형으로
        재단합니다. 그다음이 가장 손이 많이 가는 과정입니다. 옆면과 바닥의
        접힘까지, 한 장씩 손으로 접고 풀칠합니다.
      </P>
      <P>
        손으로 조립하기 때문에 수백 장 주문은 수십 장 주문보다 오래 걸립니다.
        행사용이라면 일정을 잡을 수 있도록 처음부터 수량과 날짜를 알려 주세요.
      </P>

      <H2 id="price">소량 주문이 개당 더 비싼 이유</H2>
      <P>
        소량 주문도 가능하지만 개당 가격은 더 높습니다. 50장을 주문하든
        1,000장을 주문하든 똑같이 드는 비용이 있기 때문입니다. 기계 세팅과
        인쇄판, 그리고 쇼핑백 크기에 맞춘 목형입니다. 종이도 전지 단위로
        구입하므로, 쓰지 않고 남는 종이도 계산에 들어갑니다. 많이 주문할수록
        이 비용이 한 장당 더 적게 나뉩니다.
      </P>
      <PaperBagCostDrawing
        locale="ko"
        levels={[
          {
            note: "가장 저렴",
            title: "마닐라지, 손잡이 없음, 대량",
            text: "가장 저렴한 종이에, 손잡이도 달지 않습니다.",
          },
          {
            note: "더 비쌈",
            title: "흰 종이에 로프 손잡이, 대량",
            text: "종이는 아트지, 로프 구멍에는 금속 아일렛을 답니다.",
          },
          {
            note: "개당 가장 비쌈",
            title: "같은 쇼핑백, 소량",
            text: "세팅, 목형, 남는 종이 비용을 적은 수량으로 나눕니다.",
          },
        ]}
        caption="같은 크기의 쇼핑백으로 비교했습니다. 쇼핑백이 클수록 종이가 많이 들어 가격도 올라갑니다."
      />
      <P>
        그러니 1년에 여러 행사에 쓸 쇼핑백이라면 한 번에 주문하는 편이 더
        저렴합니다. 크기가 두 가지 필요하다면 크기마다 목형이 따로 필요하다는
        점도 기억해 주세요.
      </P>
      {email && (
        <MarginNote>
          기업 고객에게는 정식 견적서와 인보이스를{" "}
          <a href={emailHref(email)}>{email}</a>에서 이메일로 보내 드립니다.
        </MarginNote>
      )}

      <H2 id="paper-and-handles">종이와 손잡이 고르기</H2>
      <P>
        종이는 네 가지 중에서 고를 수 있습니다. 아트지와 아이보리는 둘 다
        흰색이며, 아트지는 표면이 매끄럽고 아이보리는 더 빳빳합니다.
        크라프트지는 종이가 갈색이라 로고 색이 더 어둡게 나오고, 연한 색 로고는
        잘 보이지 않습니다. 마닐라지는 겉은 흰색, 안은 회색이며 네 가지 중 가장
        저렴합니다. 표면은 광택이 없는 무광 코팅이나 광택이 있는 유광 코팅으로
        할 수 있습니다.
      </P>
      <P>
        손잡이도 네 가지가 있습니다. 그림처럼 로프와 금속 아일렛, 종이끈, 리본
        또는 면끈, 그리고 종이에 구멍을 뚫는 손잡이 없음입니다. 가장 저렴한
        것은 손잡이 없음입니다.
      </P>
      <Photo
        ai
        image={tali}
        alt="AI 생성 이미지: 흰색 종이 쇼핑백 입구의 금속 아일렛에 끼운 청록색 로프 손잡이"
        caption="AI 생성 이미지, 위 그림을 확대했습니다."
        points={[
          { x: 38.9, y: 35.7, labelX: 18, labelY: 16, text: "로프 손잡이" },
          { x: 34.1, y: 56.4, labelX: 15, labelY: 66, text: "금속 아일렛" },
        ]}
      />
      <P>
        클리닉용이라면 먼저 넣을 물건 중 가장 큰 것을 재 보세요. 예를 들어 검사
        결과 파일이나 약 상자입니다. 크기는 자유롭게 정할 수 있어 그 물건에 딱
        맞게 만들 수 있습니다.
      </P>

      <H2 id="when-not">종이 쇼핑백이 맞지 않는 경우</H2>
      <P>
        병, 액체, 차가운 물건처럼 무겁거나 젖은 물건에는 종이 쇼핑백을 권하지
        않습니다. 종이가 눅눅해져 찢어질 수 있습니다. 이런 물건에는 천으로 된{" "}
        <Link href="/ko/products#screen-printing">에코백</Link>이나 비닐봉지가 더
        잘 맞습니다.
      </P>

      <H2 id="how-to-order">주문 방법</H2>
      <P>WhatsApp으로 다음을 보내 주세요:</P>
      <Checklist
        items={[
          "로고나 디자인 파일. CDR, AI, PDF면 좋습니다.",
          "필요한 수량.",
          "크기(가로 × 폭 × 높이) 또는 쇼핑백에 넣을 물건.",
          "원하시는 종이, 손잡이, 코팅 (정하셨다면).",
          "쇼핑백이 필요한 날짜.",
        ]}
      />
      <OrderForm />
      <P>
        가격으로 답장해 드립니다. 디자인과 가격이 승인되면 종이 쇼핑백은 보통
        3~5영업일이면 완성됩니다. 완성품은 저희 매장에서 찾아가시면 됩니다.
      </P>

      <H2 id="questions">질문과 답변</H2>
      <Faq
        items={[
          {
            question: "이 글의 그림은 실제 사진인가요?",
            answer:
              "아닙니다. Google의 AI인 Gemini로 만든 클리닉용 종이 쇼핑백 예시입니다. Klinik Medika Utama는 AI가 지어낸 이름으로 저희 고객이 아니며, 쇼핑백의 연락처는 흐리게 처리했습니다.",
          },
          {
            question: "아직 디자인이 없는데 도와주실 수 있나요?",
            answer:
              "네. 로고와 인쇄할 문구를 보내 주시면 담당자가 준비를 도와드립니다.",
          },
          {
            question: "종이 샘플을 먼저 볼 수 있나요?",
            answer:
              "네. 저희 매장에 오시면 종이 샘플을 직접 만져 보실 수 있습니다.",
          },
        ]}
      />
    </>
  )
}

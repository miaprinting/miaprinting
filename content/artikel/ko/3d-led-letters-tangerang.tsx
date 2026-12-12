/**
 * Versi bahasa Korea artikel `jasa-huruf-timbul-led-tangerang.tsx`: huruf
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
  "Mia Printing이 만든, 초록색으로 빛나는 LED 입체 문자로 된 GIS 로고와 PT. Global Inti Solusindo 회사명"

export const article: Article = {
  slug: "3d-led-letters-tangerang",
  locale: "ko",
  title: "탕에랑 LED 입체 문자: 21글자를 반나절 만에 설치",
  name: "사무실용 LED 입체 문자",
  seoTitle: "탕에랑 사무실용 LED 입체 문자",
  description:
    "사무실 로고용 LED 입체 문자. 탕에랑 Pasar Kemis의 Mia Printing이 만들고 설치합니다. 보통 1~2주, 야간 설치도 가능합니다.",
  intro:
    "PT Global Inti Solusindo라는 회사명은 21글자이고, 글자마다 전선이 따로 있습니다. 이 사진에서 전선이 보이지 않는 것은 모두 벽 안으로 넣었기 때문입니다. 설치는 반나절 걸렸고, 가격 승인부터 설치까지는 보통 1~2주가 걸립니다. 저희 매장은 탕에랑 Pasar Kemis에 있습니다.",
  category: "layanan",
  line: "reklame",
  publishedAt: "2026-12-06",
  updatedAt: "2026-12-07",
  readingMinutes: 3,
  // Senada dengan dinding kantor dan nyala hijau di foto utama.
  sign: { wall: "putih", light: "hijau" },
  answers: [
    {
      question: "가격은 얼마인가요?",
      answer: "프로젝트별 견적",
      detail: "설치비가 포함됩니다.",
    },
    {
      question: "얼마나 걸리나요?",
      answer: "1~2주",
      detail: "보통 가격 승인부터 설치까지입니다.",
    },
    {
      question: "사무실을 사용 중인가요?",
      answer: "야간이나 주말도 가능합니다",
      detail: "저희 팀이 직접 설치합니다.",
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
        text: "로고와 글자는 아크릴",
      },
      {
        x: 83,
        y: 67.5,
        labelX: 85,
        labelY: 45,
        // Cukup sempit supaya tidak menutupi logonya.
        labelWidth: 10,
        text: "글자마다 조명이 따로",
      },
      { x: 42, y: 94, labelX: 57.5, labelY: 94, text: "전선 경로" },
    ],
  },
  cover: { image: hasil, alt: ALT_HASIL },
  ogImage: "/artikel/jasa-huruf-timbul-led-tangerang/og.jpg",
  service: {
    price: "프로젝트별 견적, 설치비 포함",
    duration: "1~2주",
    durationNote: "설치 완료까지",
    material: "아크릴, LED 조명은 글자 안",
    extra: { label: "보증", value: "3개월" },
    examples: "PT Global Inti Solusindo",
  },
  order: {
    opening: "저희 사무실용 LED 입체 문자 견적을 요청드립니다.",
    files: "사진과 로고",
    fields: [
      {
        id: "name",
        type: "text",
        label: "회사명",
        line: "회사명",
        placeholder: "PT Global Inti Solusindo",
      },
      {
        id: "wall",
        type: "choice",
        label: "벽 종류",
        line: "벽",
        options: ["벽돌 벽", "칸막이 벽", UNKNOWN.ko],
      },
      {
        id: "size",
        type: "text",
        label: "벽 크기",
        line: "벽 크기",
        placeholder: "대략적인 너비와 높이",
      },
      {
        id: "address",
        type: "text",
        label: "사무실 주소",
        line: "사무실 주소",
        placeholder: "건물명과 도로명",
      },
      {
        id: "date",
        type: "date",
        label: "설치 마감일 (있다면)",
        line: "설치 마감일",
      },
    ],
  },
  cta: {
    title: "벽 사진을 보내 주시면 견적을 드립니다",
    text: "로고와 사무실 주소도 함께 보내 주세요. 추천 크기와 설치비가 포함된 가격으로 답장해 드립니다.",
    visit:
      "재료 샘플을 보거나 크기를 상의하러 매장에 오셔도 좋습니다. 시간이 없으시면 벽 사진과 로고를 WhatsApp으로 보내 주세요.",
    note: "먼저 문의만 하셔도 괜찮습니다.",
  },
  toc: [
    { id: "project", title: "21글자를 어떻게 설치했나" },
    { id: "price", title: "가격이 달라지는 이유" },
    { id: "logo-or-name", title: "로고만, 아니면 회사명까지?" },
    { id: "how-to-order", title: "주문 방법" },
    { id: "questions", title: "질문과 답변" },
  ],
  Body,
}

function Body() {
  const { email } = CONTACT

  return (
    <>
      <H2 id="project">21글자를 어떻게 설치했나</H2>
      <P>
        글자는 두 단계로 설치합니다. 먼저 조명이 들어 있는 뒷부분을 종이
        형판에 맞춰 하나씩 벽에 나사로 고정합니다. 앞면은 전선 작업이 모두
        끝난 뒤에 붙입니다.
      </P>
      <PhotoPair
        photos={[
          {
            image: polaDekat,
            full: pola,
            alt: "사무실 벽의 파란 종이 형판을 따라 입체 문자를 붙이는 Mia Printing 설치 기사",
            caption:
              "글자 L을 종이 형판에 맞추는 중. 위의 GIS 로고는 이미 설치됨.",
            points: [
              {
                x: 41,
                y: 12,
                labelX: 21,
                labelY: 10,
                text: "로고, 앞면은 아직",
              },
              { x: 46, y: 68, labelX: 35, labelY: 92, text: "글자 L" },
              { x: 80, y: 62, labelX: 84, labelY: 86, text: "종이 형판" },
            ],
          },
          {
            image: pemasanganDekat,
            full: pemasangan,
            alt: "사무실 벽에서 PT. Global Inti Solusindo 입체 문자의 전선을 정리하는 Mia Printing 설치 기사 두 명",
            caption: "거의 모든 글자가 붙었고, 전선은 아직 늘어져 있습니다.",
            points: [
              {
                x: 55,
                y: 19,
                labelX: 76,
                labelY: 26,
                text: "뒷부분, 조명이 들어감",
              },
              {
                x: 32,
                y: 72,
                labelX: 22,
                labelY: 90,
                text: "글자마다의 전선",
              },
            ],
          },
        ]}
      />
      <P>
        가장 어려웠던 부분은 전선이었습니다. 글자마다 전선이 따로 있기
        때문입니다.
      </P>
      <P>글자 아래 벽을 세 군데 잘라 전선을 안에 넣은 뒤 다시 막았습니다.</P>
      <Photo
        strip
        image={jalurKabel}
        alt="초록색으로 빛나는 PT. Global Inti Solusindo 글자 아래 벽의 가느다란 상자 세 개"
        caption="글자 아래의 가느다란 상자 세 개가 벽을 자른 자리입니다."
        // Di HP fotonya dipotong supaya kotaknya cukup besar untuk dilihat.
        plainOnPhone
        imageClassName="max-md:aspect-[3.5] max-md:object-cover max-md:object-[18%_50%]"
        points={[
          { x: 8.5, y: 79, labelX: 24, labelY: 82, text: "전선 경로 1" },
          { x: 41, y: 77, labelX: 58, labelY: 82, text: "전선 경로 2" },
          { x: 72, y: 75, labelX: 89, labelY: 82, text: "전선 경로 3" },
        ]}
      />
      <P>
        그러니 사무실을 리모델링 중이라면 벽에 페인트를 칠하기 전에 연락
        주세요. 전선 경로를 같은 때에 만들 수 있어 페인트를 다시 칠하지 않아도
        됩니다. 이미 사용 중인 사무실이라면 저희 팀이 야간이나 주말에 설치할
        수 있습니다.
      </P>

      <H2 id="price">가격이 달라지는 이유</H2>
      <P>
        가격은 프로젝트마다 따로 정하며 설치비가 포함됩니다. 가장 큰 요인은
        글자 수입니다. 글자 하나하나를 따로 만들고, 조명을 넣고, 배선하기
        때문입니다.
      </P>
      <LetterCount
        example="PT Maju Bersama"
        reference="PT Global Inti Solusindo"
      />
      <P>
        가장 저렴한 것은 로고만 다는 경우입니다. 회사명 전체를 더하면 글자
        수만큼 가격이 올라갑니다. PT Global Inti Solusindo라는 이름만 해도
        로고를 빼고 21글자입니다.
      </P>
      {email && (
        <MarginNote>
          정식 견적서와 인보이스는 <a href={emailHref(email)}>{email}</a>에서
          이메일로 보내 드립니다.
        </MarginNote>
      )}

      <H2 id="logo-or-name">로고만, 아니면 회사명까지?</H2>
      <P>
        먼저 벽 너비를 보세요. 좁은 벽에 긴 이름을 넣으면 글자가 작아지고,
        균형을 맞추려면 로고도 작아져야 합니다. 그런 벽이라면 로고만 크게
        만드는 편이 낫습니다.
      </P>
      <WallFitTool example="PT Global Inti Solusindo" />
      <P>
        나중에 회사명을 더하고 싶다면 처음에 알려 주세요. 자리를 남겨 두면
        로고를 옮길 필요가 없습니다.
      </P>

      <TryName
        title="회사 이름으로 미리 보기"
        label="회사명"
        example="회사 이름"
        wall="putih"
        light="hijau"
      />

      <H2 id="how-to-order">주문 방법</H2>
      <P>WhatsApp으로 다음을 보내 주세요:</P>
      <Checklist
        items={[
          "벽을 정면에서 찍은 사진과 대략적인 너비와 높이. 벽돌 벽인지 칸막이 벽인지도 알려 주세요. 전선 경로가 달라집니다.",
          "로고, 가능하면 원본 파일(CDR, AI 또는 PDF).",
          "사무실 주소와 설치 작업이 가능한 시간.",
        ]}
      />
      <OrderForm />
      <P>
        추천 크기와 가격으로 답장해 드립니다. 동의하시면 글자를 만들고, 저희
        팀이 설치하러 갑니다. 전체 작업은 보통 1~2주가 걸립니다.
      </P>
      <Schedule
        question="언제까지 설치해야 하나요?"
        done="설치 완료"
        weeks={[1, 2]}
      />

      <H2 id="questions">질문과 답변</H2>
      <Faq
        items={[
          {
            question: "벽에 구멍을 뚫나요?",
            answer:
              "네, 모든 글자를 벽에 나사로 고정합니다. 사무실을 임대 중이라면 벽에 구멍을 뚫고 전선 경로를 위해 잘라도 되는지 건물 관리실에 먼저 확인해 주세요.",
          },
          {
            question: "로고가 복잡한데 만들 수 있나요?",
            answer:
              "사진 속 GIS 로고도 곡선이 있고 글자끼리 서로 겹칩니다. 먼저 로고 파일을 보내 주시면 확인해 드리겠습니다.",
          },
          {
            question: "로고 파일이 아직 없나요?",
            answer:
              "가지고 계신 로고 사진 중 가장 선명한 것을 보내 주시면 담당자가 준비를 도와드립니다.",
          },
          {
            question: "실외에서도 쓸 수 있나요?",
            answer: (
              <>
                네, 다만 재료가 다릅니다. 실외용은 옆면이 아연도금 강판입니다.
                예시는{" "}
                <Link href="/ko/articles/shop-signs-tangerang">매장 간판</Link>{" "}
                아티클에서 보실 수 있습니다.
              </>
            ),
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

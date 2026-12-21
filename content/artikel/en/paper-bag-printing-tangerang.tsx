/**
 * Versi bahasa Inggris artikel `cetak-paper-bag-tangerang.tsx`: paper bag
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
  "AI-generated illustration: a white paper bag printed with Klinik Medika Utama, with teal rope handles and metal eyelets, on a clinic reception desk"

export const article: Article = {
  slug: "paper-bag-printing-tangerang",
  locale: "en",
  title: "Paper Bag Printing in Tangerang, for Clinics and Office Events",
  name: "Paper bags",
  seoTitle: "Paper Bag Printing in Tangerang for Clinics",
  description:
    "Paper bags with your logo for clinics, pharmacies and office events. Any size, small orders possible, usually ready in 3 to 5 working days. Tangerang.",
  intro:
    "We make paper bags like the one in this picture from printing to the finished bag, and every bag is folded and glued by hand. The picture itself was made with AI as an example, not a photo of a customer's order. Clinics, pharmacies and offices have ordered from us. The bags are usually ready in 3 to 5 working days.",
  category: "layanan",
  line: "offset",
  publishedAt: "2026-12-21",
  readingMinutes: 3,
  // Dinding gelap seperti tulisan biru tua di tas, huruf putih seperti
  // kertasnya.
  sign: { wall: "gelap", light: "putih" },
  answers: [
    {
      question: "How much per piece?",
      answer: "Priced per order",
      detail: "The quantity, size, paper and handles decide it.",
    },
    {
      question: "What is the minimum order?",
      answer: "Small orders are fine",
      detail: "The price per piece is just higher.",
    },
    {
      question: "How long does it take?",
      answer: "3 to 5 working days",
      detail: "Usually, from design and price approval.",
    },
  ],
  hero: {
    image: tasDekat,
    full: tas,
    alt: ALT_TAS,
    subject: "AI illustration, not a customer's order",
    ai: true,
    points: [
      { x: 45.1, y: 19.8, labelX: 31, labelY: 20, text: "Rope handle" },
      { x: 43, y: 31.4, labelX: 24, labelY: 35, text: "Metal eyelet" },
      {
        x: 64,
        y: 58.5,
        labelX: 81,
        labelY: 47,
        labelWidth: 12,
        text: "Side fold, glued by hand",
      },
      {
        x: 47.8,
        y: 88,
        labelX: 24,
        labelY: 88,
        text: "Contact details blurred on purpose",
      },
    ],
  },
  cover: { image: tasSampul, alt: ALT_TAS, ai: true },
  ogImage: "/artikel/cetak-paper-bag-tangerang/og.jpg",
  service: {
    price: "priced per order, by quantity, size, paper and handles",
    duration: "3 to 5 working days",
    durationNote: "from design and price approval",
    material: "Art carton, ivory, brown kraft or duplex",
    extra: { label: "Size", value: "Any size you need" },
    examples: "an AI illustration of a clinic paper bag",
  },
  order: {
    opening: "I would like a price for paper bags.",
    files: "the logo and design",
    fields: [
      {
        id: "use",
        type: "choice",
        label: "What it is for",
        line: "For",
        options: ["Clinic or pharmacy", "Office event", "Shop", "Other"],
      },
      {
        id: "qty",
        type: "text",
        label: "Quantity",
        line: "Quantity",
        placeholder: "300 pcs",
      },
      {
        id: "size",
        type: "text",
        label: "Size (W × D × H), if you know it",
        line: "Size",
        placeholder: "25 × 10 × 35 cm",
      },
      {
        id: "paper",
        type: "choice",
        label: "Paper",
        line: "Paper",
        options: ["Art carton", "Ivory", "Brown kraft", "Duplex", UNKNOWN.en],
      },
      {
        id: "handle",
        type: "choice",
        label: "Handles",
        line: "Handles",
        options: [
          "Rope with eyelets",
          "Twisted paper",
          "Ribbon or cotton cord",
          "No handles",
          UNKNOWN.en,
        ],
      },
      {
        id: "laminate",
        type: "choice",
        label: "Lamination",
        line: "Lamination",
        options: ["Matt", "Gloss", UNKNOWN.en],
      },
      {
        id: "date",
        type: "date",
        label: "Needed by, if there is a date",
        line: "Needed by",
      },
    ],
  },
  cta: {
    title: "Send us your logo and the quantity, and we will work out the price",
    text: "Tell us the size too, or what will go in the bag. The paper and handles can be decided later.",
    visit:
      "You are welcome to come and see the paper samples. Finished bags are collected here too.",
    note: "Asking first is fine too.",
  },
  toc: [
    { id: "folded-by-hand", title: "Every bag is folded and glued by hand" },
    { id: "price", title: "Why small orders cost more per piece" },
    { id: "paper-and-handles", title: "Choosing the paper and handles" },
    { id: "when-not", title: "When a paper bag is not the right choice" },
    { id: "how-to-order", title: "How to order" },
    { id: "questions", title: "Questions and answers" },
  ],
  Body,
}

function Body() {
  const { email } = CONTACT

  return (
    <>
      <H2 id="folded-by-hand">Every bag is folded and glued by hand</H2>
      <P>
        The paper is printed first, then cut with a die-cutting knife made
        specially for the size of your bag. Then comes the hardest part: every
        bag is folded and glued by hand, one by one, including the folds at
        the sides and the bottom.
      </P>
      <P>
        Because the bags are put together by hand, an order of hundreds takes
        longer than an order of a few dozen. If the bags are for an event,
        tell us the quantity and the date from the start, so the schedule can
        be worked out.
      </P>

      <H2 id="price">Why small orders cost more per piece</H2>
      <P>
        Small orders are possible, but the price per piece is higher. Some
        costs stay the same whether you order 50 bags or 1,000: setting up the
        machine and the printing plates, and the die-cutting knife for your
        bag size. The paper is also bought in full-size sheets, so the unused
        offcuts are still counted. The more bags you order, the more thinly
        those costs are spread.
      </P>
      <PaperBagCostDrawing
        locale="en"
        levels={[
          {
            note: "Cheapest",
            title: "Duplex with no handles, a large order",
            text: "The cheapest paper, and no handles to attach.",
          },
          {
            note: "More expensive",
            title: "White with rope handles, a large order",
            text: "Art carton paper, with metal eyelets for the rope.",
          },
          {
            note: "Most expensive per piece",
            title: "The same bag, a small order",
            text: "The set-up, the knife and the leftover paper are shared by only a few bags.",
          },
        ]}
        caption="Compared at the same bag size. A bigger bag uses more paper, so the price goes up too."
      />
      <P>
        So if you need bags for several events in a year, it is cheaper to
        order them all at once. If you need two sizes, remember that each size
        needs its own die-cutting knife.
      </P>
      {email && (
        <MarginNote>
          For companies, we send formal quotations and invoices by email from{" "}
          <a href={emailHref(email)}>{email}</a>.
        </MarginNote>
      )}

      <H2 id="paper-and-handles">Choosing the paper and handles</H2>
      <P>
        There are four papers to choose from. Art carton and ivory are both
        white; art carton has a smooth surface, and ivory is stiffer. On brown
        kraft, the colours of your logo come out darker because the paper is
        brown, so a logo in light colours is hard to see. Duplex is white on
        the outside and grey on the inside, and it is the cheapest of the
        four. The finish can be matt lamination, which does not shine, or
        gloss lamination, which does.
      </P>
      <P>
        There are four handle options too: rope with metal eyelets, like in
        the picture, twisted paper, ribbon or cotton cord, and no handles,
        which means a grip hole cut into the paper. The cheapest is no
        handles.
      </P>
      <Photo
        ai
        image={tali}
        alt="AI-generated illustration: a teal rope handle going through a metal eyelet at the top of a white paper bag"
        caption="AI-generated illustration, enlarged from the picture above."
        points={[
          { x: 38.9, y: 35.7, labelX: 18, labelY: 16, text: "Rope handle" },
          { x: 34.1, y: 56.4, labelX: 15, labelY: 66, text: "Metal eyelet" },
        ]}
      />
      <P>
        For a clinic, first measure the largest item that will go in the bag,
        such as a folder of lab results or a box of medicine. The bag can be
        any size, so it can be made to fit that item.
      </P>

      <H2 id="when-not">When a paper bag is not the right choice</H2>
      <P>
        For heavy or wet items, such as bottles, liquids or cold items, we do
        not recommend paper bags. The paper can get damp and tear. A{" "}
        <Link href="/en/products#screen-printing">cloth tote bag</Link> or a
        plastic bag suits items like that better.
      </P>

      <H2 id="how-to-order">How to order</H2>
      <P>Send us these on WhatsApp:</P>
      <Checklist
        items={[
          "Your logo or design, preferably as CDR, AI or PDF.",
          "How many bags you need.",
          "The size as width × depth × height, or what will go in the bag.",
          "The paper, handles and lamination you want, if you have chosen.",
          "The date you need the bags by.",
        ]}
      />
      <OrderForm />
      <P>
        We will reply with the price. Once the design and the price are
        approved, the paper bags are usually ready in 3 to 5 working days. The
        bags are collected from our shop.
      </P>

      <H2 id="questions">Questions and answers</H2>
      <Faq
        items={[
          {
            question: "Is the picture in this article a real photo?",
            answer:
              "No. It was made with Gemini, Google's AI, as an example of a paper bag for a clinic. Klinik Medika Utama is a name the AI made up, not one of our customers, and we blurred the contact details on the bag.",
          },
          {
            question: "No design yet. Can you help?",
            answer:
              "Yes. Send us your logo and the words you want printed, and our admin will help prepare it.",
          },
          {
            question: "Can I see the paper samples first?",
            answer:
              "Yes. Come to our shop, and you can feel the paper samples for yourself.",
          },
        ]}
      />
    </>
  )
}

/**
 * Versi bahasa Inggris artikel `jasa-papan-nama-toko-tangerang.tsx`: papan
 * nama toko dari huruf timbul LED, di fasad dan di tiang (pole sign).
 *
 * Isinya terjemahan artikel Indonesianya, dengan fakta yang sama persis.
 * Kalau artikel Indonesianya berubah, ubah juga file ini (lihat bagian
 * "Versi bahasa Inggris" di `PANDUAN.md`). Foto, penanda, dan alat bantunya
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
  "White 3D letters spelling Bright Eyewear, with a glasses icon, on a golden-brown shop facade, made by Mia Printing"

export const article: Article = {
  slug: "shop-signs-tangerang",
  locale: "en",
  title: "Shop Signs in Tangerang, from the Letters to the Pole",
  name: "Shop signs",
  seoTitle: "Shop Signs & Pole Signs in Tangerang",
  description:
    "3D LED letters and pole signs for shops. Mia Printing makes the letters, the board and the pole in Pasar Kemis, Tangerang. Usually 2 to 4 weeks.",
  intro:
    "For Optik Tangsel, we made the letters and the board, and put up the pole as well. A shop sign like this usually takes 2 to 4 weeks from price approval, so if your shop has an opening date, do not leave the order too late. Our shop is in Pasar Kemis, Tangerang.",
  category: "layanan",
  line: "reklame",
  publishedAt: "2026-12-06",
  updatedAt: "2026-12-13",
  readingMinutes: 3,
  // Senada dengan fasad cokelat dan huruf putih Bright Eyewear.
  sign: { wall: "cokelat", light: "putih" },
  answers: [
    {
      question: "How much is it?",
      answer: "Priced per project",
      detail: "Installation included.",
    },
    {
      question: "How long does it take?",
      answer: "2 to 4 weeks",
      detail: "Usually, from price approval to installation.",
    },
    {
      question: "Do you install it too?",
      answer: "Yes, our own team does",
      detail: "Including putting up the pole.",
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
        text: "The letters sit on a frame, not on the wall",
      },
      {
        x: 55.5,
        y: 32,
        labelX: 66,
        labelY: 13,
        text: "The wall is corrugated",
      },
      {
        x: 69,
        y: 70,
        labelX: 80,
        labelY: 47,
        text: "Glasses icon in the same material as the letters",
      },
    ],
  },
  cover: { image: papanFasad, alt: ALT_BRIGHT },
  ogImage: "/artikel/jasa-papan-nama-toko-tangerang/og.jpg",
  service: {
    price: "priced per project, installation included",
    duration: "2 to 4 weeks",
    durationNote: "until installed",
    material: "Acrylic, with galvanised steel sides",
    extra: { label: "Warranty", value: "3 months" },
    examples: "Optik Tangsel and Bright Eyewear",
  },
  order: {
    opening: "I would like a price for a sign for my shop.",
    fields: [
      {
        id: "name",
        type: "text",
        label: "Shop name",
        line: "Shop name",
        placeholder: "Optik Tangsel",
      },
      {
        id: "place",
        type: "choice",
        label: "Mounted on",
        line: "Mounted on",
        options: ["Facade", "Pole", UNKNOWN.en],
      },
      {
        id: "address",
        type: "text",
        label: "Shop address",
        line: "Shop address",
        placeholder: "Street and district",
      },
      {
        id: "date",
        type: "date",
        label: "Shop opening date, if there is one",
        line: "Opening date",
      },
    ],
  },
  cta: {
    title: "Send us a photo of the shop and we will price it",
    text: "Include the logo and the address. We will reply with a suggested size and the price, installation included.",
    visit:
      "You are welcome to come and see material samples or talk about sizes. If you cannot leave your shop, just send everything on WhatsApp, and our team will come to install it.",
    note: "Asking first is fine too.",
  },
  toc: [
    { id: "optik-tangsel", title: "Optik Tangsel, on the facade and on a pole" },
    { id: "bright-eyewear", title: "Bright Eyewear, on a corrugated wall" },
    { id: "price", title: "What makes the price differ" },
    {
      id: "when-you-do-not-need-a-pole-sign",
      title: "When you do not need a pole sign",
    },
    { id: "how-to-order", title: "How to order" },
    { id: "questions", title: "Questions and answers" },
  ],
  Body,
}

function Body() {
  const { email } = CONTACT

  return (
    <>
      <H2 id="optik-tangsel">Optik Tangsel, on the facade and on a pole</H2>
      <P>
        The Optik Tangsel name went up in two places. The one on the facade
        includes the oval line from the logo. The one on the pole is just the
        name, so the letters could be made as big as the board.
      </P>
      <PhotoPair
        photos={[
          {
            image: poleSignDekat,
            full: poleSign,
            alt: "Optik Tangsel pole sign with white 3D letters on a red board, made by Mia Printing, photographed in the daytime",
            caption:
              "The pole sign in the daytime. We made the letters, the board and the pole.",
            zoomClassName: "top-auto bottom-3",
            points: [
              { x: 40, y: 24, labelX: 22, labelY: 12, text: "Letters" },
              { x: 91, y: 14, labelX: 74, labelY: 6, text: "Board" },
              { x: 58, y: 63, labelX: 78, labelY: 63, text: "Pole" },
              {
                x: 9,
                y: 80,
                labelX: 29,
                labelY: 92,
                text: "Scaffolding for the facade",
              },
            ],
          },
          {
            image: fasadMalam,
            full: fasadMalam,
            alt: "Optik Tangsel LED 3D letters and their oval line lit up white on the shop facade at night",
            caption: "The facade at night.",
            zoomClassName: "top-auto bottom-3",
            points: [
              {
                x: 55,
                y: 28.5,
                labelX: 34,
                labelY: 13,
                text: "The oval line lights up too",
              },
              {
                x: 93,
                y: 62,
                labelX: 58,
                labelY: 80,
                text: "Red panel, almost invisible",
              },
            ],
          },
        ]}
      />
      <P>
        The hardest part was installing at height. The facade needed
        scaffolding, which you can still see in the left corner of the daytime
        photo.
      </P>
      <P>
        Now look at the night photo. The red panel almost disappears, and only
        the lit parts can be read. We put lights in the oval line as well, so
        the logo keeps its shape.
      </P>
      <MarginNote>
        If your logo has an important part besides the name, tell us at the
        start, so that part can be lit too.
      </MarginNote>

      <H2 id="bright-eyewear">Bright Eyewear, on a corrugated wall</H2>
      <P>
        If the letters were fixed straight onto a wall like that, some would
        stick out and some would sit back. So we mounted them on a frame that
        stands in front of the wall.
      </P>
      <Photo
        image={brightRangka}
        alt="Close-up of the Bright Eyewear letters, with a thin dark frame behind them"
        caption="The same photo as above, enlarged."
        points={[
          {
            x: 29,
            y: 35,
            labelX: 29,
            labelY: 12,
            text: "Frame behind the letters",
          },
          { x: 51.7, y: 94, labelX: 64, labelY: 94, text: "The frame's feet" },
          { x: 78, y: 23, labelX: 62, labelY: 12, text: "Glasses icon" },
        ]}
      />
      <P>
        The frame is thin and dark, so you only see it when the photo is
        enlarged. The glasses icon is made from the same material as the
        letters.
      </P>

      <TryName
        title="Try your shop's name"
        label="Shop name"
        example="Your Shop"
        wall="cokelat"
        light="putih"
      />

      <H2 id="price">What makes the price differ</H2>
      <P>
        We price each project separately, based on the number of letters, how
        tall they are, and how hard they are to install.
      </P>
      <CostDrawing
        locale="en"
        levels={[
          {
            note: "Cheapest",
            title: "A short name on the facade",
            text: "Low enough to reach with a ladder.",
          },
          {
            note: "More expensive",
            title: "On an upper floor",
            text: "Needs scaffolding and takes longer to install.",
          },
          {
            note: "Most expensive",
            title: "Pole sign",
            text: "The board and the pole are made too.",
          },
        ]}
      />
      <P>
        The BPJS neon box at Optik JOY Express is an example of the middle
        one. It is on an upper floor, above the canopy, so we put it up with
        scaffolding.
      </P>
      <Photo
        image={neonBoxBpjs}
        alt="White neon box reading Melayani Peserta BPJS Kesehatan on the facade of Optik JOY Express, made by Mia Printing, with a red canopy below it"
        caption="The neon box fills the width from pillar to pillar."
        plainOnPhone
        points={[
          { x: 80, y: 66, labelX: 80, labelY: 90, text: "Neon box" },
          { x: 40, y: 85, labelX: 30, labelY: 92, text: "Canopy" },
          { x: 4, y: 35, labelX: 11, labelY: 90, text: "Pillar" },
        ]}
      />
      <P>
        If your budget is tight, put up just the shop name. Phone numbers and
        lists of services cannot be read from the road, so they work better as{" "}
        <Link href="/en/articles/cutting-sticker-tangerang">stickers</Link> on
        the front window. Tell us your budget when you chat, so we can suggest
        a size that fits it straight away.
      </P>
      {email && (
        <MarginNote>
          For companies, we send formal quotations and invoices by email from{" "}
          <a href={emailHref(email)}>{email}</a>.
        </MarginNote>
      )}

      <H2 id="when-you-do-not-need-a-pole-sign">
        When you do not need a pole sign
      </H2>
      <PoleSignDrawing
        locale="en"
        facade="If your shop is in a row of shophouses and people pass right in front of it, do not put up a pole sign yet. A sign on the facade is enough, and the money is better spent on bigger letters."
        pole="A pole sign is worth it when the building is set back from the road or hidden by trees, so the sign on the facade can only be read once people are right in front of it."
      />
      <LetterHeightTool>
        For the letter size, go by the reading distance. Every 10 metres needs
        about 8 cm of letter height, so to be read clearly from 30 metres, the
        letters need to be about 25 cm tall.
      </LetterHeightTool>

      <H2 id="how-to-order">How to order</H2>
      <P>Send us these on WhatsApp:</P>
      <Checklist
        items={[
          "A photo of the shopfront. Take it from across the road, so we can see anything that might be in the way.",
          "The logo, preferably the original file (CDR, AI or PDF).",
          "The shop address, so we can include the installation cost.",
        ]}
      />
      <OrderForm />
      <P>
        We will reply with a suggested size and the price. Once you agree, we
        make the letters, and our team comes to install them. We test every
        light before we leave.
      </P>
      <P>
        From price approval to installation usually takes 2 to 4 weeks. If
        your shop already has an opening date, it is safer to chat with us a
        month before.
      </P>
      <Schedule
        question="When does your shop open?"
        done="Shop opens"
        weeks={[2, 4]}
        chatMonthBefore
      />

      <H2 id="questions">Questions and answers</H2>
      <Faq
        items={[
          {
            question: "What are the letters made of?",
            answer:
              "The front is acrylic, the sides are galvanised steel sheet, and the LED lights sit inside the letters. This is the material we used for Optik Tangsel and Bright Eyewear. The warranty is 3 months.",
          },
          {
            question: "I do not have a logo yet. Can you help?",
            answer:
              "Yes. Send us the shop name and examples of lettering you like, and our admin will help prepare it.",
          },
          {
            question: "Is a shop sign subject to advertising tax?",
            answer:
              "It depends on the local rules. A business name fixed to the building or placed on your own premises can be exempt from advertising tax if its size meets the local regulations. Before ordering, especially a pole sign, check with the regional revenue agency (Bapenda).",
          },
          {
            question: "Can you install outside Tangerang?",
            answer:
              "Send us the address first, and our admin will check the schedule and the cost.",
          },
          {
            question: "Can you make one for inside an office?",
            answer: (
              <>
                Yes. One example is the PT Global Inti Solusindo logo. The
                story is in our article on{" "}
                <Link href="/en/articles/3d-led-letters-tangerang">
                  3D LED letters for offices
                </Link>
                .
              </>
            ),
          },
        ]}
      />
    </>
  )
}

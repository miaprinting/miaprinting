/**
 * Versi bahasa Inggris artikel `jasa-cutting-sticker-tangerang.tsx`: cutting
 * sticker untuk rambu K3, kaca, kendaraan, dan label mesin.
 *
 * Isinya terjemahan artikel Indonesianya, dengan fakta yang sama persis.
 * Kalau artikel Indonesianya berubah, ubah juga file ini (lihat bagian
 * "Versi bahasa Inggris" di `PANDUAN.md`). Foto, penanda, dan alat bantunya
 * sama; hanya teksnya yang diterjemahkan.
 *
 * Produknya tetap disebut "cutting sticker", juga dalam bahasa Inggris,
 * bukan "vinyl sticker": warnanya dari lembaran stiker yang dipotong mesin,
 * tidak dicetak.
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
  "A stack of K3 safety signs made from red and blue cutting sticker on a white base, reading WARNING and NO SMOKING AREA, made by Mia Printing"

export const article: Article = {
  slug: "cutting-sticker-tangerang",
  locale: "en",
  title: "Cutting Stickers in Tangerang: K3 Safety Signs Without Printing",
  name: "Cutting stickers",
  seoTitle: "Cutting Stickers & K3 Signs in Tangerang",
  description:
    "Cutting stickers for K3 safety signs, glass, vehicles and machine labels, cut colour by colour in Pasar Kemis, Tangerang. Usually 1 to 2 working days.",
  intro:
    "The signs in this photo were ordered by a factory, and none of them were printed. The red and blue were cut by machine from coloured sticker sheets, then layered on top of white sticker. That is what we call cutting sticker, and it is usually ready in 1 to 2 working days. Our shop is in Pasar Kemis, Tangerang.",
  category: "layanan",
  line: "digital-printing",
  publishedAt: "2026-12-08",
  readingMinutes: 4,
  // Senada dengan kepala rambu di foto: huruf putih di atas merah.
  sign: { wall: "merah", light: "putih" },
  answers: [
    {
      question: "How much is it?",
      answer: "Priced per metre",
      detail:
        "At least one metre per colour. Small orders are possible, but cost more per piece.",
    },
    {
      question: "How long does it take?",
      answer: "1 to 2 working days",
      detail: "Usually, from design and price approval.",
    },
    {
      question: "Do you install it too?",
      answer: "Yes, our team can",
      detail: "Charged separately. You can also apply it yourself.",
    },
  ],
  hero: {
    image: rambuDekat,
    full: rambu,
    alt: ALT_RAMBU,
    subject: "K3 signs for a factory",
    points: [
      {
        x: 51.3,
        y: 30.5,
        labelX: 58,
        labelY: 9,
        text: "From red sticker",
      },
      {
        x: 78.6,
        y: 41.5,
        labelX: 86,
        labelY: 26,
        text: "From blue sticker",
      },
      {
        x: 18,
        y: 60,
        labelX: 14,
        labelY: 88,
        text: "The base is white sticker",
      },
    ],
  },
  cover: { image: kartu, alt: ALT_RAMBU },
  ogImage: "/artikel/jasa-cutting-sticker-tangerang/og.jpg",
  service: {
    price: "priced per metre, at least one metre per colour",
    duration: "1 to 2 working days",
    durationNote: "from design and price approval",
    material: "Coloured sticker, not printed",
    extra: { label: "Also for", value: "Glass and vehicles" },
    examples: "K3 signs ordered by a factory",
  },
  order: {
    opening: "I would like a price for cutting stickers.",
    files: "the design file",
    fields: [
      {
        id: "use",
        type: "choice",
        label: "What it is for",
        line: "For",
        options: ["K3 signs", "Glass", "Vehicles", "Machine labels", "Other"],
      },
      {
        id: "text",
        type: "text",
        label: "The wording",
        line: "Wording",
        placeholder: "No Smoking",
      },
      {
        id: "size",
        type: "text",
        label: "Size and quantity",
        line: "Size and quantity",
        placeholder: "30 × 20 cm, 10 pieces",
      },
      {
        id: "colors",
        type: "text",
        label: "Colours",
        line: "Colours",
        placeholder: "Red, blue, white",
      },
      {
        id: "install",
        type: "choice",
        label: "Installation",
        line: "Installation",
        options: [
          "I will apply it myself",
          "Installed by the Mia Printing team",
          UNKNOWN.en,
        ],
      },
      {
        id: "address",
        type: "text",
        label: "Address, if you want it installed",
        line: "Address",
        placeholder: "Street and district",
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
    title: "Send us the wording and size, and we will work out the price",
    text: "Tell us the colours too, and where it will go. If you want our team to install it, include the address.",
    visit:
      "You are welcome to come and see the sticker samples. Finished orders are collected here too, unless our team is installing them.",
    note: "Asking first is fine too.",
  },
  toc: [
    { id: "by-colour", title: "The sign is made from three sticker sheets" },
    { id: "price", title: "Priced per metre, per colour" },
    { id: "when-to-print", title: "When printing suits better" },
    { id: "installing", title: "Apply it yourself, or we install it" },
    { id: "how-to-order", title: "How to order" },
    { id: "questions", title: "Questions and answers" },
  ],
  Body,
}

function Body() {
  const { email } = CONTACT

  return (
    <>
      <H2 id="by-colour">The sign is made from three sticker sheets</H2>
      <P>
        The sign files came from the factory, so we only had to split them by
        colour. A no smoking sign, for example, becomes three sheets.
      </P>
      <ColorLayers
        title="A no smoking sign, split by colour"
        layers={[
          { color: "Red", part: "The sign header, the circle and the text" },
          { color: "Blue", part: "The border and the cigarette picture" },
          { color: "White", part: "The base, the size of the sign" },
        ]}
        note="Drawn from the sign in the photo."
      >
        Three colours means three sheets. The price is worked out from that
        too.
      </ColorLayers>
      <P>
        The hardest part is the text. One WARNING sign in the photo has 87
        small letters, because the wording is in two languages. The machine
        only cuts the outlines. The leftover sticker between the letters,
        including the holes inside a, e and o, is peeled off by hand, one by
        one.
      </P>
      <Photo
        image={hurufKecil}
        alt="Close-up of the WARNING sign, with small blue text in two languages on white sticker"
        caption="The same photo as above, enlarged."
        points={[
          {
            x: 87,
            y: 33,
            labelX: 78,
            labelY: 9,
            text: "Large areas, quick to peel",
          },
          {
            x: 57.8,
            y: 91.5,
            labelX: 82,
            labelY: 84,
            labelWidth: 12,
            text: "Small letters, each hole peeled by hand",
          },
        ]}
      />
      <P>
        So if the wording on your sign can be shortened, shorten it. The
        letters can then be bigger, and the sign can be read from further
        away.
      </P>

      <H2 id="price">Priced per metre, per colour</H2>
      <P>
        The material is charged at a minimum of one metre for each colour.
        After that, what matters is the size of the sticker and how small the
        letters are.
      </P>
      <StickerCostDrawing
        locale="en"
        levels={[
          {
            note: "Cheapest",
            title: "Opening hours on glass",
            text: "One colour, so at least one metre of material. The letters are big.",
          },
          {
            note: "More expensive",
            title: "A name and logo on a car",
            text: "Two colours, so at least two metres of material.",
          },
          {
            note: "Most expensive",
            title: "A three-colour sign",
            text: "At least three metres of material, and lots of small letters.",
          },
        ]}
        caption="Examples for small orders. For large sizes or big quantities, the cost goes up accordingly."
      />
      <P>
        You can order a single sheet, but it costs more, because that one
        metre is still charged even if only a little of it is used. To make
        good use of it, order other stickers in the same colour at the same
        time, such as machine numbers or room names. Ask our admin how much
        more will fit.
      </P>
      {email && (
        <MarginNote>
          For companies, we send formal quotations and invoices by email from{" "}
          <a href={emailHref(email)}>{email}</a>.
        </MarginNote>
      )}

      <H2 id="when-to-print">When printing suits better</H2>
      <P>
        A sticker sheet has only one flat colour. Photos and gradients cannot
        be made this way, so pictures like that are better printed. For
        example,{" "}
        <Link href="/en/products#digital-printing">packaging labels</Link> with
        a photo of the product.
      </P>
      <P>
        Logos with many colours need working out first, too. Five colours
        means at least five metres of material, even though one small sticker
        only uses a little. Try looking at the logo in one colour. If it is
        still easy to recognise, use that version.
      </P>

      <H2 id="installing">Apply it yourself, or we install it</H2>
      <P>
        We put masking on the stickers. Masking is a carrier layer that holds
        all the letters in place, so the wording goes on in one piece instead
        of letter by letter. If you want to apply it yourself, this is the
        order.
      </P>
      <MaskingSteps
        locale="en"
        steps={[
          {
            title: "Clean",
            text: "Wipe the surface free of dust and grease, then wait until it is dry.",
          },
          {
            title: "Stick",
            text: "Peel off the backing paper, then lay the sticker on slowly from one side.",
          },
          {
            title: "Rub",
            text: "Use a plastic card, from the centre out to the edges, until every letter sticks.",
          },
          {
            title: "Peel the masking",
            text: "Pull it back slowly, keeping it low. If a letter lifts with it, rub it down again.",
          },
        ]}
      />
      <P>
        Car bodies and wide glass are harder to do yourself. Our team can
        install them, and installation is charged separately. Give us the
        address when you chat, so it can be included.
      </P>

      <H2 id="how-to-order">How to order</H2>
      <P>Send us these on WhatsApp:</P>
      <Checklist
        items={[
          "The wording, typed out. If there are many signs, one line per sign.",
          "The design file if you have one, preferably CDR, AI or PDF.",
          "The size, quantity and colours you want.",
          "Where it will go, for example on glass, a machine plate or a car body.",
        ]}
      />
      <OrderForm />
      <P>
        We will reply with the price. Once the design and the price are
        approved, the stickers are usually ready in 1 to 2 working days.
        Orders of hundreds of sheets take longer, so tell us the quantity and
        the date at the start.
      </P>

      <H2 id="questions">Questions and answers</H2>
      <Faq
        items={[
          {
            question: "How is it different from vinyl stickers?",
            answer:
              "What is usually called a vinyl sticker is printed, so the picture comes from ink. Cutting sticker is not printed. The colour comes from the sticker sheet itself, and the machine cuts the letters or shapes straight out of it.",
          },
          {
            question: "Will there be a background on the glass?",
            answer:
              "No. Only the letters stick, so the glass between them stays clear.",
          },
          {
            question: "Can the colour match our logo?",
            answer:
              "It depends on the sticker sheets we have. Send us the logo, and our admin will check the closest colour.",
          },
          {
            question: "No design yet. Can you help?",
            answer:
              "Yes. Send us the wording and an example you like, and our admin will help prepare it.",
          },
          {
            question: "Where do K3 signs have to go?",
            answer:
              "Somewhere easy to see and read. That is what the Work Safety Law requires (Law No. 1 of 1970, Article 14), and the exact placement follows the instructions of the labour inspector or the K3 expert.",
          },
          {
            question: "Can you install outside Tangerang?",
            answer:
              "Send us the address first, and our admin will check the schedule and the cost.",
          },
        ]}
      />
    </>
  )
}

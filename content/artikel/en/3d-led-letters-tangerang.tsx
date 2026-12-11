/**
 * Versi bahasa Inggris artikel `jasa-huruf-timbul-led-tangerang.tsx`: huruf
 * timbul LED untuk logo di dalam kantor.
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
  "Green lit 3D LED letters forming the GIS logo and the name PT. Global Inti Solusindo, made by Mia Printing"

export const article: Article = {
  slug: "3d-led-letters-tangerang",
  locale: "en",
  title: "3D LED Letters in Tangerang: 21 Letters Installed in Half a Day",
  name: "3D LED letters for offices",
  seoTitle: "3D LED Letters for Offices in Tangerang",
  description:
    "3D LED letters for office logos, made and installed by Mia Printing in Pasar Kemis, Tangerang. Usually 1 to 2 weeks, and we can install at night.",
  intro:
    "The name PT Global Inti Solusindo has 21 letters, and every letter has its own cable. You cannot see the cables in this photo, because we put them all inside the wall. Installing took half a day, and from price approval to installation usually takes 1 to 2 weeks. Our shop is in Pasar Kemis, Tangerang.",
  category: "layanan",
  line: "reklame",
  publishedAt: "2026-12-06",
  updatedAt: "2026-12-07",
  readingMinutes: 3,
  // Senada dengan dinding kantor dan nyala hijau di foto utama.
  sign: { wall: "putih", light: "hijau" },
  answers: [
    {
      question: "How much is it?",
      answer: "Priced per project",
      detail: "Installation included.",
    },
    {
      question: "How long does it take?",
      answer: "1 to 2 weeks",
      detail: "Usually, from price approval to installation.",
    },
    {
      question: "Is the office in use?",
      answer: "Nights or weekends are fine",
      detail: "Installed by our own team.",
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
        text: "The logo and letters are acrylic",
      },
      {
        x: 83,
        y: 67.5,
        labelX: 85,
        labelY: 45,
        // Cukup sempit supaya tidak menutupi logonya.
        labelWidth: 10,
        text: "Each letter has its own light",
      },
      { x: 42, y: 94, labelX: 57.5, labelY: 94, text: "The cable route" },
    ],
  },
  cover: { image: hasil, alt: ALT_HASIL },
  ogImage: "/artikel/jasa-huruf-timbul-led-tangerang/og.jpg",
  service: {
    price: "priced per project, installation included",
    duration: "1 to 2 weeks",
    durationNote: "until installed",
    material: "Acrylic, LED lights inside the letters",
    extra: { label: "Warranty", value: "3 months" },
    examples: "PT Global Inti Solusindo",
  },
  order: {
    opening: "I would like a price for 3D LED letters for our office.",
    fields: [
      {
        id: "name",
        type: "text",
        label: "Company name",
        line: "Company name",
        placeholder: "PT Global Inti Solusindo",
      },
      {
        id: "wall",
        type: "choice",
        label: "The wall",
        line: "Wall",
        options: ["Brick", "Partition", UNKNOWN.en],
      },
      {
        id: "size",
        type: "text",
        label: "Wall size",
        line: "Wall size",
        placeholder: "Rough width and height",
      },
      {
        id: "address",
        type: "text",
        label: "Office address",
        line: "Office address",
        placeholder: "Building name and street",
      },
      {
        id: "date",
        type: "date",
        label: "Must be installed by, if there is a date",
        line: "Must be installed by",
      },
    ],
  },
  cta: {
    title: "Send us a photo of the wall and we will price it",
    text: "Include the logo and the office address. We will reply with a suggested size and the price, installation included.",
    visit:
      "You are welcome to come and see material samples or talk about sizes. If you do not have time, just send a photo of the wall and the logo on WhatsApp.",
    note: "Asking first is fine too.",
  },
  toc: [
    { id: "project", title: "How we installed those 21 letters" },
    { id: "price", title: "What makes the price differ" },
    { id: "logo-or-name", title: "Logo only, or with the full name?" },
    { id: "how-to-order", title: "How to order" },
    { id: "questions", title: "Questions and answers" },
  ],
  Body,
}

function Body() {
  const { email } = CONTACT

  return (
    <>
      <H2 id="project">How we installed those 21 letters</H2>
      <P>
        The letters go up in two stages. First the back parts, which hold the
        lights, are screwed to the wall one by one, following a paper
        template. The faces go on after all the cables are done.
      </P>
      <PhotoPair
        photos={[
          {
            image: polaDekat,
            full: pola,
            alt: "A Mia Printing installer fitting a 3D letter along a blue paper template on an office wall",
            caption:
              "The letter L being lined up with the paper template. The GIS logo above it is already up.",
            points: [
              {
                x: 41,
                y: 12,
                labelX: 21,
                labelY: 10,
                text: "Logo, no face yet",
              },
              { x: 46, y: 68, labelX: 35, labelY: 92, text: "Letter L" },
              { x: 80, y: 62, labelX: 84, labelY: 86, text: "Paper template" },
            ],
          },
          {
            image: pemasanganDekat,
            full: pemasangan,
            alt: "Two Mia Printing installers tidying the cables of the PT. Global Inti Solusindo 3D letters on an office wall",
            caption:
              "Almost all the letters are up, and the cables are still hanging.",
            points: [
              {
                x: 55,
                y: 19,
                labelX: 76,
                labelY: 26,
                text: "Back part, holds the lights",
              },
              {
                x: 32,
                y: 72,
                labelX: 22,
                labelY: 90,
                text: "Each letter's cable",
              },
            ],
          },
        ]}
      />
      <P>
        The hardest part was the cables, because every letter has its own.
      </P>
      <P>
        The wall under the lettering was cut in three places, the cables went
        inside, and the cuts were closed up again.
      </P>
      <Photo
        strip
        image={jalurKabel}
        alt="Three thin boxes on the wall, below the green lit PT. Global Inti Solusindo lettering"
        caption="The three thin boxes under the lettering are where the wall was cut."
        // Di HP fotonya dipotong supaya kotaknya cukup besar untuk dilihat.
        plainOnPhone
        imageClassName="max-md:aspect-[3.5] max-md:object-cover max-md:object-[18%_50%]"
        points={[
          { x: 8.5, y: 79, labelX: 24, labelY: 82, text: "Cable route 1" },
          { x: 41, y: 77, labelX: 58, labelY: 82, text: "Cable route 2" },
          { x: 72, y: 75, labelX: 89, labelY: 82, text: "Cable route 3" },
        ]}
      />
      <P>
        So if your office is being renovated, contact us before the walls are
        painted. The cable routes can be made at the same time, and the paint
        does not have to be redone. For offices already in use, our team can
        install at night or at the weekend.
      </P>

      <H2 id="price">What makes the price differ</H2>
      <P>
        We price each project separately, and installation is included. The
        biggest factor is the number of letters, because every letter is made,
        lit and wired on its own.
      </P>
      <LetterCount
        example="PT Maju Bersama"
        reference="PT Global Inti Solusindo"
      />
      <P>
        The cheapest option is the logo on its own. Once you add the full
        name, the price goes up with the number of letters. The name PT Global
        Inti Solusindo alone is 21 letters, not counting the logo.
      </P>
      {email && (
        <MarginNote>
          We send formal quotations and invoices by email from{" "}
          <a href={emailHref(email)}>{email}</a>.
        </MarginNote>
      )}

      <H2 id="logo-or-name">Logo only, or with the full name?</H2>
      <P>
        Look at the width of the wall first. A long name on a narrow wall
        means small letters, and the logo has to shrink too, to stay in
        balance. On a wall like that, it is better to have just the logo, made
        big.
      </P>
      <WallFitTool example="PT Global Inti Solusindo" />
      <P>
        If you want to add the name later, tell us at the start. We can leave
        space for it, so the logo will not need moving.
      </P>

      <TryName
        title="Try your company's name"
        label="Company name"
        example="Your Name"
        wall="putih"
        light="hijau"
      />

      <H2 id="how-to-order">How to order</H2>
      <P>Send us these on WhatsApp:</P>
      <Checklist
        items={[
          "A photo of the wall from the front, with its rough width and height. Tell us too whether it is brick or a partition, because the cable route is different.",
          "The logo, preferably the original file (CDR, AI or PDF).",
          "The office address, and when the room can be used for installation.",
        ]}
      />
      <OrderForm />
      <P>
        We will reply with a suggested size and the price. Once you agree, we
        make the letters, and our team comes to install them. The whole job
        usually takes 1 to 2 weeks.
      </P>
      <Schedule
        question="When does it need to be installed?"
        done="Installed"
        weeks={[1, 2]}
      />

      <H2 id="questions">Questions and answers</H2>
      <Faq
        items={[
          {
            question: "Do you drill into the wall?",
            answer:
              "Yes, every letter is screwed to the wall. If you rent your office, ask the building management first whether the wall can be drilled and cut for the cable route.",
          },
          {
            question: "Our logo is complicated. Can you make it?",
            answer:
              "The GIS logo in the photo is curved too, and its letters cross over each other. Send us the logo file first, and we will check it.",
          },
          {
            question: "No logo file yet?",
            answer:
              "Send the clearest photo of the logo you have, and our admin will help prepare it.",
          },
          {
            question: "Can it be used outdoors?",
            answer: (
              <>
                Yes, but the material is different. For outdoors, the sides
                are galvanised steel sheet. You can see examples in our
                article on{" "}
                <Link href="/en/articles/shop-signs-tangerang">shop signs</Link>
                .
              </>
            ),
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

"use client"

/**
 * Formulir di bagian "Cara pesan": pembaca mengisi yang sudah ia tahu, dan
 * pesan WhatsApp-nya tersusun di sampingnya.
 *
 * Isiannya dari `Article.order`. Hasil alat bantu di artikel (nama, warna
 * nyala, jarak baca, tanggal) ikut masuk lewat `useOrder()`.
 */
import { useId } from "react"

import { useOrder } from "@/components/artikel/order-context"
import { chipClass, inputClass, labelClass } from "@/components/artikel/styles"
import { whatsappButtonClass } from "@/components/kontak/button-styles"
import { useLocale } from "@/components/locale-provider"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { whatsappHref } from "@/lib/contact"
import { localized } from "@/lib/i18n"
import { orderMessage, type OrderField } from "@/lib/order"
import { cn } from "@/lib/utils"

const TEXT = localized(
  {
    title: "Isi yang sudah Anda tahu",
    files: (files = "Foto dan logonya") =>
      `Yang kosong boleh dilewati. ${files} dikirim setelah chat terbuka.`,
    message: "Pesan yang akan terkirim",
    send: "Kirim lewat WhatsApp",
    note: "Pesannya masih bisa diubah sebelum dikirim.",
  },
  {
    title: "Fill in what you already know",
    files: (files = "the photos and logo") =>
      `You can skip anything you do not know yet. Send ${files} once the chat is open.`,
    message: "The message that will be sent",
    send: "Send on WhatsApp",
    note: "You can still edit the message before sending it.",
  }
)

export function OrderForm() {
  const locale = useLocale()
  const text = TEXT[locale]
  const { order, values, extras } = useOrder()
  const message = orderMessage(order, values, extras, locale)

  return (
    <form
      onSubmit={(event) => event.preventDefault()}
      className="wide glass mt-9 grid overflow-hidden rounded-3xl lg:grid-cols-[1.1fr_1fr]"
    >
      <div className="flex flex-col gap-5 p-5 sm:p-7">
        <div>
          <h3 className="font-heading text-xl font-bold tracking-tight text-foreground">
            {text.title}
          </h3>
          <p className="mt-1.5 text-[0.9375rem] leading-snug text-pretty text-muted-foreground">
            {text.files(order.files)}
          </p>
        </div>
        {order.fields.map((field) => (
          <Field key={field.id} field={field} />
        ))}
      </div>

      <div className="flex flex-col gap-4 border-(--line) bg-foreground/4 p-5 max-lg:border-t sm:p-7 lg:border-l">
        <h3 className="font-heading text-xl font-bold tracking-tight text-foreground">
          {text.message}
        </h3>
        {/* Gelembung chat, sama dengan di halaman Kontak. */}
        <p className="ml-auto w-full max-w-md rounded-[18px_18px_6px_18px] border border-[#1a9c4b]/35 bg-[#d9fdd3] px-4 py-3 text-[0.9375rem] leading-relaxed wrap-anywhere whitespace-pre-line text-[#10231a] dark:border-[#25D366]/30 dark:bg-[#25D366]/15 dark:text-green-50">
          {message}
        </p>
        <div className="mt-auto pt-2">
          <a
            href={whatsappHref(message)}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(whatsappButtonClass, "h-13 w-full")}
          >
            <WhatsAppIcon className="size-5" />
            {text.send}
          </a>
          <p className="mt-3 text-center text-[0.9375rem] text-muted-foreground">
            {text.note}
          </p>
        </div>
      </div>
    </form>
  )
}

/** Satu isian formulir, menurut jenisnya. */
function Field({ field }: { field: OrderField }) {
  const id = useId()
  const { values, setValue } = useOrder()
  const value = values[field.id] ?? ""

  if (field.type === "choice") {
    return (
      <fieldset className="min-w-0">
        <legend className={labelClass}>{field.label}</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {field.options.map((option) => (
            <label key={option} className={chipClass}>
              <input
                type="radio"
                name={id}
                value={option}
                checked={option === value}
                onChange={() => setValue(field.id, option)}
                className="sr-only"
              />
              {option}
            </label>
          ))}
        </div>
      </fieldset>
    )
  }

  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {field.label}
      </label>
      <input
        id={id}
        type={field.type}
        value={value}
        autoComplete="off"
        placeholder={field.type === "text" ? field.placeholder : undefined}
        onChange={(event) => setValue(field.id, event.target.value)}
        className={cn(inputClass, "mt-2")}
      />
    </div>
  )
}

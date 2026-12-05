/**
 * Menyisipkan data terstruktur (JSON-LD) ke halaman sebagai
 * `<script type="application/ld+json">`.
 *
 * Karakter `<` di-escape menjadi `<` agar isi data tidak bisa menutup
 * tag `<script>` (pencegahan XSS, sesuai panduan JSON-LD Next.js).
 *
 * @param data - Objek schema.org, mis. hasil `getSiteJsonLd()`.
 *
 * @example
 * <JsonLd data={getSiteJsonLd()} />
 */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  )
}

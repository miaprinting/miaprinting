/**
 * Rambu "No Smoking Area" seperti di foto, dipisah per lembar stiker: dasar
 * putih, lalu bagian biru, lalu bagian merah. Dipakai `ColorLayers` dalam
 * keadaan terpisah dan `StickerCostDrawing` dalam keadaan jadi.
 *
 * Setiap lembar digambar di bidang 360 × 240 satuan yang sama, jadi pas kalau
 * ditumpuk. Warnanya dari token `--sticker-*` di `sign.css`.
 */

/** Ukuran rambunya, dalam satuan SVG. */
export const SIGN = { width: 360, height: 240 }

/** Dasarnya: stiker putih seukuran rambu. */
export function WhiteSheet() {
  return (
    <rect
      className="sticker-base"
      width={SIGN.width}
      height={SIGN.height}
      rx={5}
      fill="var(--sticker-white)"
      stroke="var(--sticker-edge)"
      strokeWidth={1.5}
    />
  )
}

/** Bingkai, garis pembatas, dan gambar rokoknya. */
export function BlueSheet() {
  return (
    <path
      fill="var(--sticker-blue)"
      stroke="none"
      // Lubangnya: kotak gambar, kepala rambu, dan kotak tulisan.
      fillRule="evenodd"
      d="M9 9H351V231H9ZM20 20V220H158V20ZM168 20V70H340V20ZM168 78V220H340V78ZM46 113H102V127H46ZM107 113H132V127H107Z"
    />
  )
}

/**
 * Kepala rambu, lingkaran larangan, dan tulisannya.
 *
 * @param id - `id` unik di halaman, untuk lubang huruf di kepala rambunya.
 */
export function RedSheet({ id }: { id: string }) {
  return (
    <g fill="var(--sticker-red)" stroke="none" className="sticker-text">
      {/* Huruf WARNING dan segitiganya dilubangi, jadi yang kelihatan putih di
          sana adalah stiker dasarnya. */}
      <mask id={id} maskUnits="userSpaceOnUse" x={160} y={10} width={190} height={70}>
        <rect x={167} y={19} width={174} height={52} fill="#fff" />
        <g fill="#000">
          <path d="M190 29L205 58H175Z" />
          <text
            x={271}
            y={56}
            fontSize={31}
            textLength={122}
            lengthAdjust="spacingAndGlyphs"
          >
            WARNING
          </text>
        </g>
        <path d="M188.2 37h3.6l-.8 11h-2zM188 50.5h4v4h-4z" fill="#fff" />
      </mask>
      <rect x={167} y={19} width={174} height={52} mask={`url(#${id})`} />

      <g fill="none" stroke="var(--sticker-red)" strokeWidth={14}>
        <circle cx={89} cy={120} r={54} />
        <path d="M51 82L127 158" />
      </g>

      <text x={254} y={108} fontSize={23} textLength={146} lengthAdjust="spacingAndGlyphs">
        NO SMOKING
      </text>
      <text x={254} y={133} fontSize={23} textLength={62} lengthAdjust="spacingAndGlyphs">
        AREA
      </text>
      <rect x={182} y={144} width={144} height={5} />
      <text x={254} y={175} fontSize={20} textLength={52} lengthAdjust="spacingAndGlyphs">
        AREA
      </text>
      <text x={254} y={200} fontSize={20} textLength={150} lengthAdjust="spacingAndGlyphs">
        DILARANG MEROKOK
      </text>
    </g>
  )
}

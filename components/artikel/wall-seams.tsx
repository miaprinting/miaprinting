/**
 * Sambungan panel di dinding (`.wall`), meniru fasad bergelombang Bright
 * Eyewear. Warnanya dari `--seam`; di dinding kantor garisnya tidak tampak.
 */
export function WallSeams() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 600"
      preserveAspectRatio="none"
      className="wall-seams"
    >
      <path d="M0 96C300 62 430 138 720 100S1160 62 1440 104M0 250C300 216 430 296 720 254S1160 214 1440 260M0 404C300 372 430 448 720 408S1160 370 1440 414M0 552C300 522 430 596 720 556S1160 520 1440 560" />
      <path d="M236 0V600M604 0V600M972 0V600M1306 0V600" />
    </svg>
  )
}

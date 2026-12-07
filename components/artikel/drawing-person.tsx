/** Tinggi gambar orang di bawah ini, dalam satuan gambarnya sendiri. */
const DRAWN_HEIGHT = 36.7

/** Tinggi orang yang digambar (m), sebagai pembanding ukuran. */
export const PERSON_HEIGHT = 1.65

/**
 * Orang setinggi 165 cm untuk pembanding di gambar berskala.
 *
 * @param x - Letak kakinya.
 * @param y - Letak kakinya.
 * @param scale - Satuan gambar per meter.
 */
export function DrawingPerson({
  x,
  y,
  scale,
}: {
  x: number
  y: number
  scale: number
}) {
  return (
    <g
      className="drawing-person"
      transform={`translate(${x} ${y}) scale(${(PERSON_HEIGHT * scale) / DRAWN_HEIGHT})`}
    >
      <circle cy={-33.4} r={3.3} />
      <path d="M-2.7-28.8h5.4q2.7 0 3 2.7l1 10.8q.1 1.2-.8 1.3t-1.2-1l-.9-7.5-.2 6.5.5 16h-3l-.8-14.5h-.6l-.8 14.5h-3l.5-16-.2-6.5-.9 7.5q-.3 1.1-1.2 1t-.8-1.3l1-10.8q.3-2.7 3-2.7z" />
    </g>
  )
}

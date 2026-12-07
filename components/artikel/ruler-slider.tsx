/**
 * Penggeser angka di atas mistar: satu garis untuk setiap langkahnya.
 * Dipakai kalkulator tinggi huruf dan cek lebar dinding.
 *
 * Dirender dari Client Component, jadi `onChange` boleh berupa fungsi.
 */
import { labelClass } from "@/components/artikel/styles"
import { cn } from "@/lib/utils"

/**
 * @param id - `id` untuk penggesernya; labelnya menunjuk ke sini.
 * @param display - Nilai yang tampil di kanan label, mis. "30 meter".
 */
export function RulerSlider({
  id,
  label,
  display,
  min,
  max,
  step,
  value,
  onChange,
}: {
  id: string
  label: string
  display: string
  min: number
  max: number
  step: number
  value: number
  onChange: (value: number) => void
}) {
  const marks = Array.from({ length: (max - min) / step + 1 }, (_, i) => i)

  return (
    <div className="w-full">
      <label htmlFor={id} className={cn(labelClass, "flex justify-between gap-3")}>
        {label}
        <output htmlFor={id} className="text-(--accent-ink)">
          {display}
        </output>
      </label>
      <div className="relative mt-1">
        {/* Garisnya mulai dan berakhir di titik tengah tombol penggeser. */}
        <div
          aria-hidden
          className="absolute inset-x-3.5 top-2.5 flex h-3 items-end justify-between"
        >
          {marks.map((mark) => (
            <span
              key={mark}
              className={cn(
                "w-0 border-l border-(--drawing-line)",
                mark % 2 === 0 ? "h-3" : "h-2"
              )}
            />
          ))}
        </div>
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          aria-valuetext={display}
          onChange={(event) => onChange(Number(event.target.value))}
          className="ruler-range relative rounded-full outline-none focus-visible:ring-3 focus-visible:ring-cyan-600/45 dark:focus-visible:ring-cyan-300/45"
        />
      </div>
    </div>
  )
}

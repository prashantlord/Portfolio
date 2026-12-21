import { useEffect, useRef } from 'react'

const CELL = 10
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
const STOPS = [
  [0, '#fff1d6'],
  [0.2, '#ffc98f'],
  [0.48, '#ff8f6b'],
  [0.68, '#e5567a'],
  [0.86, '#8a4fb0'],
  [1, '#3c3f9e'],
].map(([p, c]) => [p, hex(c)])
// 4x4 Bayer matrix for ordered dithering
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]
// [x as fraction of width, y as fraction of page height]
const SPARKS = [
  [0.78, 0.03],
  [0.91, 0.075],
  [0.64, 0.095],
  [0.93, 0.47],
  [0.05, 0.52],
  [0.5, 0.6],
  [0.9, 0.64],
]

/* Page-long pixel-dithered gradient. Drawn at low resolution on a canvas and
   scaled up, so every cell is a visible block. It drifts slowly in steps. */
export default function Background() {
  const ref = useRef(null)

  useEffect(() => {
    const cv = ref.current
    const ctx = cv.getContext('2d')
    const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches
    let cols = 0
    let rows = 0
    let img = null
    let phase = 0
    let dead = false

    function paint() {
      if (!img) return
      const d = img.data
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          let t =
            r / rows +
            0.03 * Math.sin(c * 0.13 + r * 0.07 + phase) +
            0.015 * Math.sin(c * 0.31 - r * 0.11 - phase * 1.3)
          t = t < 0 ? 0 : t > 1 ? 1 : t
          let i = 0
          while (i < STOPS.length - 2 && t > STOPS[i + 1][0]) i++
          const a = STOPS[i]
          const b = STOPS[i + 1]
          let s = (t - a[0]) / (b[0] - a[0])
          s = s < 0 ? 0 : s > 1 ? 1 : s
          const col = s > (BAYER[(r & 3) * 4 + (c & 3)] + 0.5) / 16 ? b[1] : a[1]
          const o = (r * cols + c) * 4
          d[o] = col[0]
          d[o + 1] = col[1]
          d[o + 2] = col[2]
          d[o + 3] = 255
        }
      }
      ctx.putImageData(img, 0, 0)
      ctx.fillStyle = '#fefcf5'
      SPARKS.forEach(([fx, fy], k) => {
        const cx = Math.floor(fx * cols)
        const cy = Math.floor(fy * rows)
        const a = 1 + ((Math.floor(phase * 2) + k) % 2)
        ctx.fillRect(cx - a, cy, 2 * a + 1, 1)
        ctx.fillRect(cx, cy - a, 1, 2 * a + 1)
      })
    }

    function size() {
      if (dead) return
      const w = document.documentElement.clientWidth
      const h = document.body.offsetHeight
      cols = Math.ceil(w / CELL)
      rows = Math.ceil(h / CELL)
      cv.width = cols
      cv.height = rows
      cv.style.height = h + 'px'
      img = ctx.createImageData(cols, rows)
      paint()
    }

    size()
    const ro = new ResizeObserver(size)
    ro.observe(document.body)
    document.fonts?.ready.then(size)
    const timer = reduce
      ? null
      : setInterval(() => {
          if (!document.hidden) {
            phase += 0.06
            paint()
          }
        }, 140)

    return () => {
      dead = true
      ro.disconnect()
      if (timer) clearInterval(timer)
    }
  }, [])

  return (
    <canvas
      ref={ref}
      id="bg"
      aria-hidden="true"
      className="pixelated absolute top-0 left-0 z-[-1] block w-full"
    />
  )
}

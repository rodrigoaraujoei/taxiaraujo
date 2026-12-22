'use client'

import { motion, useMotionValue, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useEffect, useRef } from 'react'

/*
  A map of the coast from Porto to Santiago (north up). Positions are real latitudes and
  longitudes projected onto a 400 x 600 box. Coastline: Natural Earth 1:10m (public domain),
  simplified to about 300 m. Decorative: the stops are also a real <ol>.
*/
const W = 400
const H = 600
const x = (lon: number) => (lon + 9.5) * 231
const y = (lat: number) => (42.98 - lat) * 310.9
const pt = ([lon, lat]: readonly number[]) => `${x(lon).toFixed(1)},${y(lat).toFixed(1)}`

const COAST = [
  [-9.272, 43.031],
  [-9.251, 43.017],
  [-9.292, 42.923],
  [-9.268, 42.891],
  [-9.252, 42.92],
  [-9.236, 42.935],
  [-9.224, 42.94],
  [-9.214, 42.939],
  [-9.21, 42.926],
  [-9.196, 42.927],
  [-9.19, 42.932],
  [-9.196, 42.949],
  [-9.183, 42.945],
  [-9.168, 42.927],
  [-9.135, 42.918],
  [-9.138, 42.896],
  [-9.149, 42.884],
  [-9.141, 42.857],
  [-9.108, 42.845],
  [-9.1, 42.833],
  [-9.113, 42.816],
  [-9.135, 42.813],
  [-9.113, 42.766],
  [-9.1, 42.758],
  [-9.081, 42.755],
  [-9.069, 42.76],
  [-9.046, 42.778],
  [-9.049, 42.795],
  [-9.028, 42.798],
  [-8.977, 42.792],
  [-8.951, 42.795],
  [-8.928, 42.803],
  [-8.913, 42.817],
  [-8.908, 42.839],
  [-8.888, 42.831],
  [-8.885, 42.815],
  [-8.898, 42.792],
  [-8.922, 42.788],
  [-8.963, 42.751],
  [-9.006, 42.734],
  [-9.03, 42.708],
  [-9.039, 42.661],
  [-9.066, 42.62],
  [-9.071, 42.596],
  [-9.033, 42.578],
  [-9.026, 42.543],
  [-9.012, 42.531],
  [-8.981, 42.551],
  [-8.97, 42.579],
  [-8.934, 42.587],
  [-8.922, 42.594],
  [-8.936, 42.606],
  [-8.889, 42.631],
  [-8.895, 42.62],
  [-8.881, 42.612],
  [-8.869, 42.617],
  [-8.847, 42.641],
  [-8.857, 42.649],
  [-8.84, 42.682],
  [-8.826, 42.674],
  [-8.804, 42.646],
  [-8.785, 42.641],
  [-8.767, 42.645],
  [-8.754, 42.657],
  [-8.737, 42.688],
  [-8.731, 42.688],
  [-8.776, 42.605],
  [-8.788, 42.592],
  [-8.814, 42.581],
  [-8.823, 42.57],
  [-8.825, 42.537],
  [-8.813, 42.503],
  [-8.825, 42.495],
  [-8.827, 42.462],
  [-8.852, 42.461],
  [-8.874, 42.469],
  [-8.861, 42.476],
  [-8.861, 42.485],
  [-8.881, 42.497],
  [-8.917, 42.488],
  [-8.935, 42.479],
  [-8.943, 42.469],
  [-8.888, 42.456],
  [-8.868, 42.415],
  [-8.844, 42.404],
  [-8.811, 42.401],
  [-8.758, 42.407],
  [-8.694, 42.44],
  [-8.655, 42.441],
  [-8.663, 42.427],
  [-8.727, 42.389],
  [-8.765, 42.356],
  [-8.772, 42.343],
  [-8.813, 42.346],
  [-8.831, 42.342],
  [-8.827, 42.297],
  [-8.833, 42.289],
  [-8.847, 42.305],
  [-8.853, 42.305],
  [-8.868, 42.256],
  [-8.848, 42.261],
  [-8.785, 42.26],
  [-8.774, 42.269],
  [-8.675, 42.299],
  [-8.65, 42.336],
  [-8.635, 42.346],
  [-8.623, 42.347],
  [-8.625, 42.302],
  [-8.772, 42.222],
  [-8.806, 42.197],
  [-8.816, 42.175],
  [-8.847, 42.161],
  [-8.843, 42.154],
  [-8.824, 42.148],
  [-8.819, 42.14],
  [-8.827, 42.131],
  [-8.885, 42.126],
  [-8.895, 42.119],
  [-8.899, 42.102],
  [-8.881, 41.893],
  [-8.865, 41.889],
  [-8.833, 41.914],
  [-8.795, 41.926],
  [-8.777, 41.937],
  [-8.751, 41.969],
  [-8.763, 41.932],
  [-8.797, 41.903],
  [-8.868, 41.859],
  [-8.875, 41.85],
  [-8.879, 41.839],
  [-8.872, 41.811],
  [-8.88, 41.737],
  [-8.861, 41.704],
  [-8.83, 41.695],
  [-8.696, 41.722],
  [-8.743, 41.697],
  [-8.827, 41.683],
  [-8.831, 41.672],
  [-8.786, 41.491],
  [-8.775, 41.468],
  [-8.786, 41.435],
  [-8.784, 41.394],
  [-8.744, 41.328],
  [-8.745, 41.297],
  [-8.732, 41.263],
  [-8.737, 41.25],
  [-8.686, 41.159],
  [-8.648, 41.153],
  [-8.648, 41.147],
  [-8.666, 41.133],
  [-8.667, 41.098],
  [-8.655, 41.031],
] as const
const LAND = `M${COAST.map(pt).join(' L')} L${W + 10},${H + 10} L${W + 10},-10 Z`

/** Stops north to south, same order as the list. */
export const STOP_COORDS: Record<string, readonly [number, number]> = {
  'Santiago de Compostela': [-8.5456, 42.8806],
  Padrón: [-8.6606, 42.7385],
  'Caldas de Reis': [-8.6425, 42.6047],
  Pontevedra: [-8.6444, 42.431],
  Redondela: [-8.6097, 42.2833],
  Vigo: [-8.7207, 42.2406],
  Baiona: [-8.8496, 42.118],
  'A Guarda': [-8.8742, 41.9013],
  Caminha: [-8.8381, 41.8747],
  'Viana do Castelo': [-8.8329, 41.6932],
  Esposende: [-8.781, 41.5326],
  'Vila do Conde': [-8.747, 41.3527],
  Porto: [-8.611, 41.1496],
}

const LABEL_X = 246
const labelY = (i: number, n: number) => 31 + (i * (H - 62)) / (n - 1)

export type MapStop = { key: string; name: string; here: boolean; end: boolean }

export function SantiagoMap({
  stops,
  routeLabel,
  hereLabel,
}: {
  stops: MapStop[]
  routeLabel: string
  hereLabel: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })

  // Drawn and flat by default (server, no JavaScript, reduced motion); follows the scroll
  // only after hydration.
  const progress = useMotionValue(1)
  useEffect(() => {
    if (reduce) {
      progress.set(1)
      return
    }
    progress.set(scrollYProgress.get())
    return scrollYProgress.on('change', (v) => progress.set(v))
  }, [reduce, scrollYProgress, progress])

  const draw = useTransform(progress, [0.15, 1], [0, 1])
  const tilt = useTransform(progress, [0, 0.7], [26, 0])

  const points = stops.map((s) => STOP_COORDS[s.key])
  const route = `M${[...points].reverse().map(pt).join(' L')}`
  const n = stops.length

  return (
    <div ref={ref} className="[perspective:1400px]">
      <motion.div
        style={{ rotateX: tilt, transformOrigin: '50% 100%' }}
        className="relative aspect-[2/3] w-full overflow-hidden rounded-(--radius-l) bg-[#e4f1f6] shadow-floating"
      >
        <svg
          viewBox={`0 0 ${W} ${H}`}
          aria-hidden="true"
          focusable="false"
          className="absolute inset-0 size-full"
        >
          <defs>
            <clipPath id="route-drawn">
              <motion.rect x="0" y="0" width={W} height={H} style={{ scaleY: draw, originY: 1 }} />
            </clipPath>
          </defs>

          {/* Land with a thin raised edge towards the sea. */}
          <path d={LAND} transform="translate(-5 6)" fill="#b7dcea" />
          <path d={LAND} fill="#ffffff" stroke="#c6e2ec" strokeWidth="1" />

          {/* Leader lines from each stop to its label. */}
          {points.map((p, i) => (
            <line
              key={stops[i].key}
              x1={x(p[0])}
              y1={y(p[1])}
              x2={LABEL_X - 6}
              y2={labelY(i, n)}
              stroke="#dde6ea"
              strokeWidth="1"
            />
          ))}

          <path
            d={route}
            fill="none"
            stroke="#342e2c"
            strokeOpacity="0.25"
            strokeWidth="2"
            strokeDasharray="2 6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={route}
            clipPath="url(#route-drawn)"
            fill="none"
            stroke="#2ea3c9"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {points.map((p, i) => {
            const s = stops[i]
            if (s.here) return null
            return (
              <circle
                key={s.key}
                cx={x(p[0])}
                cy={y(p[1])}
                r={s.end ? 7 : 4.5}
                fill="#ffffff"
                stroke="#2ea3c9"
                strokeWidth={s.end ? 3.5 : 2.5}
              />
            )
          })}
          {points.map((p, i) =>
            stops[i].here ? (
              <g key="here" transform={`translate(${x(p[0])} ${y(p[1])})`}>
                <circle r="17" fill="#ffffff" stroke="#dde6ea" />
                <image
                  href="/brand/logos/svg/simbolo-fundo-claro.svg"
                  x="-13"
                  y="-13"
                  width="26"
                  height="26"
                />
              </g>
            ) : null,
          )}
        </svg>

        <p
          aria-hidden="true"
          className="absolute top-3 left-4 flex items-center gap-1 font-display text-sm font-bold text-ink-soft"
        >
          <span className="text-brand-deep">▲</span> N
        </p>

        <ol aria-label={routeLabel}>
          {stops.map((s, i) => (
            <li
              key={s.key}
              className="absolute right-2 -translate-y-1/2 leading-tight"
              style={{ top: `${(labelY(i, n) / H) * 100}%`, left: `${(LABEL_X / W) * 100}%` }}
            >
              {s.here ? (
                <>
                  <span className="block font-display text-sm font-extrabold whitespace-nowrap sm:text-lg">
                    {s.name}
                  </span>
                  <span className="mt-0.5 inline-block rounded-full bg-ink px-2 py-px text-xs font-semibold text-white">
                    {hereLabel}
                  </span>
                </>
              ) : (
                <span
                  className={
                    s.end
                      ? 'font-display text-[0.9375rem] font-bold sm:text-base'
                      : 'text-sm text-ink-soft'
                  }
                >
                  {s.name}
                </span>
              )}
            </li>
          ))}
        </ol>
      </motion.div>
    </div>
  )
}

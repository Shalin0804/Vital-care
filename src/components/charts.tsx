import { motion } from 'framer-motion'
import { useId, useState } from 'react'
import { ease } from './ui'

type Pt = { m: string; v: number }

/** Smooth area chart with hover tooltip. Pure SVG, no chart lib. */
export function AreaChart({ data, height = 220, format = (v: number) => String(v) }: { data: Pt[]; height?: number; format?: (v: number) => string }) {
  const id = useId()
  const [hover, setHover] = useState<number | null>(null)
  const W = 600, H = height, pad = 24
  const max = Math.max(...data.map(d => d.v)) * 1.1
  const min = Math.min(...data.map(d => d.v)) * 0.85
  const x = (i: number) => pad + (i * (W - pad * 2)) / (data.length - 1)
  const y = (v: number) => H - pad - ((v - min) / (max - min)) * (H - pad * 2)
  const pts = data.map((d, i) => [x(i), y(d.v)] as const)
  // Catmull-Rom → bezier for a soft curve
  const line = pts.reduce((acc, p, i, a) => {
    if (i === 0) return `M${p[0]},${p[1]}`
    const p0 = a[i - 2] ?? a[i - 1], p1 = a[i - 1], p3 = a[i + 1] ?? p
    const c1 = [p1[0] + (p[0] - p0[0]) / 6, p1[1] + (p[1] - p0[1]) / 6]
    const c2 = [p[0] - (p3[0] - p1[0]) / 6, p[1] - (p3[1] - p1[1]) / 6]
    return `${acc} C${c1[0]},${c1[1]} ${c2[0]},${c2[1]} ${p[0]},${p[1]}`
  }, '')
  const area = `${line} L${x(data.length - 1)},${H - pad} L${x(0)},${H - pad} Z`
  return (
    <div className="relative">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full overflow-visible" onMouseLeave={() => setHover(null)}>
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#718B73" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#718B73" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map(f => <line key={f} x1={pad} x2={W - pad} y1={pad + f * (H - pad * 2)} y2={pad + f * (H - pad * 2)} stroke="#252B27" strokeOpacity="0.06" strokeDasharray="4 6" />)}
        <motion.path d={area} fill={`url(#${id})`} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, delay: 0.4 }} />
        <motion.path d={line} fill="none" stroke="#254C3A" strokeWidth="2.5" strokeLinecap="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease }} />
        {pts.map(([px, py], i) => (
          <g key={i} onMouseEnter={() => setHover(i)}>
            <rect x={px - (W - pad * 2) / data.length / 2} y={0} width={(W - pad * 2) / data.length} height={H} fill="transparent" />
            {hover === i && <line x1={px} x2={px} y1={pad} y2={H - pad} stroke="#718B73" strokeOpacity="0.4" />}
            <circle cx={px} cy={py} r={hover === i ? 6 : 0} fill="#fff" stroke="#254C3A" strokeWidth="2.5" className="transition-all" />
          </g>
        ))}
        {data.map((d, i) => <text key={d.m} x={x(i)} y={H - 4} textAnchor="middle" className="fill-charcoal/40 text-[11px]">{d.m}</text>)}
      </svg>
      {hover !== null && (
        <div className="pointer-events-none absolute -translate-x-1/2 -translate-y-full rounded-xl bg-forest px-3 py-1.5 text-xs text-ivory shadow-lift"
          style={{ left: `${(pts[hover][0] / W) * 100}%`, top: `${(pts[hover][1] / H) * 100 - 4}%` }}>
          <span className="text-ivory/60">{data[hover].m} · </span>{format(data[hover].v)}
        </div>
      )}
    </div>
  )
}

export function BarChart({ data, height = 200 }: { data: { label: string; a: number; b: number }[]; height?: number }) {
  const max = Math.max(...data.map(d => d.a + d.b))
  return (
    <div className="flex items-end justify-between gap-2 sm:gap-3" style={{ height }}>
      {data.map((d, i) => (
        <div key={d.label} className="group flex flex-1 flex-col items-center gap-2">
          <div className="relative flex w-full max-w-9 flex-col justify-end overflow-hidden rounded-xl bg-beige/50" style={{ height: height - 24 }}>
            <motion.div title={`${d.b} follow-ups`} className="w-full bg-sage-light" initial={{ height: 0 }} whileInView={{ height: `${(d.b / max) * 100}%` }} viewport={{ once: true }} transition={{ duration: 1, delay: i * 0.05, ease }} />
            <motion.div title={`${d.a} new`} className="w-full bg-forest" initial={{ height: 0 }} whileInView={{ height: `${(d.a / max) * 100}%` }} viewport={{ once: true }} transition={{ duration: 1, delay: i * 0.05 + 0.1, ease }} />
          </div>
          <span className="text-[11px] text-charcoal/45">{d.label}</span>
        </div>
      ))}
    </div>
  )
}

export function Donut({ parts, size = 160, label, sub }: { parts: { v: number; color: string; label: string }[]; size?: number; label: string; sub: string }) {
  const total = parts.reduce((s, p) => s + p.v, 0)
  const r = 42, c = 2 * Math.PI * r
  let acc = 0
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" className="-rotate-90">
        <circle cx="50" cy="50" r={r} fill="none" stroke="#E8E1D3" strokeWidth="10" opacity="0.5" />
        {parts.map(p => {
          const len = (p.v / total) * c
          const el = (
            <motion.circle key={p.label} cx="50" cy="50" r={r} fill="none" stroke={p.color} strokeWidth="10" strokeLinecap="round"
              strokeDasharray={`${Math.max(len - 3, 0)} ${c}`} initial={{ strokeDashoffset: c }} whileInView={{ strokeDashoffset: -acc }} viewport={{ once: true }} transition={{ duration: 1.4, ease }} />
          )
          acc += len
          return el
        })}
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">
        <div><div className="font-serif text-3xl text-forest">{label}</div><div className="text-[11px] text-muted">{sub}</div></div>
      </div>
    </div>
  )
}

export function Sparkline({ data, color = '#718B73' }: { data: number[]; color?: string }) {
  const max = Math.max(...data), min = Math.min(...data)
  const d = data.map((v, i) => `${i ? 'L' : 'M'}${(i / (data.length - 1)) * 100},${30 - ((v - min) / (max - min || 1)) * 26 - 2}`).join(' ')
  return <svg viewBox="0 0 100 30" className="h-8 w-24" preserveAspectRatio="none"><path d={d} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" /></svg>
}

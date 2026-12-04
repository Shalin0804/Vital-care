import { useId } from 'react'
import {
  Area, AreaChart as RArea, Bar, BarChart as RBar, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from 'recharts'

type Pt = { m: string; v: number }

const tooltipStyle = {
  contentStyle: { background: '#254C3A', border: 'none', borderRadius: 12, color: '#FAF9F4', fontSize: 12, padding: '6px 10px', boxShadow: '0 12px 32px -12px rgb(37 76 58 / .5)' },
  itemStyle: { color: '#FAF9F4' }, labelStyle: { color: 'rgba(250,249,244,.6)' }, cursor: { stroke: '#718B73', strokeOpacity: 0.4 },
}
const axis = { tick: { fill: 'rgba(37,43,39,.45)', fontSize: 11 }, axisLine: false, tickLine: false } as const

export function AreaChart({ data, height = 240, format = (v: number) => String(v) }: { data: Pt[]; height?: number; format?: (v: number) => string }) {
  const id = useId().replace(/:/g, '')
  return (
    <ResponsiveContainer width="100%" height={height}>
      <RArea data={data} margin={{ top: 10, right: 8, left: -12, bottom: 0 }}>
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#718B73" stopOpacity={0.35} />
            <stop offset="100%" stopColor="#718B73" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} stroke="#252B27" strokeOpacity={0.06} strokeDasharray="4 6" />
        <XAxis dataKey="m" {...axis} />
        <YAxis {...axis} width={48} tickFormatter={format} />
        <Tooltip {...tooltipStyle} formatter={(v) => [format(Number(v)), '']} separator="" />
        <Area type="monotone" dataKey="v" stroke="#254C3A" strokeWidth={2.5} fill={`url(#${id})`} animationDuration={1400}
          activeDot={{ r: 6, fill: '#fff', stroke: '#254C3A', strokeWidth: 2.5 }} />
      </RArea>
    </ResponsiveContainer>
  )
}

export function BarChart({ data, height = 220, keys = ['New', 'Follow-up'] }: { data: { label: string; a: number; b: number }[]; height?: number; keys?: [string, string] }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <RBar data={data} margin={{ top: 6, right: 0, left: -24, bottom: 0 }} barCategoryGap="28%">
        <CartesianGrid vertical={false} stroke="#252B27" strokeOpacity={0.06} />
        <XAxis dataKey="label" {...axis} />
        <YAxis {...axis} allowDecimals={false} />
        <Tooltip {...tooltipStyle} cursor={{ fill: 'rgba(232,225,211,.45)' }} />
        <Bar dataKey="a" name={keys[0]} stackId="s" fill="#254C3A" animationDuration={1000} />
        <Bar dataKey="b" name={keys[1]} stackId="s" fill="#A5B8A6" radius={[8, 8, 0, 0]} animationDuration={1000} />
      </RBar>
    </ResponsiveContainer>
  )
}

export function Donut({ parts, size = 160, label, sub }: { parts: { v: number; color: string; label: string }[]; size?: number; label: string; sub: string }) {
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <PieChart width={size} height={size}>
        <Pie data={parts} dataKey="v" nameKey="label" innerRadius={size * 0.36} outerRadius={size * 0.48} paddingAngle={2} cornerRadius={6} stroke="none" startAngle={90} endAngle={-270} animationDuration={1200}>
          {parts.map(p => <Cell key={p.label} fill={p.color} />)}
        </Pie>
        <Tooltip {...tooltipStyle} />
      </PieChart>
      <div className="pointer-events-none absolute inset-0 grid place-items-center text-center">
        <div><div className="font-serif text-2xl text-forest">{label}</div><div className="text-[11px] text-muted">{sub}</div></div>
      </div>
    </div>
  )
}

export function Sparkline({ data, color = '#718B73' }: { data: number[]; color?: string }) {
  return (
    <div className="h-8 w-24">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data.map((v, i) => ({ i, v }))}><Line type="monotone" dataKey="v" stroke={color} strokeWidth={2} dot={false} isAnimationActive={false} /></LineChart>
      </ResponsiveContainer>
    </div>
  )
}

import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import {
  ArrowDownRight, ArrowLeft, ArrowUpRight, BarChart3, CalendarCheck, CalendarClock, CalendarDays, CalendarRange, Check, CheckCircle2, ChevronLeft, ChevronRight,
  Download, Eye, FileText, Filter, IndianRupee, Laptop, LayoutDashboard, Leaf, Loader2, Mail, MapPin, MessageCircle, Newspaper, Phone, Pill, Plus, Settings,
  Stethoscope, UserPlus, Users, X, XCircle,
} from 'lucide-react'
import DashboardShell, { DashHeader, type NavGroup } from '../../layouts/DashboardShell'
import { AreaChart, BarChart, Donut, Sparkline } from '../../components/charts'
import { Avatar, Badge, Button, Counter, Modal, Tabs, cx, ease, fmtDate, useToast } from '../../components/ui'
import { activities, appointments as seedAppointments, patientGrowth, patients, prescriptions, revenueByMonth, timeSlots, treatments, type Appointment, type Patient, type Status } from '../../data/mock'
import { doctor, opds } from '../../data/clinic'

const groups: NavGroup[] = [
  { items: [{ to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true }] },
  { title: 'Clinic', items: [
    { to: '/admin/patients', label: 'Patients', icon: Users },
    { to: '/admin/appointments', label: 'Appointments', icon: CalendarCheck, badge: '3' },
    { to: '/admin/calendar', label: 'Calendar', icon: CalendarRange },
    { to: '/admin/doctors', label: 'Doctors', icon: Stethoscope },
    { to: '/admin/prescriptions', label: 'Prescriptions', icon: Pill },
    { to: '/admin/treatments', label: 'Treatments', icon: Leaf },
  ] },
  { title: 'Growth', items: [
    { to: '/admin/whatsapp', label: 'WhatsApp Automation', icon: MessageCircle },
    { to: '/admin/reports', label: 'Reports & Analytics', icon: BarChart3 },
    { to: '/admin/content', label: 'Website Content', icon: Newspaper },
    { to: '/admin/settings', label: 'Settings', icon: Settings },
  ] },
]

export function AdminLayout() {
  return (
    <DashboardShell dark groups={groups} label="Admin Console" base="/admin" logoutTo="/admin/login"
      user={{ name: 'Clinic Admin', role: 'Demo account' }}
      notifications={[{ title: '3 pending bookings', text: 'Awaiting approval for today and Sunday.', time: '5m' }, { title: 'WhatsApp delivery failed', text: 'Jignesh Solanki — cancellation notice.', time: '1h' }, { title: 'Follow-ups due', text: '3 patients are due for follow-up this week.', time: '3h' }]}
      sidebarFooter={
        <div className="rounded-2xl bg-ivory/5 p-4 ring-1 ring-ivory/10">
          <div className="text-[11px] uppercase tracking-[0.2em] text-leaf">Prototype</div>
          <p className="mt-1.5 text-xs text-ivory/55">All dashboard figures are fictional demo data.</p>
        </div>
      } />
  )
}

/* ---------- shared bits ---------- */
export function Panel({ title, action, children, className }: { title?: ReactNode; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={cx('card p-5 sm:p-6', className)}>
      {(title || action) && <div className="mb-5 flex flex-wrap items-center justify-between gap-3"><h2 className="font-serif text-xl text-forest">{title}</h2>{action}</div>}
      {children}
    </div>
  )
}

export function Table({ head, children, min = 720 }: { head: string[]; children: ReactNode; min?: number }) {
  return (
    <div className="-mx-5 overflow-x-auto sm:-mx-6">
      <table className="w-full text-left text-sm" style={{ minWidth: min }}>
        <thead><tr className="border-y border-charcoal/5 bg-ivory/60 text-[11px] uppercase tracking-wider text-muted">{head.map((h, i) => <th key={h + i} className="px-5 py-3 font-medium sm:first:pl-6">{h}</th>)}</tr></thead>
        <tbody className="divide-y divide-charcoal/5">{children}</tbody>
      </table>
    </div>
  )
}

export function SearchInput({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder: string }) {
  return (
    <label className="relative block w-full sm:w-64">
      <span className="sr-only">{placeholder}</span>
      <svg className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
      <input value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} className="w-full rounded-full border border-charcoal/10 bg-white py-2 pl-10 pr-4 text-sm outline-none focus:border-sage" />
    </label>
  )
}

export function Select({ value, onChange, options, label }: { value: string; onChange: (v: string) => void; options: string[]; label: string }) {
  return (
    <label className="relative">
      <span className="sr-only">{label}</span>
      <Filter className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
      <select value={value} onChange={e => onChange(e.target.value)} className="w-full appearance-none rounded-full border border-charcoal/10 bg-white py-2 pl-10 pr-8 text-sm outline-none focus:border-sage">{options.map(o => <option key={o}>{o}</option>)}</select>
    </label>
  )
}

function Kpi({ icon: I, label, value, delta, up = true, spark, prefix, suffix, decimals = 0, i = 0, dark }: { icon: typeof Users; label: string; value: number; delta: string; up?: boolean; spark: number[]; prefix?: string; suffix?: string; decimals?: number; i?: number; dark?: boolean }) {
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05, ease, duration: 0.6 }}
      className={cx('rounded-3xl p-5 transition hover:-translate-y-0.5', dark ? 'bg-forest text-ivory' : 'card hover:shadow-lift')}>
      <div className="flex items-center justify-between">
        <span className={cx('grid h-10 w-10 place-items-center rounded-xl', dark ? 'bg-ivory/10' : 'bg-sage/15 text-forest')}><I className="h-5 w-5" /></span>
        <span className={cx('flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[11px]', up ? (dark ? 'bg-leaf/25 text-ivory' : 'bg-sage/15 text-forest') : 'bg-red-50 text-red-700')}>
          {up ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}{delta}
        </span>
      </div>
      <div className="mt-5 flex items-end justify-between gap-2">
        <div>
          <div className="font-serif text-3xl"><Counter to={value} prefix={prefix} suffix={suffix} decimals={decimals} /></div>
          <div className={cx('mt-1 text-xs', dark ? 'text-ivory/60' : 'text-muted')}>{label}</div>
        </div>
        <Sparkline data={spark} color={dark ? '#A5B8A6' : '#718B73'} />
      </div>
    </motion.div>
  )
}

/** Make a clickable table row reachable and operable from the keyboard. */
const rowProps = (fn: () => void) => ({ onClick: fn, tabIndex: 0, onKeyDown: (e: KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn() } } })

const locIcon = (l: Appointment['location']) => l === 'Online' ? <Laptop className="h-3.5 w-3.5" /> : <MapPin className="h-3.5 w-3.5" />

/* ---------- Overview ---------- */
export function AdminDashboard() {
  const today = seedAppointments.filter(a => a.date === '2026-12-04')
  const toast = useToast()
  const [range, setRange] = useState<'Revenue' | 'Patients'>('Revenue')
  const week = [
    { label: 'Mon', a: 6, b: 14 }, { label: 'Tue', a: 5, b: 16 }, { label: 'Wed', a: 7, b: 13 }, { label: 'Thu', a: 4, b: 17 },
    { label: 'Fri', a: 8, b: 15 }, { label: 'Sat', a: 9, b: 18 }, { label: 'Sun', a: 5, b: 11 },
  ]
  return (
    <div className="space-y-6">
      <DashHeader title={<>Good morning, <em className="text-sage">team</em>.</>} text="Here’s VitalCare today — Friday, 4 December (demo data)."
        actions={<><Button size="sm" variant="outline" onClick={() => toast.show('Overview report exported (demo — no file saved)')}><Download className="h-4 w-4" />Export</Button><Button size="sm" to="/admin/appointments"><Plus className="h-4 w-4" />New appointment</Button></>} />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6">
        <Kpi i={0} dark icon={Users} label="Total patients" value={1098} delta="4.4%" spark={patientGrowth.map(p => p.v)} />
        <Kpi i={1} icon={CalendarDays} label="Today’s appointments" value={today.length} delta="2 more" spark={[3, 5, 4, 6, 5, 7, 6]} />
        <Kpi i={2} icon={CalendarClock} label="Upcoming (7 days)" value={38} delta="6.2%" spark={[22, 26, 25, 30, 31, 35, 38]} />
        <Kpi i={3} icon={CheckCircle2} label="Completed this month" value={164} delta="5.1%" spark={[110, 120, 128, 135, 148, 156, 164]} />
        <Kpi i={4} icon={XCircle} label="Cancelled this month" value={9} delta="2" up={false} spark={[4, 6, 5, 7, 6, 8, 9]} />
        <Kpi i={5} icon={IndianRupee} label="Monthly revenue" value={2.05} decimals={2} prefix="₹" suffix="L" delta="6.8%" spark={revenueByMonth.map(r => r.v)} />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <Panel title={range === 'Revenue' ? 'Monthly revenue' : 'Patient growth'} action={<Tabs tabs={['Revenue', 'Patients'] as const} value={range} onChange={setRange} />}>
          <div className="mb-2 flex items-baseline gap-3"><span className="font-serif text-4xl text-forest">{range === 'Revenue' ? '₹19.0L' : '1,098'}</span><span className="text-sm text-sage">{range === 'Revenue' ? 'this year' : 'registered patients'}</span></div>
          <AnimatePresence mode="wait">
            <motion.div key={range} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {range === 'Revenue' ? <AreaChart data={revenueByMonth} format={v => `₹${v}L`} /> : <AreaChart data={patientGrowth} format={v => v.toLocaleString('en-IN')} />}
            </motion.div>
          </AnimatePresence>
        </Panel>
        <Panel title="Appointment analytics" action={<span className="text-xs text-muted">This week</span>}>
          <div className="mb-2 flex gap-4 text-xs text-muted"><span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-forest" />New</span><span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-sage-light" />Follow-up</span></div>
          <BarChart data={week} height={210} />
          <div className="mt-4 grid grid-cols-3 gap-2 border-t border-charcoal/5 pt-4 text-center">
            <div><div className="font-serif text-2xl text-forest">148</div><div className="text-[11px] text-muted">Total</div></div>
            <div><div className="font-serif text-2xl text-forest">94%</div><div className="text-[11px] text-muted">Attended</div></div>
            <div><div className="font-serif text-2xl text-forest">22%</div><div className="text-[11px] text-muted">Online</div></div>
          </div>
        </Panel>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <Panel title="Today’s schedule · Rajnagar Chowk OPD" action={<Link to="/admin/calendar" className="text-sm text-sage hover:text-forest">Open calendar →</Link>}>
          <div className="space-y-1">
            {today.map(a => (
              <Link key={a.id} to="/admin/appointments" className="flex items-center gap-4 rounded-2xl p-3 transition hover:bg-ivory">
                <div className="w-14 font-serif text-lg text-forest">{a.time}</div>
                <span className={cx('h-10 w-1 rounded-full', a.status === 'Completed' ? 'bg-forest' : a.status === 'In Progress' ? 'bg-sky-400' : a.status === 'Pending' ? 'bg-gold' : 'bg-leaf')} />
                <Avatar name={a.patient} size={38} />
                <div className="min-w-0 flex-1"><div className="truncate text-sm font-medium text-forest">{a.patient}</div><div className="truncate text-xs text-muted">{a.type}</div></div>
                <span className="hidden items-center gap-1 text-xs text-muted sm:flex">{locIcon(a.location)}{a.location}</span>
                <Badge>{a.status}</Badge>
              </Link>
            ))}
          </div>
        </Panel>
        <Panel title="Recent activity">
          <div className="relative space-y-5 before:absolute before:bottom-2 before:left-[15px] before:top-2 before:w-px before:bg-charcoal/10">
            {activities.map((a, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.06 }} className="relative flex gap-4">
                <span className={cx('relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full ring-4 ring-white',
                  { done: 'bg-forest text-ivory', book: 'bg-sage/20 text-forest', wa: 'bg-[#25D366]/15 text-[#128C7E]', rx: 'bg-gold/15 text-[#8a6d35]', user: 'bg-sky-50 text-sky-700', cancel: 'bg-red-50 text-red-700' }[a.kind])}>
                  {{ done: <CheckCircle2 className="h-4 w-4" />, book: <CalendarCheck className="h-4 w-4" />, wa: <MessageCircle className="h-4 w-4" />, rx: <Pill className="h-4 w-4" />, user: <UserPlus className="h-4 w-4" />, cancel: <XCircle className="h-4 w-4" /> }[a.kind]}
                </span>
                <div className="text-sm"><span className="font-medium text-forest">{a.who}</span> <span className="text-muted">{a.what}</span><div className="mt-0.5 text-xs text-charcoal/40">{a.time}</div></div>
              </motion.div>
            ))}
          </div>
        </Panel>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Panel title="Patients by treatment area">
          <div className="flex flex-wrap items-center gap-6">
            <Donut size={140} label="1,098" sub="patients" parts={[{ v: 26, color: '#254C3A', label: 'Lifestyle & chronic' }, { v: 22, color: '#718B73', label: 'Women’s health' }, { v: 20, color: '#95A800', label: 'Pediatric' }, { v: 32, color: '#D6CCB8', label: 'Other' }]} />
            <ul className="space-y-2 text-sm">
              {[['Lifestyle & chronic', '#254C3A', 26], ['Women’s health', '#718B73', 22], ['Pediatric', '#95A800', 20], ['Other areas', '#D6CCB8', 32]].map(([l, c, v]) => <li key={l as string} className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full" style={{ background: c as string }} /><span className="text-forest">{l}</span><span className="text-muted">{v}%</span></li>)}
            </ul>
          </div>
        </Panel>
        <Panel title="Bookings by location">
          <div className="space-y-4">
            {[['Rajnagar Chowk OPD', 64], ['Paddhari OPD (Sun)', 14], ['Online consultation', 22]].map(([l, v], i) => (
              <div key={l as string}><div className="flex justify-between text-sm"><span className="text-forest">{l}</span><span className="text-muted">{v}%</span></div>
                <div className="mt-1.5 h-2 rounded-full bg-beige/60"><motion.div className="h-full rounded-full bg-gradient-to-r from-sage to-forest" initial={{ width: 0 }} animate={{ width: `${v}%` }} transition={{ duration: 1, ease, delay: 0.3 + i * 0.1 }} /></div></div>
            ))}
          </div>
        </Panel>
        <div className="relative overflow-hidden rounded-3xl bg-[#075e54] p-6 text-white">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
          <MessageCircle className="h-6 w-6" />
          <div className="mt-5 font-serif text-2xl">WhatsApp automation</div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-white/10 p-3"><div className="font-serif text-2xl">2,897</div><div className="text-[11px] text-white/60">Messages this month</div></div>
            <div className="rounded-2xl bg-white/10 p-3"><div className="font-serif text-2xl">97.4%</div><div className="text-[11px] text-white/60">Delivered</div></div>
          </div>
          <Link to="/admin/whatsapp" className="mt-5 inline-flex items-center gap-1 text-sm text-white/80 hover:text-white">Manage automations <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
      </div>
      {toast.node}
    </div>
  )
}

/** Escape closes the drawer; focus moves into it and returns to the trigger on close. */
function PreviewDrawer({ onClose, children }: { onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null
    ref.current?.querySelector<HTMLElement>('[role="dialog"]')?.focus()
    const k = (e: globalThis.KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', k)
    return () => { window.removeEventListener('keydown', k); prev?.focus() }
  }, [onClose])
  return <div ref={ref}>{children}</div>
}

/* ---------- Patients ---------- */
export function AdminPatients() {
  const [q, setQ] = useState('')
  const [status, setStatus] = useState<'All' | 'Active' | 'Follow-up due' | 'Completed'>('All')
  const [cat, setCat] = useState('All areas')
  const [city, setCity] = useState('All cities')
  const [preview, setPreview] = useState<Patient | null>(null)
  const [add, setAdd] = useState(false)
  const toast = useToast()
  const cats = ['All areas', ...new Set(patients.map(p => p.category))]
  const cities = ['All cities', ...new Set(patients.map(p => p.city))]
  const list = useMemo(() => patients.filter(p =>
    (status === 'All' || p.status === status) && (cat === 'All areas' || p.category === cat) && (city === 'All cities' || p.city === city) &&
    (p.name + p.id + p.condition + p.phone).toLowerCase().includes(q.toLowerCase())), [q, status, cat, city])
  return (
    <>
      <DashHeader title="Patient management" text={`${patients.length} demo patients · ${patients.filter(p => p.status === 'Follow-up due').length} follow-ups due`}
        actions={<><Button size="sm" variant="outline" onClick={() => toast.show('CSV export prepared (demo)')}><Download className="h-4 w-4" />Export CSV</Button><Button size="sm" onClick={() => setAdd(true)}><UserPlus className="h-4 w-4" />Add patient</Button></>} />
      <Panel>
        <div className="mb-5 flex flex-col gap-3">
          <Tabs tabs={['All', 'Active', 'Follow-up due', 'Completed'] as const} value={status} onChange={setStatus} />
          <div className="grid gap-2 sm:grid-cols-[1fr_auto_auto]">
            <SearchInput value={q} onChange={setQ} placeholder="Search name, ID, condition, phone" />
            <Select value={cat} onChange={setCat} options={cats} label="Treatment area" />
            <Select value={city} onChange={setCity} options={cities} label="City" />
          </div>
        </div>
        <Table head={['Patient', 'Condition', 'Area', 'City', 'Last visit', 'Status', '']}>
          {list.map(p => (
            <tr key={p.id} className="cursor-pointer transition hover:bg-ivory/70 focus-visible:bg-ivory" aria-label={`Preview ${p.name}`} {...rowProps(() => setPreview(p))}>
              <td className="px-5 py-3 sm:pl-6"><div className="flex items-center gap-3"><Avatar name={p.name} size={36} /><div><div className="font-medium text-forest">{p.name}</div><div className="text-xs text-muted">{p.id} · {p.age}{p.gender}</div></div></div></td>
              <td className="px-5 py-3 text-forest">{p.condition}</td>
              <td className="px-5 py-3 text-muted">{p.category}</td>
              <td className="px-5 py-3 text-muted">{p.city}</td>
              <td className="px-5 py-3 text-muted">{fmtDate(p.lastVisit)}</td>
              <td className="px-5 py-3"><Badge>{p.status}</Badge></td>
              <td className="px-5 py-3 text-right"><span aria-hidden className="inline-grid h-8 w-8 place-items-center rounded-full text-muted hover:bg-beige"><Eye className="h-4 w-4" /></span></td>
            </tr>
          ))}
        </Table>
        {!list.length && <p className="py-12 text-center text-sm text-muted">No patients match these filters.</p>}
        <div className="mt-4 text-xs text-muted">Showing {list.length} of {patients.length}</div>
      </Panel>

      {/* Profile preview drawer */}
      <AnimatePresence>
        {preview && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setPreview(null)} className="fixed inset-0 z-[70] bg-charcoal/30 backdrop-blur-sm" />
            <PreviewDrawer onClose={() => setPreview(null)}>
            <motion.aside role="dialog" aria-modal="true" aria-label={`${preview.name} preview`} tabIndex={-1} initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ duration: 0.45, ease }} className="fixed inset-y-0 right-0 z-[75] w-full max-w-md overflow-y-auto bg-ivory p-6 shadow-lift">
              <div className="flex items-center justify-between"><span className="text-xs uppercase tracking-[0.2em] text-sage">Patient preview</span><button onClick={() => setPreview(null)} aria-label="Close" className="grid h-9 w-9 place-items-center rounded-full bg-beige/70"><X className="h-4 w-4" /></button></div>
              <div className="mt-6 flex items-center gap-4"><Avatar name={preview.name} size={64} /><div><h3 className="text-2xl text-forest">{preview.name}</h3><p className="text-sm text-muted">{preview.id} · {preview.age} yrs · {preview.gender === 'F' ? 'Female' : 'Male'}</p></div></div>
              <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
                {[['Condition', preview.condition], ['Area', preview.category], ['Visits', preview.visits], ['Last visit', fmtDate(preview.lastVisit)], ['City', preview.city], ['Status', preview.status]].map(([k, v]) => <div key={k as string} className="rounded-2xl bg-white p-3 ring-1 ring-charcoal/5"><div className="text-xs text-muted">{k}</div><div className="mt-0.5 text-forest">{v}</div></div>)}
              </div>
              <ul className="mt-6 space-y-2 text-sm"><li className="flex items-center gap-3"><Phone className="h-4 w-4 text-sage" />{preview.phone}</li><li className="flex items-center gap-3"><Mail className="h-4 w-4 text-sage" />{preview.email}</li></ul>
              <div className="mt-8 grid gap-2"><Button to={`/admin/patients/${preview.id}`} arrow>Open full profile</Button><Button variant="outline" onClick={() => toast.show(`WhatsApp message drafted to ${preview.name} (demo)`)}><MessageCircle className="h-4 w-4" />Send WhatsApp</Button></div>
            </motion.aside>
            </PreviewDrawer>
          </>
        )}
      </AnimatePresence>

      <Modal open={add} onClose={() => setAdd(false)} title="Add new patient" wide>
        <form onSubmit={e => { e.preventDefault(); setAdd(false); toast.show('Patient added (demo)') }} className="grid gap-4 sm:grid-cols-2">
          {[['Full name', 'text'], ['WhatsApp number', 'tel'], ['Email', 'email'], ['Date of birth', 'date']].map(([l, t]) => <div key={l}><label className="label" htmlFor={`np-${l}`}>{l}</label><input id={`np-${l}`} required={l !== 'Email'} className="input" type={t} /></div>)}
          <div><label className="label" htmlFor="np-area">Treatment area</label><select id="np-area" className="input">{treatments.map(t => <option key={t.slug}>{t.name}</option>)}</select></div>
          <div><label className="label" htmlFor="np-opd">Preferred OPD</label><select id="np-opd" className="input">{opds.map(o => <option key={o.id}>{o.name}</option>)}<option>Online</option></select></div>
          <div className="sm:col-span-2"><label className="label" htmlFor="np-notes">Notes</label><textarea id="np-notes" rows={3} className="input resize-none" /></div>
          <div className="flex justify-end gap-2 sm:col-span-2"><Button type="button" variant="ghost" onClick={() => setAdd(false)}>Cancel</Button><Button>Save patient</Button></div>
        </form>
      </Modal>
      {toast.node}
    </>
  )
}

export function AdminPatientDetail() {
  const { id } = useParams()
  const p = patients.find(x => x.id === id)
  const [tab, setTab] = useState<'Overview' | 'Appointments' | 'Prescriptions' | 'Notes'>('Overview')
  const toast = useToast()
  if (!p) return <Navigate to="/admin/patients" replace />
  const appts = seedAppointments.filter(a => a.patientId === p.id)
  const rx = prescriptions.filter(r => r.patientId === p.id)
  return (
    <>
      <Link to="/admin/patients" className="mb-6 inline-flex items-center gap-2 text-sm text-muted hover:text-forest"><ArrowLeft className="h-4 w-4" />All patients</Link>
      <div className="card overflow-hidden">
        <div className="h-24 bg-gradient-to-r from-forest via-forest to-sage sm:h-28" />
        <div className="flex flex-col gap-5 px-6 pb-6 sm:flex-row sm:items-end">
          <div className="-mt-12"><Avatar name={p.name} size={96} /></div>
          <div className="flex-1"><div className="flex flex-wrap items-center gap-3"><h1 className="text-3xl text-forest">{p.name}</h1><Badge>{p.status}</Badge></div><p className="text-sm text-muted">{p.id} · {p.age} yrs · {p.gender === 'F' ? 'Female' : 'Male'} · {p.city}</p></div>
          <div className="flex flex-wrap gap-2"><Button size="sm" variant="outline" onClick={() => toast.show('WhatsApp message drafted (demo)')}><MessageCircle className="h-4 w-4" />WhatsApp</Button><Button size="sm" to="/admin/appointments"><CalendarCheck className="h-4 w-4" />Book follow-up</Button></div>
        </div>
      </div>
      <Tabs className="mt-6" tabs={['Overview', 'Appointments', 'Prescriptions', 'Notes'] as const} value={tab} onChange={setTab} />
      <AnimatePresence mode="wait">
        <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="mt-6">
          {tab === 'Overview' && (
            <div className="grid gap-6 lg:grid-cols-3">
              <Panel title="Contact">
                <ul className="space-y-3 text-sm"><li className="flex items-center gap-3"><Phone className="h-4 w-4 text-sage" />{p.phone}</li><li className="flex items-center gap-3"><Mail className="h-4 w-4 text-sage" />{p.email}</li><li className="flex items-center gap-3"><MessageCircle className="h-4 w-4 text-[#25D366]" />WhatsApp reminders on</li></ul>
              </Panel>
              <Panel title="Clinical summary" className="lg:col-span-2">
                <div className="grid gap-4 sm:grid-cols-3">
                  {[['Primary condition', p.condition], ['Total visits', p.visits], ['Last visit', fmtDate(p.lastVisit)]].map(([k, v]) => <div key={k as string} className="rounded-2xl bg-ivory p-4"><div className="text-xs text-muted">{k}</div><div className="mt-1 font-serif text-xl text-forest">{v}</div></div>)}
                </div>
                <p className="mt-5 text-sm text-muted">Treating doctor: <span className="text-forest">{doctor.name}</span> · Area: {p.category}</p>
              </Panel>
            </div>
          )}
          {tab === 'Appointments' && (
            <Panel><Table head={['ID', 'Date', 'Time', 'Location', 'Type', 'Status']}>
              {appts.map(a => <tr key={a.id}><td className="px-5 py-3 text-muted sm:pl-6">{a.id}</td><td className="px-5 py-3 text-forest">{fmtDate(a.date)}</td><td className="px-5 py-3">{a.time}</td><td className="px-5 py-3 text-muted">{a.location}</td><td className="px-5 py-3">{a.type}</td><td className="px-5 py-3"><Badge>{a.status}</Badge></td></tr>)}
            </Table>{!appts.length && <p className="py-8 text-center text-sm text-muted">No appointments on record.</p>}</Panel>
          )}
          {tab === 'Prescriptions' && (
            <div className="grid gap-4 md:grid-cols-2">{rx.map(r => (
              <div key={r.id} className="card p-5"><div className="flex justify-between"><span className="text-sm text-muted">{r.id} · {fmtDate(r.date)}</span><Badge>{r.status}</Badge></div>
                {r.medicines.map(m => <div key={m.remedy} className="mt-3"><span className="font-serif text-xl text-forest">{m.remedy}</span> <span className="text-sage">{m.potency}</span><div className="text-sm text-muted">{m.dosage} · {m.duration}</div></div>)}
                <p className="mt-3 rounded-xl bg-ivory p-3 text-xs text-forest">{r.notes}</p></div>
            ))}{!rx.length && <p className="card p-8 text-center text-sm text-muted md:col-span-2">No prescriptions yet.</p>}</div>
          )}
          {tab === 'Notes' && (
            <Panel title="Case notes" action={<Button size="sm" variant="outline" onClick={() => toast.show('Note editor opened (demo)')}><Plus className="h-4 w-4" />Add note</Button>}>
              <div className="space-y-3">{[['Dec 04', 'Steady improvement reported. Continue current remedy.'], ['Nov 06', 'Reports reviewed. Potency adjusted.'], ['Sep 11', 'Initial case-taking completed. Constitutional remedy prescribed.']].map(([d, t]) => <div key={d} className="rounded-2xl bg-ivory p-4"><div className="text-xs text-sage">{d}, 2026 · {doctor.name}</div><p className="mt-1 text-sm text-forest">{t}</p></div>)}</div>
            </Panel>
          )}
        </motion.div>
      </AnimatePresence>
      {toast.node}
    </>
  )
}

/* ---------- Appointments ---------- */
export function AdminAppointments() {
  const [list, setList] = useState<Appointment[]>(seedAppointments)
  const [tab, setTab] = useState<'All' | Status>('All')
  const [view, setView] = useState<'List' | 'Today'>('List')
  const [q, setQ] = useState('')
  const [detail, setDetail] = useState<Appointment | null>(null)
  const [resched, setResched] = useState<Appointment | null>(null)
  const [creating, setCreating] = useState(false)
  const [busy, setBusy] = useState(false)
  const toast = useToast()
  const shown = list.filter(a => (view === 'List' || a.date === '2026-12-04') && (tab === 'All' || a.status === tab) && (a.patient + a.id + a.location).toLowerCase().includes(q.toLowerCase()))
  const update = (id: string, patch: Partial<Appointment>, msg: string) => { setList(l => l.map(a => a.id === id ? { ...a, ...patch } : a)); setDetail(d => d && d.id === id ? { ...d, ...patch } : d); toast.show(msg) }

  const Actions = ({ a }: { a: Appointment }) => (
    <div className="flex flex-wrap gap-1" onClick={e => e.stopPropagation()} onKeyDown={e => e.stopPropagation()}>
      {a.status === 'Pending' && <>
        <button onClick={() => update(a.id, { status: 'Confirmed' }, `${a.id} approved · confirmation queued on WhatsApp`)} className="inline-flex items-center gap-1 rounded-full bg-leaf/15 px-3 py-1 text-xs text-brand hover:bg-leaf hover:text-white"><Check className="h-3 w-3" />Approve</button>
        <button onClick={() => update(a.id, { status: 'Cancelled' }, `${a.id} rejected`)} className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs text-red-700 hover:bg-red-50"><X className="h-3 w-3" />Reject</button>
      </>}
      {(a.status === 'Confirmed' || a.status === 'In Progress') && <button onClick={() => update(a.id, { status: 'Completed' }, `${a.id} marked completed`)} className="rounded-full bg-forest/10 px-3 py-1 text-xs text-forest hover:bg-forest hover:text-ivory">Complete</button>}
      {a.status !== 'Cancelled' && a.status !== 'Completed' && <button onClick={() => setResched(a)} className="rounded-full px-3 py-1 text-xs text-forest hover:bg-beige">Reschedule</button>}
    </div>
  )

  return (
    <>
      <DashHeader title="Appointment management" text="Approve, reschedule and track every booking."
        actions={<><Button size="sm" variant="outline" to="/admin/calendar"><CalendarRange className="h-4 w-4" />Calendar</Button><Button size="sm" onClick={() => setCreating(true)}><Plus className="h-4 w-4" />New appointment</Button></>} />
      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {(['Pending', 'Confirmed', 'Completed', 'Cancelled'] as const).map((s, i) => (
          <motion.button key={s} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} onClick={() => setTab(tab === s ? 'All' : s)} aria-pressed={tab === s}
            className={cx('card p-5 text-left transition hover:shadow-lift', tab === s && 'ring-2 ring-forest')}>
            <div className="flex items-center justify-between text-xs text-muted">{s}{s === 'Pending' && list.some(a => a.status === 'Pending') && <span className="h-2 w-2 animate-pulse rounded-full bg-gold" />}</div>
            <div className="mt-2 font-serif text-3xl text-forest">{list.filter(a => a.status === s).length}</div>
          </motion.button>
        ))}
      </div>
      <Panel>
        <div className="mb-5 flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex flex-wrap gap-2"><Tabs tabs={['List', 'Today'] as const} value={view} onChange={setView} /><Tabs tabs={['All', 'Pending', 'Confirmed', 'In Progress', 'Completed', 'Cancelled'] as const} value={tab} onChange={setTab} /></div>
          <SearchInput value={q} onChange={setQ} placeholder="Search patient, ID, location" />
        </div>
        <Table head={['Patient', 'Date & time', 'Type', 'Location', 'Status', 'Actions']} min={820}>
          {shown.map(a => (
            <tr key={a.id} className="cursor-pointer transition hover:bg-ivory/70 focus-visible:bg-ivory" aria-label={`Details for ${a.patient}, ${a.id}`} {...rowProps(() => setDetail(a))}>
              <td className="px-5 py-3 sm:pl-6"><div className="flex items-center gap-3"><Avatar name={a.patient} size={34} /><div><div className="font-medium text-forest">{a.patient}</div><div className="text-xs text-muted">{a.id}</div></div></div></td>
              <td className="px-5 py-3"><div className="text-forest">{fmtDate(a.date)}</div><div className="text-xs text-muted">{a.time}</div></td>
              <td className="px-5 py-3 text-muted">{a.type}</td>
              <td className="px-5 py-3 text-muted"><span className="flex items-center gap-1.5">{locIcon(a.location)}{a.location}</span></td>
              <td className="px-5 py-3"><Badge>{a.status}</Badge></td>
              <td className="px-5 py-3"><Actions a={a} /></td>
            </tr>
          ))}
        </Table>
        {!shown.length && <p className="py-12 text-center text-sm text-muted">No appointments found.</p>}
      </Panel>

      <Modal open={!!detail} onClose={() => setDetail(null)} title="Appointment details">
        {detail && (
          <>
            <div className="flex items-center gap-4 rounded-2xl bg-white p-4 ring-1 ring-charcoal/5"><Avatar name={detail.patient} size={48} /><div className="flex-1"><div className="font-serif text-xl text-forest">{detail.patient}</div><div className="text-xs text-muted">{detail.patientId}</div></div><Badge>{detail.status}</Badge></div>
            <dl className="mt-4 space-y-3 text-sm">
              {[['Reference', detail.id], ['Doctor', detail.doctor], ['When', `${fmtDate(detail.date)} · ${detail.time}`], ['Type', detail.type], ['Location', detail.location]].map(([k, v]) => <div key={k} className="flex justify-between border-b border-charcoal/5 pb-3"><dt className="text-muted">{k}</dt><dd className="text-forest">{v}</dd></div>)}
            </dl>
            <div className="mt-6 flex flex-wrap justify-between gap-2">
              <Button variant="outline" size="sm" to={`/admin/patients/${detail.patientId}`}><FileText className="h-4 w-4" />Patient file</Button>
              <Actions a={detail} />
            </div>
          </>
        )}
      </Modal>

      <Modal open={!!resched} onClose={() => setResched(null)} title="Reschedule appointment">
        {resched && (
          <form onSubmit={e => {
            e.preventDefault(); const f = new FormData(e.currentTarget); setBusy(true)
            setTimeout(() => { setBusy(false); update(resched.id, { date: String(f.get('date')), time: String(f.get('time')), location: f.get('loc') as Appointment['location'] }, `${resched.id} rescheduled · patient notified on WhatsApp (demo)`); setResched(null) }, 700)
          }} className="grid gap-4 sm:grid-cols-2">
            <p className="text-sm text-muted sm:col-span-2">{resched.patient} · currently {fmtDate(resched.date)} at {resched.time}</p>
            <div><label className="label" htmlFor="rs-date">New date</label><input id="rs-date" name="date" type="date" required defaultValue={resched.date} min="2026-12-04" className="input" /></div>
            <div><label className="label" htmlFor="rs-time">New time</label><select id="rs-time" name="time" defaultValue={resched.time} className="input">{timeSlots.map(t => <option key={t}>{t}</option>)}</select></div>
            <div className="sm:col-span-2"><label className="label" htmlFor="rs-loc">Location</label><select id="rs-loc" name="loc" defaultValue={resched.location} className="input"><option>Rajkot OPD</option><option>Paddhari OPD</option><option>Online</option></select></div>
            <p className="text-xs text-muted sm:col-span-2">Rajkot OPD: Mon–Sat · Paddhari OPD: Sunday.</p>
            <label className="flex items-center gap-3 text-sm text-muted sm:col-span-2"><input type="checkbox" defaultChecked className="accent-[#254C3A]" />Send “Appointment Rescheduled” WhatsApp message</label>
            <div className="flex justify-end gap-2 sm:col-span-2"><Button type="button" variant="ghost" onClick={() => setResched(null)}>Cancel</Button><Button disabled={busy}>{busy && <Loader2 className="h-4 w-4 animate-spin" />}Save new time</Button></div>
          </form>
        )}
      </Modal>

      <Modal open={creating} onClose={() => setCreating(false)} title="New appointment" wide>
        <form onSubmit={e => {
          e.preventDefault(); const f = new FormData(e.currentTarget); const p = patients.find(x => x.id === f.get('patient'))!
          const a: Appointment = { id: `APT-${2053 + list.length - seedAppointments.length}`, patient: p.name, patientId: p.id, doctor: doctor.name, date: String(f.get('date')), time: String(f.get('time')), type: String(f.get('type')), status: 'Confirmed', location: f.get('loc') as Appointment['location'] }
          setList(l => [a, ...l]); setCreating(false); toast.show(`${a.id} created · confirmation queued on WhatsApp (demo)`)
        }} className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2"><label className="label" htmlFor="na-p">Patient</label><select id="na-p" name="patient" className="input">{patients.map(p => <option key={p.id} value={p.id}>{p.name} — {p.id}</option>)}</select></div>
          <div><label className="label" htmlFor="na-t">Type</label><select id="na-t" name="type" className="input"><option>Follow-up</option><option>New consultation</option></select></div>
          <div><label className="label" htmlFor="na-l">Location</label><select id="na-l" name="loc" className="input"><option>Rajkot OPD</option><option>Paddhari OPD</option><option>Online</option></select></div>
          <div><label className="label" htmlFor="na-d">Date</label><input id="na-d" name="date" type="date" required defaultValue="2026-12-08" className="input" /></div>
          <div><label className="label" htmlFor="na-ti">Time</label><select id="na-ti" name="time" className="input">{timeSlots.map(t => <option key={t}>{t}</option>)}</select></div>
          <div className="flex justify-end gap-2 sm:col-span-2"><Button type="button" variant="ghost" onClick={() => setCreating(false)}>Cancel</Button><Button>Create appointment</Button></div>
        </form>
      </Modal>
      {toast.node}
    </>
  )
}

/* ---------- Calendar (day / week / month) ---------- */
export function AdminCalendar() {
  const [view, setView] = useState<'Day' | 'Week' | 'Month'>('Week')
  const [day, setDay] = useState(4)
  const [sel, setSel] = useState<Appointment | null>(null)
  const iso = (d: number) => `2026-12-${String(d).padStart(2, '0')}`
  const tone: Record<Appointment['location'], string> = { 'Rajkot OPD': 'bg-forest text-ivory', 'Paddhari OPD': 'bg-leaf text-white', Online: 'bg-sage-light text-forest' }
  const hours = ['10', '11', '12', '13', '16', '17', '18', '19', '20']
  const weekStart = day - (new Date(2026, 11, day).getDay() + 6) % 7 // Monday of the selected day's week
  const week = Array.from({ length: 7 }, (_, i) => weekStart + i).filter(d => d >= 1 && d <= 31)
  const at = (d: number, h: string) => seedAppointments.filter(e => e.date === iso(d) && e.time.slice(0, 2) === h)
  const dayName = (d: number) => new Date(2026, 11, d).toLocaleDateString('en', { weekday: 'short' })
  const step = view === 'Day' ? 1 : view === 'Week' ? 7 : 0

  const Event = ({ e, compact }: { e: Appointment; compact?: boolean }) => (
    <motion.button whileHover={{ scale: 1.02 }} onClick={() => setSel(e)} className={cx('w-full rounded-lg p-1.5 text-left text-[11px] leading-tight shadow-soft', tone[e.location], e.status === 'Cancelled' && 'opacity-40 line-through')}>
      <div className="truncate font-medium">{e.patient}</div>{!compact && <div className="truncate opacity-80">{e.time} · {e.type}</div>}
    </motion.button>
  )

  return (
    <>
      <DashHeader title="Calendar" text={view === 'Day' ? new Date(2026, 11, day).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : 'December 2026'} actions={<Tabs tabs={['Day', 'Week', 'Month'] as const} value={view} onChange={setView} />} />
      <div className="mb-4 flex flex-wrap items-center gap-2">
        {step > 0 && <button onClick={() => setDay(d => Math.max(1, d - step))} className="grid h-9 w-9 place-items-center rounded-full bg-white ring-1 ring-charcoal/10" aria-label="Previous"><ChevronLeft className="h-4 w-4" /></button>}
        <button onClick={() => setDay(4)} className="rounded-full bg-white px-4 py-2 text-sm ring-1 ring-charcoal/10">Today</button>
        {step > 0 && <button onClick={() => setDay(d => Math.min(31, d + step))} className="grid h-9 w-9 place-items-center rounded-full bg-white ring-1 ring-charcoal/10" aria-label="Next"><ChevronRight className="h-4 w-4" /></button>}
        <div className="ml-auto flex flex-wrap gap-3 text-xs text-muted">{Object.entries(tone).map(([k, c]) => <span key={k} className="flex items-center gap-1.5"><span className={cx('h-2.5 w-2.5 rounded-full', c.split(' ')[0])} />{k}</span>)}</div>
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={view + day} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="card overflow-x-auto">
          {view === 'Day' && (
            <div className="divide-y divide-charcoal/5">
              <div className="flex items-center gap-3 p-4 text-sm text-muted"><MapPin className="h-4 w-4 text-sage" />{new Date(2026, 11, day).getDay() === 0 ? `${opds[1].name} OPD · ${opds[1].hours.join(' · ')}` : `${opds[0].name} OPD · ${opds[0].hours.join(' · ')}`}</div>
              {hours.map(h => (
                <div key={h} className="grid grid-cols-[72px_1fr] gap-3 p-3">
                  <div className="pt-1 text-xs text-muted">{h}:00</div>
                  <div className="grid gap-2 sm:grid-cols-2">{at(day, h).map(e => <Event key={e.id} e={e} />)}{!at(day, h).length && <div className="rounded-lg border border-dashed border-charcoal/10 p-2 text-xs text-charcoal/30">Available</div>}</div>
                </div>
              ))}
            </div>
          )}
          {view === 'Week' && (
            <div className="min-w-[860px]">
              <div className="grid border-b border-charcoal/5" style={{ gridTemplateColumns: `64px repeat(${week.length}, 1fr)` }}>
                <div />
                {week.map(d => (
                  <button key={d} onClick={() => { setDay(d); setView('Day') }} className={cx('border-l border-charcoal/5 p-3 text-center transition hover:bg-ivory', d === 4 && 'bg-sage/10')}>
                    <div className="text-[11px] uppercase text-muted">{dayName(d)}</div>
                    <div className={cx('mx-auto mt-1 grid h-9 w-9 place-items-center rounded-full font-serif text-lg', d === 4 ? 'bg-forest text-ivory' : 'text-forest')}>{d}</div>
                  </button>
                ))}
              </div>
              {hours.map(h => (
                <div key={h} className="grid" style={{ gridTemplateColumns: `64px repeat(${week.length}, 1fr)` }}>
                  <div className="h-20 border-b border-charcoal/5 pr-2 pt-1 text-right text-[11px] text-muted">{h}:00</div>
                  {week.map(d => <div key={d + h} className={cx('h-20 space-y-1 overflow-hidden border-b border-l border-charcoal/5 p-1', d === 4 && 'bg-sage/[0.04]')}>{at(d, h).map(e => <Event key={e.id} e={e} />)}</div>)}
                </div>
              ))}
            </div>
          )}
          {view === 'Month' && (
            <div className="min-w-[700px]">
              <div className="grid grid-cols-7 border-b border-charcoal/5 text-center text-[11px] uppercase text-muted">{['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => <div key={d} className="py-3">{d}</div>)}</div>
              <div className="grid grid-cols-7">
                {Array.from({ length: 35 }, (_, i) => i).map(n => {
                  const d = n - new Date(2026, 11, 1).getDay() + 1, valid = d >= 1 && d <= 31
                  const evs = valid ? seedAppointments.filter(e => e.date === iso(d)) : []
                  return (
                    <div key={n} className={cx('min-h-28 border-b border-l border-charcoal/5 p-2', !valid && 'bg-ivory/60')}>
                      {valid && <button onClick={() => { setDay(d); setView('Day') }} className={cx('grid h-7 w-7 place-items-center rounded-full text-sm hover:bg-beige', d === 4 ? 'bg-forest text-ivory hover:bg-forest' : 'text-forest')}>{d}</button>}
                      <div className="mt-1 space-y-1">{evs.slice(0, 3).map(e => <Event key={e.id} e={e} compact />)}{evs.length > 3 && <div className="text-[10px] text-muted">+{evs.length - 3} more</div>}</div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
      <Modal open={!!sel} onClose={() => setSel(null)} title={sel?.patient ?? ''}>
        {sel && (
          <>
            <dl className="space-y-3 text-sm">
              {[['Appointment', sel.id], ['Doctor', sel.doctor], ['When', `${fmtDate(sel.date)} · ${sel.time}`], ['Type', sel.type], ['Location', sel.location]].map(([k, v]) => <div key={k} className="flex justify-between border-b border-charcoal/5 pb-3"><dt className="text-muted">{k}</dt><dd className="text-forest">{v}</dd></div>)}
              <div className="flex justify-between"><dt className="text-muted">Status</dt><dd><Badge>{sel.status}</Badge></dd></div>
            </dl>
            <div className="mt-6 flex justify-end gap-2"><Button variant="outline" size="sm" to={`/admin/patients/${sel.patientId}`}><FileText className="h-4 w-4" />Patient file</Button><Button size="sm" to="/admin/appointments">Manage</Button></div>
          </>
        )}
      </Modal>
    </>
  )
}

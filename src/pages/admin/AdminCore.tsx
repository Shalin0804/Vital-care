import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState, type ReactNode } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import {
  ArrowDownRight, ArrowLeft, ArrowUpRight, BarChart3, CalendarCheck, CalendarDays, CalendarRange, CheckCircle2, ChevronLeft, ChevronRight, Download,
  Filter, FileText, IndianRupee, LayoutDashboard, Leaf, Mail, MessageCircle, MoreHorizontal, Newspaper, Phone, Pill, Plus, Search, Settings, Stethoscope,
  UserPlus, Users, Video, XCircle,
} from 'lucide-react'
import DashboardShell, { DashHeader, type NavGroup } from '../../layouts/DashboardShell'
import { AreaChart, BarChart, Donut, Sparkline } from '../../components/charts'
import { Avatar, Badge, Button, Counter, Modal, Tabs, cx, ease, fmtDate, useToast } from '../../components/ui'
import { activities, appointments, doctors, patientGrowth, patients, prescriptions, revenueByMonth, timeSlots, type Status } from '../../data/mock'

const groups: NavGroup[] = [
  { items: [{ to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true }] },
  { title: 'Clinic', items: [
    { to: '/admin/patients', label: 'Patients', icon: Users },
    { to: '/admin/appointments', label: 'Appointments', icon: CalendarCheck, badge: '6' },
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
      user={{ name: 'Kavya Rao', role: 'Clinic Manager', photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80' }}
      notifications={[{ title: '3 new bookings', text: 'Booked via website in the last hour.', time: '5m' }, { title: 'WhatsApp delivery failed', text: 'Neha Gupta — number unreachable.', time: '1h' }, { title: 'Low stock: Sulphur 200C', text: 'Only 12 vials remaining.', time: '3h' }]}
      sidebarFooter={
        <div className="rounded-2xl bg-ivory/5 p-4 ring-1 ring-ivory/10">
          <div className="flex items-center justify-between text-xs text-ivory/60"><span>Storage</span><span>68%</span></div>
          <div className="mt-2 h-1.5 rounded-full bg-ivory/10"><div className="h-full w-[68%] rounded-full bg-sage-light" /></div>
          <div className="mt-3 text-[11px] text-ivory/40">Premium plan · renews Jan 2027</div>
        </div>
      } />
  )
}

/* ---------- shared bits ---------- */
export function Panel({ title, action, children, className }: { title?: ReactNode; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={cx('card p-5 sm:p-6', className)}>
      {(title || action) && <div className="mb-5 flex items-center justify-between gap-4"><h2 className="font-serif text-xl text-forest">{title}</h2>{action}</div>}
      {children}
    </div>
  )
}

export function Table({ head, children }: { head: string[]; children: ReactNode }) {
  return (
    <div className="-mx-5 overflow-x-auto sm:-mx-6">
      <table className="w-full min-w-[720px] text-left text-sm">
        <thead><tr className="border-y border-charcoal/5 bg-ivory/60 text-[11px] uppercase tracking-wider text-muted">{head.map(h => <th key={h} className="px-5 py-3 font-medium first:pl-5 sm:first:pl-6">{h}</th>)}</tr></thead>
        <tbody className="divide-y divide-charcoal/5">{children}</tbody>
      </table>
    </div>
  )
}

export function SearchInput({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder: string }) {
  return (
    <label className="relative block w-full sm:w-64">
      <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
      <input value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} className="w-full rounded-full border border-charcoal/10 bg-white py-2 pl-10 pr-4 text-sm outline-none focus:border-sage" />
    </label>
  )
}

function Kpi({ icon: I, label, value, delta, up = true, spark, prefix, suffix, i = 0, dark }: { icon: typeof Users; label: string; value: number; delta: string; up?: boolean; spark: number[]; prefix?: string; suffix?: string; i?: number; dark?: boolean }) {
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06, ease, duration: 0.6 }}
      className={cx('rounded-3xl p-5', dark ? 'bg-forest text-ivory' : 'card')}>
      <div className="flex items-center justify-between">
        <span className={cx('grid h-10 w-10 place-items-center rounded-xl', dark ? 'bg-ivory/10' : 'bg-sage/15 text-forest')}><I className="h-5 w-5" /></span>
        <span className={cx('flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[11px]', up ? (dark ? 'bg-sage-light/20 text-sage-light' : 'bg-sage/15 text-forest') : 'bg-red-50 text-red-700')}>
          {up ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}{delta}
        </span>
      </div>
      <div className="mt-5 flex items-end justify-between gap-2">
        <div>
          <div className="font-serif text-3xl sm:text-4xl"><Counter to={value} prefix={prefix} suffix={suffix} decimals={suffix === 'L' ? 1 : 0} /></div>
          <div className={cx('mt-1 text-xs', dark ? 'text-ivory/60' : 'text-muted')}>{label}</div>
        </div>
        <Sparkline data={spark} color={dark ? '#A5B8A6' : '#718B73'} />
      </div>
    </motion.div>
  )
}

/* ---------- Dashboard ---------- */
export function AdminDashboard() {
  const today = appointments.filter(a => a.date === '2026-12-04')
  const [range, setRange] = useState<'Revenue' | 'Patients'>('Revenue')
  const apptStats = [
    { label: 'Mon', a: 12, b: 18 }, { label: 'Tue', a: 9, b: 22 }, { label: 'Wed', a: 14, b: 19 }, { label: 'Thu', a: 11, b: 24 },
    { label: 'Fri', a: 16, b: 21 }, { label: 'Sat', a: 19, b: 26 }, { label: 'Sun', a: 0, b: 4 },
  ]
  return (
    <div className="space-y-6">
      <DashHeader title={<>Good morning, <em className="text-sage">Kavya</em>.</>} text="Here’s what’s happening at Vital Care today, Friday 4 December."
        actions={<><Button size="sm" variant="outline"><Download className="h-4 w-4" />Export</Button><Button size="sm" to="/admin/appointments"><Plus className="h-4 w-4" />New appointment</Button></>} />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <Kpi i={0} dark icon={Users} label="Total patients" value={3084} delta="12.4%" spark={patientGrowth.map(p => p.v)} />
        <Kpi i={1} icon={CalendarDays} label="Today’s appointments" value={today.length} delta="2 more" spark={[3, 5, 4, 6, 5, 7, 6]} />
        <Kpi i={2} icon={CalendarRange} label="Upcoming (7 days)" value={48} delta="8.1%" spark={[30, 34, 32, 40, 38, 44, 48]} />
        <Kpi i={3} icon={CheckCircle2} label="Completed this month" value={412} delta="5.6%" spark={[300, 320, 350, 340, 380, 395, 412]} />
        <Kpi i={4} icon={IndianRupee} label="Monthly revenue" value={6.7} prefix="₹" suffix="L" delta="8.0%" spark={revenueByMonth.map(r => r.v)} />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <Panel title={range === 'Revenue' ? 'Revenue overview' : 'Patient growth'} action={<Tabs tabs={['Revenue', 'Patients'] as const} value={range} onChange={setRange} />}>
          <div className="mb-4 flex items-baseline gap-3"><span className="font-serif text-4xl text-forest">{range === 'Revenue' ? '₹58.9L' : '3,084'}</span><span className="text-sm text-sage">+{range === 'Revenue' ? '21%' : '69%'} vs last year</span></div>
          <AnimatePresence mode="wait">
            <motion.div key={range} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {range === 'Revenue' ? <AreaChart data={revenueByMonth} format={v => `₹${v}L`} /> : <AreaChart data={patientGrowth} format={v => v.toLocaleString('en-IN')} />}
            </motion.div>
          </AnimatePresence>
        </Panel>
        <Panel title="Appointment statistics" action={<span className="text-xs text-muted">This week</span>}>
          <div className="mb-4 flex gap-4 text-xs text-muted"><span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-forest" />New</span><span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-sage-light" />Follow-up</span></div>
          <BarChart data={apptStats} height={220} />
          <div className="mt-5 grid grid-cols-3 gap-2 border-t border-charcoal/5 pt-4 text-center">
            <div><div className="font-serif text-2xl text-forest">215</div><div className="text-[11px] text-muted">Total</div></div>
            <div><div className="font-serif text-2xl text-forest">92%</div><div className="text-[11px] text-muted">Attendance</div></div>
            <div><div className="font-serif text-2xl text-forest">4.2%</div><div className="text-[11px] text-muted">No-show</div></div>
          </div>
        </Panel>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <Panel title="Today’s schedule" action={<Link to="/admin/calendar" className="text-sm text-sage hover:text-forest">Open calendar →</Link>}>
          <div className="space-y-2">
            {today.map(a => (
              <div key={a.id} className="flex items-center gap-4 rounded-2xl p-3 transition hover:bg-ivory">
                <div className="w-14 text-center"><div className="font-serif text-lg text-forest">{a.time}</div></div>
                <span className={cx('h-10 w-1 rounded-full', a.status === 'Completed' ? 'bg-forest' : a.status === 'In Progress' ? 'bg-sky-400' : a.status === 'Pending' ? 'bg-gold' : 'bg-sage')} />
                <Avatar name={a.patient} src={patients.find(p => p.id === a.patientId)?.photo} size={38} />
                <div className="min-w-0 flex-1"><div className="truncate text-sm font-medium text-forest">{a.patient}</div><div className="truncate text-xs text-muted">{a.type} · {a.doctor}</div></div>
                <span className="hidden text-xs text-muted sm:flex sm:items-center sm:gap-1">{a.mode === 'Video' && <Video className="h-3.5 w-3.5" />}{a.mode}</span>
                <Badge>{a.status}</Badge>
              </div>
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
        <Panel title="Patients by treatment">
          <div className="flex items-center gap-6">
            <Donut size={140} label="3,084" sub="patients" parts={[{ v: 32, color: '#254C3A', label: 'Skin' }, { v: 24, color: '#718B73', label: "Women's" }, { v: 18, color: '#A5B8A6', label: 'Respiratory' }, { v: 26, color: '#D6CCB8', label: 'Other' }]} />
            <ul className="space-y-2 text-sm">
              {[['Skin & Hair', '#254C3A', 32], ["Women's", '#718B73', 24], ['Respiratory', '#A5B8A6', 18], ['Other', '#D6CCB8', 26]].map(([l, c, v]) => <li key={l as string} className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full" style={{ background: c as string }} /><span className="text-forest">{l}</span><span className="text-muted">{v}%</span></li>)}
            </ul>
          </div>
        </Panel>
        <Panel title="Doctor utilisation">
          <div className="space-y-4">
            {doctors.map((d, i) => (
              <div key={d.slug} className="flex items-center gap-3">
                <img src={d.photo} alt="" className="h-9 w-9 rounded-full object-cover" />
                <div className="flex-1"><div className="flex justify-between text-sm"><span className="text-forest">{d.name}</span><span className="text-muted">{[92, 81, 76, 68][i]}%</span></div>
                  <div className="mt-1.5 h-1.5 rounded-full bg-beige/70"><motion.div className="h-full rounded-full bg-forest" initial={{ width: 0 }} animate={{ width: `${[92, 81, 76, 68][i]}%` }} transition={{ duration: 1, ease, delay: 0.3 + i * 0.1 }} /></div></div>
              </div>
            ))}
          </div>
        </Panel>
        <div className="relative overflow-hidden rounded-3xl bg-[#075e54] p-6 text-white">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
          <MessageCircle className="h-6 w-6" />
          <div className="mt-5 font-serif text-2xl">WhatsApp automation</div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-white/10 p-3"><div className="font-serif text-2xl">1,284</div><div className="text-[11px] text-white/60">Sent this month</div></div>
            <div className="rounded-2xl bg-white/10 p-3"><div className="font-serif text-2xl">97.8%</div><div className="text-[11px] text-white/60">Delivered</div></div>
          </div>
          <Link to="/admin/whatsapp" className="mt-5 inline-flex items-center gap-1 text-sm text-white/80 hover:text-white">Manage automations <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </div>
  )
}

/* ---------- Patients ---------- */
export function AdminPatients() {
  const [q, setQ] = useState('')
  const [status, setStatus] = useState<'All' | 'Active' | 'Follow-up due' | 'Completed'>('All')
  const [doc, setDoc] = useState('All doctors')
  const [add, setAdd] = useState(false)
  const toast = useToast()
  const list = useMemo(() => patients.filter(p =>
    (status === 'All' || p.status === status) && (doc === 'All doctors' || p.doctor === doc) &&
    (p.name + p.id + p.condition + p.phone).toLowerCase().includes(q.toLowerCase())), [q, status, doc])
  return (
    <>
      <DashHeader title="Patient management" text={`${patients.length} patients · ${patients.filter(p => p.status === 'Follow-up due').length} follow-ups due`}
        actions={<><Button size="sm" variant="outline"><Download className="h-4 w-4" />Export CSV</Button><Button size="sm" onClick={() => setAdd(true)}><UserPlus className="h-4 w-4" />Add patient</Button></>} />
      <Panel>
        <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <Tabs tabs={['All', 'Active', 'Follow-up due', 'Completed'] as const} value={status} onChange={setStatus} />
          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="relative"><Filter className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <select value={doc} onChange={e => setDoc(e.target.value)} className="w-full appearance-none rounded-full border border-charcoal/10 bg-white py-2 pl-10 pr-8 text-sm outline-none focus:border-sage"><option>All doctors</option>{doctors.map(d => <option key={d.slug}>{d.name}</option>)}</select></div>
            <SearchInput value={q} onChange={setQ} placeholder="Search name, ID, condition" />
          </div>
        </div>
        <Table head={['Patient', 'Condition', 'Doctor', 'Last visit', 'Visits', 'Status', '']}>
          {list.map(p => (
            <tr key={p.id} className="group transition hover:bg-ivory/70">
              <td className="px-5 py-3 sm:pl-6"><Link to={`/admin/patients/${p.id}`} className="flex items-center gap-3"><Avatar name={p.name} src={p.photo} size={36} /><div><div className="font-medium text-forest group-hover:underline">{p.name}</div><div className="text-xs text-muted">{p.id} · {p.age}{p.gender}</div></div></Link></td>
              <td className="px-5 py-3 text-forest">{p.condition}</td>
              <td className="px-5 py-3 text-muted">{p.doctor}</td>
              <td className="px-5 py-3 text-muted">{fmtDate(p.lastVisit)}</td>
              <td className="px-5 py-3 text-muted">{p.visits}</td>
              <td className="px-5 py-3"><Badge>{p.status}</Badge></td>
              <td className="px-5 py-3 text-right"><Link to={`/admin/patients/${p.id}`} className="inline-grid h-8 w-8 place-items-center rounded-full text-muted hover:bg-beige" aria-label="Open"><MoreHorizontal className="h-4 w-4" /></Link></td>
            </tr>
          ))}
        </Table>
        {!list.length && <p className="py-12 text-center text-sm text-muted">No patients match these filters.</p>}
        <div className="mt-4 flex items-center justify-between text-xs text-muted"><span>Showing {list.length} of 3,084</span><div className="flex gap-1">{[1, 2, 3, '…', 309].map((n, i) => <button key={i} className={cx('h-8 min-w-8 rounded-lg px-2', n === 1 ? 'bg-forest text-ivory' : 'hover:bg-beige')}>{n}</button>)}</div></div>
      </Panel>
      <Modal open={add} onClose={() => setAdd(false)} title="Add new patient" wide>
        <form onSubmit={e => { e.preventDefault(); setAdd(false); toast.show('Patient added (demo)') }} className="grid gap-4 sm:grid-cols-2">
          {['Full name', 'Phone (WhatsApp)', 'Email', 'Date of birth'].map(l => <div key={l}><label className="label">{l}</label><input className="input" type={l === 'Date of birth' ? 'date' : 'text'} /></div>)}
          <div><label className="label">Assign doctor</label><select className="input">{doctors.map(d => <option key={d.slug}>{d.name}</option>)}</select></div>
          <div><label className="label">Primary concern</label><input className="input" /></div>
          <div className="sm:col-span-2"><label className="label">Notes</label><textarea rows={3} className="input resize-none" /></div>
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
  if (!p) return <Navigate to="/admin/patients" replace />
  const appts = appointments.filter(a => a.patientId === p.id)
  const rx = prescriptions.filter(r => r.patient === p.name)
  return (
    <>
      <Link to="/admin/patients" className="mb-6 inline-flex items-center gap-2 text-sm text-muted hover:text-forest"><ArrowLeft className="h-4 w-4" />All patients</Link>
      <div className="card overflow-hidden">
        <div className="h-24 bg-gradient-to-r from-forest via-forest to-sage sm:h-32" />
        <div className="flex flex-col gap-5 px-6 pb-6 sm:flex-row sm:items-end">
          <div className="-mt-12"><Avatar name={p.name} src={p.photo} size={96} /></div>
          <div className="flex-1"><div className="flex flex-wrap items-center gap-3"><h1 className="text-3xl text-forest">{p.name}</h1><Badge>{p.status}</Badge></div><p className="text-sm text-muted">{p.id} · {p.age} yrs · {p.gender === 'F' ? 'Female' : 'Male'} · Under {p.doctor}</p></div>
          <div className="flex flex-wrap gap-2"><Button size="sm" variant="outline"><MessageCircle className="h-4 w-4" />WhatsApp</Button><Button size="sm" to="/admin/appointments"><CalendarCheck className="h-4 w-4" />Book follow-up</Button></div>
        </div>
      </div>
      <Tabs className="mt-6" tabs={['Overview', 'Appointments', 'Prescriptions', 'Notes'] as const} value={tab} onChange={setTab} />
      <AnimatePresence mode="wait">
        <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="mt-6">
          {tab === 'Overview' && (
            <div className="grid gap-6 lg:grid-cols-3">
              <Panel title="Contact">
                <ul className="space-y-3 text-sm"><li className="flex items-center gap-3"><Phone className="h-4 w-4 text-sage" />{p.phone}</li><li className="flex items-center gap-3"><Mail className="h-4 w-4 text-sage" />{p.email}</li><li className="flex items-center gap-3"><MessageCircle className="h-4 w-4 text-[#25D366]" />WhatsApp opted-in</li></ul>
              </Panel>
              <Panel title="Clinical summary" className="lg:col-span-2">
                <div className="grid gap-4 sm:grid-cols-3">
                  {[['Primary condition', p.condition], ['Total visits', p.visits], ['Last visit', fmtDate(p.lastVisit)]].map(([k, v]) => <div key={k as string} className="rounded-2xl bg-ivory p-4"><div className="text-xs text-muted">{k}</div><div className="mt-1 font-serif text-xl text-forest">{v}</div></div>)}
                </div>
                <div className="mt-5"><div className="flex justify-between text-sm"><span className="text-forest">Treatment progress</span><span className="text-muted">70%</span></div><div className="mt-2 h-2 rounded-full bg-beige/70"><motion.div initial={{ width: 0 }} animate={{ width: '70%' }} transition={{ duration: 1, ease }} className="h-full rounded-full bg-gradient-to-r from-sage to-forest" /></div></div>
              </Panel>
            </div>
          )}
          {tab === 'Appointments' && (
            <Panel><Table head={['ID', 'Date', 'Time', 'Doctor', 'Type', 'Status']}>
              {(appts.length ? appts : appointments.slice(0, 3)).map(a => <tr key={a.id}><td className="px-5 py-3 text-muted sm:pl-6">{a.id}</td><td className="px-5 py-3 text-forest">{fmtDate(a.date)}</td><td className="px-5 py-3">{a.time}</td><td className="px-5 py-3 text-muted">{a.doctor}</td><td className="px-5 py-3">{a.type}</td><td className="px-5 py-3"><Badge>{a.status}</Badge></td></tr>)}
            </Table></Panel>
          )}
          {tab === 'Prescriptions' && (
            <div className="grid gap-4 md:grid-cols-2">{(rx.length ? rx : prescriptions.slice(0, 2)).map(r => (
              <div key={r.id} className="card p-5"><div className="flex justify-between"><span className="font-serif text-2xl text-forest">{r.remedy} <span className="text-sage">{r.potency}</span></span><Badge>{r.status}</Badge></div><p className="mt-2 text-sm text-muted">{r.dosage} · {r.duration}</p><p className="mt-3 rounded-xl bg-ivory p-3 text-xs text-forest">{r.notes}</p></div>
            ))}</div>
          )}
          {tab === 'Notes' && (
            <Panel title="Case notes" action={<Button size="sm" variant="outline"><Plus className="h-4 w-4" />Add note</Button>}>
              <div className="space-y-4">{[['Dec 04', 'Marked improvement. Itching reduced, sleep restored. Continue Sulphur 200C weekly.'], ['Nov 06', 'Patches fading on forearms. Mild aggravation week 1, settled.'], ['Sep 11', 'Initial intake. Warm-blooded, craves sweets, perfectionist. Rx Nat Mur 200C single dose.']].map(([d, t]) => <div key={d} className="rounded-2xl bg-ivory p-4"><div className="text-xs text-sage">{d}, 2026 · {p.doctor}</div><p className="mt-1 text-sm text-forest">{t}</p></div>)}</div>
            </Panel>
          )}
        </motion.div>
      </AnimatePresence>
    </>
  )
}

/* ---------- Appointments ---------- */
export function AdminAppointments() {
  const [list, setList] = useState(appointments)
  const [tab, setTab] = useState<'All' | Status>('All')
  const [q, setQ] = useState('')
  const [modal, setModal] = useState(false)
  const toast = useToast()
  const shown = list.filter(a => (tab === 'All' || a.status === tab) && (a.patient + a.id + a.doctor).toLowerCase().includes(q.toLowerCase()))
  const setStatus = (id: string, s: Status) => { setList(list.map(a => a.id === id ? { ...a, status: s } : a)); toast.show(`${id} marked ${s.toLowerCase()}`) }
  return (
    <>
      <DashHeader title="Appointments" text="Review, confirm and manage every booking." actions={<><Button size="sm" variant="outline" to="/admin/calendar"><CalendarRange className="h-4 w-4" />Calendar view</Button><Button size="sm" onClick={() => setModal(true)}><Plus className="h-4 w-4" />New appointment</Button></>} />
      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {(['Confirmed', 'Pending', 'Completed', 'Cancelled'] as const).map((s, i) => (
          <motion.button key={s} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} onClick={() => setTab(s)} className={cx('card p-5 text-left transition hover:shadow-lift', tab === s && 'ring-2 ring-forest')}>
            <div className="text-xs text-muted">{s}</div><div className="mt-2 font-serif text-3xl text-forest">{list.filter(a => a.status === s).length}</div>
          </motion.button>
        ))}
      </div>
      <Panel>
        <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <Tabs tabs={['All', 'Confirmed', 'Pending', 'In Progress', 'Completed', 'Cancelled'] as const} value={tab} onChange={setTab} />
          <SearchInput value={q} onChange={setQ} placeholder="Search patient, doctor, ID" />
        </div>
        <Table head={['Patient', 'Doctor', 'Date & time', 'Type', 'Mode', 'Status', 'Actions']}>
          {shown.map(a => (
            <tr key={a.id} className="transition hover:bg-ivory/70">
              <td className="px-5 py-3 sm:pl-6"><div className="flex items-center gap-3"><Avatar name={a.patient} src={patients.find(p => p.id === a.patientId)?.photo} size={34} /><div><div className="font-medium text-forest">{a.patient}</div><div className="text-xs text-muted">{a.id}</div></div></div></td>
              <td className="px-5 py-3 text-muted">{a.doctor}</td>
              <td className="px-5 py-3"><div className="text-forest">{fmtDate(a.date)}</div><div className="text-xs text-muted">{a.time}</div></td>
              <td className="px-5 py-3 text-muted">{a.type}</td>
              <td className="px-5 py-3 text-muted">{a.mode}</td>
              <td className="px-5 py-3"><Badge>{a.status}</Badge></td>
              <td className="px-5 py-3">
                <div className="flex gap-1">
                  {a.status === 'Pending' && <button onClick={() => setStatus(a.id, 'Confirmed')} className="rounded-full bg-sage/15 px-3 py-1 text-xs text-forest hover:bg-sage hover:text-white">Confirm</button>}
                  {(a.status === 'Confirmed' || a.status === 'In Progress') && <button onClick={() => setStatus(a.id, 'Completed')} className="rounded-full bg-forest/10 px-3 py-1 text-xs text-forest hover:bg-forest hover:text-ivory">Complete</button>}
                  {a.status !== 'Cancelled' && a.status !== 'Completed' && <button onClick={() => setStatus(a.id, 'Cancelled')} className="rounded-full px-3 py-1 text-xs text-red-700 hover:bg-red-50">Cancel</button>}
                </div>
              </td>
            </tr>
          ))}
        </Table>
        {!shown.length && <p className="py-12 text-center text-sm text-muted">No appointments found.</p>}
      </Panel>
      <Modal open={modal} onClose={() => setModal(false)} title="New appointment" wide>
        <form onSubmit={e => { e.preventDefault(); setModal(false); toast.show('Appointment created · WhatsApp confirmation queued') }} className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2"><label className="label">Patient</label><select className="input">{patients.map(p => <option key={p.id}>{p.name} — {p.id}</option>)}</select></div>
          <div><label className="label">Doctor</label><select className="input">{doctors.map(d => <option key={d.slug}>{d.name}</option>)}</select></div>
          <div><label className="label">Type</label><select className="input"><option>Follow-up</option><option>New consultation</option><option>Acute visit</option></select></div>
          <div><label className="label">Date</label><input type="date" defaultValue="2026-12-08" className="input" /></div>
          <div><label className="label">Time</label><select className="input">{timeSlots.map(t => <option key={t}>{t}</option>)}</select></div>
          <label className="flex items-center gap-3 text-sm text-muted sm:col-span-2"><input type="checkbox" defaultChecked className="accent-[#254C3A]" />Send WhatsApp confirmation to patient</label>
          <div className="flex justify-end gap-2 sm:col-span-2"><Button type="button" variant="ghost" onClick={() => setModal(false)}>Cancel</Button><Button>Create appointment</Button></div>
        </form>
      </Modal>
      {toast.node}
    </>
  )
}

/* ---------- Calendar ---------- */
export function AdminCalendar() {
  const [view, setView] = useState<'Week' | 'Month'>('Week')
  const [docF, setDocF] = useState('All')
  const [sel, setSel] = useState<typeof appointments[number] | null>(null)
  const week = Array.from({ length: 6 }, (_, i) => new Date(2026, 11, 3 + i)).filter(d => d.getDay() !== 0).slice(0, 6)
  const hours = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00']
  const docColors: Record<string, string> = { 'Dr. Ananya Mehra': 'bg-forest text-ivory', 'Dr. Rohan Kapoor': 'bg-sage text-white', 'Dr. Meera Iyer': 'bg-gold/80 text-white', 'Dr. Arjun Sethi': 'bg-sky-700 text-white' }
  const evs = appointments.filter(a => docF === 'All' || a.doctor === docF)
  const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

  return (
    <>
      <DashHeader title="Calendar" text="December 2026" actions={<><Tabs tabs={['Week', 'Month'] as const} value={view} onChange={setView} /></>} />
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <button className="grid h-9 w-9 place-items-center rounded-full bg-white ring-1 ring-charcoal/10" aria-label="Previous"><ChevronLeft className="h-4 w-4" /></button>
        <button className="rounded-full bg-white px-4 py-2 text-sm ring-1 ring-charcoal/10">Today</button>
        <button className="grid h-9 w-9 place-items-center rounded-full bg-white ring-1 ring-charcoal/10" aria-label="Next"><ChevronRight className="h-4 w-4" /></button>
        <div className="no-scrollbar ml-auto flex gap-2 overflow-x-auto">
          {['All', ...doctors.map(d => d.name)].map(n => (
            <button key={n} onClick={() => setDocF(n)} className={cx('flex items-center gap-2 whitespace-nowrap rounded-full px-3 py-1.5 text-xs transition', docF === n ? 'bg-forest text-ivory' : 'bg-white ring-1 ring-charcoal/10')}>
              {n !== 'All' && <span className={cx('h-2 w-2 rounded-full', docColors[n].split(' ')[0])} />}{n === 'All' ? 'All doctors' : n.replace('Dr. ', '')}
            </button>
          ))}
        </div>
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={view} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="card overflow-x-auto">
          {view === 'Week' ? (
            <div className="min-w-[860px]">
              <div className="grid grid-cols-[64px_repeat(6,1fr)] border-b border-charcoal/5">
                <div />
                {week.map(d => (
                  <div key={d.toISOString()} className={cx('border-l border-charcoal/5 p-3 text-center', d.getDate() === 4 && 'bg-sage/10')}>
                    <div className="text-[11px] uppercase text-muted">{d.toLocaleDateString('en', { weekday: 'short' })}</div>
                    <div className={cx('mx-auto mt-1 grid h-9 w-9 place-items-center rounded-full font-serif text-lg', d.getDate() === 4 ? 'bg-forest text-ivory' : 'text-forest')}>{d.getDate()}</div>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-[64px_repeat(6,1fr)]">
                {hours.map(h => (
                  <div key={h} className="contents">
                    <div className="h-20 border-b border-charcoal/5 pr-2 pt-1 text-right text-[11px] text-muted">{h}</div>
                    {week.map(d => {
                      const here = evs.filter(e => e.date === iso(d) && e.time.slice(0, 2) === h.slice(0, 2))
                      return (
                        <div key={d.toISOString() + h} className={cx('relative h-20 border-b border-l border-charcoal/5 p-1', d.getDate() === 4 && 'bg-sage/[0.04]')}>
                          {here.map(e => (
                            <motion.button key={e.id} whileHover={{ scale: 1.02 }} onClick={() => setSel(e)}
                              style={{ top: `${(+e.time.slice(3) / 60) * 100}%` }}
                              className={cx('absolute inset-x-1 rounded-lg p-1.5 text-left text-[11px] leading-tight shadow-soft', docColors[e.doctor], e.status === 'Cancelled' && 'opacity-40 line-through')}>
                              <div className="truncate font-medium">{e.patient}</div><div className="truncate opacity-75">{e.time} · {e.type}</div>
                            </motion.button>
                          ))}
                        </div>
                      )
                    })}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="min-w-[700px]">
              <div className="grid grid-cols-7 border-b border-charcoal/5 text-center text-[11px] uppercase text-muted">{['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => <div key={d} className="py-3">{d}</div>)}</div>
              <div className="grid grid-cols-7">
                {Array.from({ length: 35 }, (_, i) => i - 1).map(n => {
                  const day = n + 1
                  const valid = day >= 1 && day <= 31
                  const dayEvs = valid ? evs.filter(e => e.date === `2026-12-${String(day).padStart(2, '0')}`) : []
                  return (
                    <div key={n} className={cx('min-h-28 border-b border-l border-charcoal/5 p-2', !valid && 'bg-ivory/60')}>
                      {valid && <div className={cx('grid h-7 w-7 place-items-center rounded-full text-sm', day === 4 ? 'bg-forest text-ivory' : 'text-forest')}>{day}</div>}
                      <div className="mt-1 space-y-1">
                        {dayEvs.slice(0, 3).map(e => <button key={e.id} onClick={() => setSel(e)} className={cx('block w-full truncate rounded-md px-1.5 py-0.5 text-left text-[10px]', docColors[e.doctor])}>{e.time} {e.patient}</button>)}
                        {dayEvs.length > 3 && <div className="text-[10px] text-muted">+{dayEvs.length - 3} more</div>}
                      </div>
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
            <div className="space-y-3 text-sm">
              {[['Appointment', sel.id], ['Doctor', sel.doctor], ['When', `${fmtDate(sel.date)} · ${sel.time}`], ['Type', sel.type], ['Mode', sel.mode]].map(([k, v]) => <div key={k} className="flex justify-between border-b border-charcoal/5 pb-3"><span className="text-muted">{k}</span><span className="text-forest">{v}</span></div>)}
              <div className="flex justify-between"><span className="text-muted">Status</span><Badge>{sel.status}</Badge></div>
            </div>
            <div className="mt-6 flex justify-end gap-2"><Button variant="outline" size="sm" to={`/admin/patients/${sel.patientId}`}><FileText className="h-4 w-4" />Patient file</Button><Button size="sm" onClick={() => setSel(null)}>Close</Button></div>
          </>
        )}
      </Modal>
    </>
  )
}

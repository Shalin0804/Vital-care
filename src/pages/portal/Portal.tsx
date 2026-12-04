import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Activity, AlertCircle, Bell, BookOpen, CalendarClock, CalendarDays, CalendarPlus, Check, ClipboardList, Clock, Download, FileText, HeartPulse,
  History, LayoutGrid, MapPin, MessageCircle, Pill, Phone, RefreshCw, Sparkles, Stethoscope, TrendingUp, User, Video, X,
} from 'lucide-react'
import DashboardShell, { DashHeader, type NavGroup } from '../../layouts/DashboardShell'
import BookingFlow from '../../components/BookingFlow'
import { WhatsAppPreview } from '../../components/WhatsAppPreview'
import { Badge, Button, Counter, Modal, Tabs, Toggle, cx, ease, fmtDate, useToast } from '../../components/ui'
import { Donut } from '../../components/charts'
import { IMAGES, appointments, currentPatient as me, notifications, prescriptions, timeline } from '../../data/mock'
import { doctor } from '../../data/clinic'

const groups: NavGroup[] = [
  { items: [{ to: '/portal', label: 'Overview', icon: LayoutGrid, end: true }, { to: '/portal/book', label: 'Book Appointment', icon: CalendarPlus }] },
  { title: 'Appointments', items: [{ to: '/portal/upcoming', label: 'Upcoming', icon: CalendarClock, badge: '2' }, { to: '/portal/history', label: 'History', icon: History }] },
  { title: 'My health', items: [{ to: '/portal/prescriptions', label: 'Prescriptions', icon: Pill }, { to: '/portal/medical-history', label: 'Medical History', icon: ClipboardList }, { to: '/portal/timeline', label: 'Treatment Timeline', icon: TrendingUp }] },
  { title: 'Account', items: [{ to: '/portal/notifications', label: 'Notifications', icon: Bell, badge: '2' }, { to: '/portal/reminders', label: 'WhatsApp Reminders', icon: MessageCircle }, { to: '/portal/profile', label: 'My Profile', icon: User }] },
]

const mine = appointments.filter(a => a.patientId === me.id)
const upcoming = [mine.find(a => a.date === '2026-12-09')!, { ...appointments[11], doctor: doctor.name, date: '2027-01-08', id: 'APT-2060', type: 'Wellness review', status: 'Pending' as const }]
const past = [
  { ...mine[0] },
  { ...mine[0], id: 'APT-1988', date: '2026-11-06', time: '10:15' },
  { ...mine[0], id: 'APT-1921', date: '2026-10-09', time: '11:45', location: 'Online' as const },
  { ...mine[0], id: 'APT-1850', date: '2026-09-11', time: '10:00', type: 'New consultation' },
]
const myRx = prescriptions.filter(p => p.patient === me.name)

export function PortalLayout() {
  return (
    <DashboardShell groups={groups} label="Patient Portal" base="/portal" logoutTo="/login"
      user={{ name: me.name, role: `Patient · ${me.id}`,  }}
      notifications={notifications.filter(n => !n.read)}
      sidebarFooter={
        <div className="relative overflow-hidden rounded-2xl bg-forest p-5 text-ivory">
          <img src={IMAGES.leaves} alt="" className="absolute inset-0 h-full w-full object-cover opacity-20" />
          <div className="relative">
            <MessageCircle className="h-5 w-5 text-sage-light" />
            <p className="mt-3 font-serif text-lg leading-snug">Need help between visits?</p>
            <a href="https://wa.me/message/JOYKOPLKM57QI1" target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-xs text-sage-light">Chat on WhatsApp →</a>
          </div>
        </div>
      } />
  )
}

/* ---------------- Overview ---------------- */
export function PortalOverview() {
  const toast = useToast()
  const next = upcoming[0]
  const doc = doctor
  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div className="relative overflow-hidden rounded-[28px] bg-forest p-6 text-ivory sm:p-10">
        <img src={IMAGES.calm} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-r from-forest via-forest/85 to-forest/30" />
        <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <div className="text-sm text-ivory/60">Friday, 4 December</div>
            <h1 className="mt-2 text-4xl sm:text-5xl">Good morning, <em className="text-sage-light">{me.name.split(' ')[0]}</em>.</h1>
            <p className="mt-3 max-w-lg text-ivory/70">You’re 70% of the way through your current treatment phase. Keep going — your progress is beautiful.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button to="/portal/book" variant="light" size="sm" className="!py-2.5"><CalendarPlus className="h-4 w-4" />Book visit</Button>
            <Button to="/portal/prescriptions" size="sm" className="!bg-ivory/10 !py-2.5 ring-1 ring-ivory/25"><Pill className="h-4 w-4" />My remedies</Button>
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        {/* Upcoming appointment */}
        <div className="card p-6 sm:p-8">
          <div className="flex items-center justify-between"><h2 className="text-2xl text-forest">Next appointment</h2><Badge>{next.status}</Badge></div>
          <div className="mt-6 grid gap-6 sm:grid-cols-[auto_1fr]">
            <div className="flex h-28 w-28 flex-col items-center justify-center rounded-3xl bg-beige/60 text-forest">
              <span className="text-xs uppercase tracking-widest text-sage">Dec</span><span className="font-serif text-5xl leading-none">09</span><span className="text-xs text-muted">Wednesday</span>
            </div>
            <div>
              <div className="flex items-center gap-3"><img src={doc.photo} alt="" className="h-11 w-11 rounded-full object-cover object-[58%_47%]" /><div><div className="font-serif text-xl text-forest">{doc.name}</div><div className="text-xs text-muted">{doc.qualification} · {doc.role}</div></div></div>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
                <span className="flex items-center gap-2"><Clock className="h-4 w-4 text-sage" />{next.time} AM · 30 min</span>
                <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-sage" />{next.location}</span>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                <Button size="sm" to="/portal/upcoming">Manage</Button>
                <Button size="sm" variant="outline" onClick={() => toast.show('Added to your calendar (demo)')}><CalendarDays className="h-4 w-4" />Add to calendar</Button>
              </div>
            </div>
          </div>
        </div>
        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
          {[[Stethoscope, 9, 'Total visits'], [Pill, 4, 'Prescriptions'], [CalendarClock, 2, 'Upcoming'], [HeartPulse, 70, 'Improvement', '%']].map(([I, n, l, s], i) => {
            const Icon = I as typeof Pill
            return (
              <motion.div key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06, ease }} className="card p-5">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-sage/15 text-forest"><Icon className="h-5 w-5" /></span>
                <div className="mt-4 font-serif text-4xl text-forest"><Counter to={n as number} suffix={(s as string) ?? ''} /></div>
                <div className="text-sm text-muted">{l as string}</div>
              </motion.div>
            )
          })}
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        {/* Progress timeline */}
        <div className="card p-6 sm:p-8 xl:col-span-2">
          <div className="flex items-center justify-between"><h2 className="text-2xl text-forest">Treatment progress</h2><Link to="/portal/timeline" className="text-sm text-sage hover:text-forest">Full timeline →</Link></div>
          <div className="mt-6 flex items-center gap-6">
            <Donut parts={[{ v: 70, color: '#254C3A', label: 'done' }, { v: 30, color: '#E8E1D3', label: 'left' }]} size={130} label="70%" sub="Phase 2 of 3" />
            <div className="flex-1 space-y-3">
              {[['Energy levels', 74], ['Sleep quality', 82], ['TSH trend', 66]].map(([k, v]) => (
                <div key={k as string}>
                  <div className="flex justify-between text-sm"><span className="text-forest">{k}</span><span className="text-muted">{v}%</span></div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-beige/70"><motion.div className="h-full rounded-full bg-gradient-to-r from-sage to-forest" initial={{ width: 0 }} animate={{ width: `${v}%` }} transition={{ duration: 1.2, ease, delay: 0.3 }} /></div>
                </div>
              ))}
            </div>
          </div>
          <div className="no-scrollbar mt-8 flex gap-0 overflow-x-auto">
            {timeline.slice(0, 5).map((t, i) => (
              <div key={i} className="min-w-[150px] flex-1">
                <div className="flex items-center"><span className={cx('h-3 w-3 shrink-0 rounded-full', t.done ? 'bg-forest' : 'bg-white ring-2 ring-sage')} /><span className={cx('h-px flex-1', i < 4 && (t.done ? 'bg-forest' : 'border-t border-dashed border-sage'))} /></div>
                <div className="mt-3 pr-4"><div className="text-[11px] text-muted">{t.date}</div><div className="text-sm text-forest">{t.title}</div></div>
              </div>
            ))}
          </div>
        </div>
        {/* Follow-up reminder */}
        <div className="relative overflow-hidden rounded-3xl bg-beige p-6 sm:p-8">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-sage/20 blur-2xl" />
          <span className="relative grid h-11 w-11 place-items-center rounded-full bg-white text-forest"><RefreshCw className="h-5 w-5" /></span>
          <h3 className="relative mt-5 text-2xl text-forest">Follow-up due in 5 days</h3>
          <p className="relative mt-2 text-sm text-muted">Dr. Sarvaiya would like to review your progress after 4 weeks of Calcarea Carbonica 200C.</p>
          <div className="relative mt-5 flex items-center gap-2 rounded-2xl bg-white/70 p-3 text-xs text-forest"><MessageCircle className="h-4 w-4 text-[#25D366]" />WhatsApp reminder set for Dec 08, 6 PM</div>
          <Button to="/portal/reminders" variant="outline" size="sm" className="relative mt-5">Reminder settings</Button>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        {/* Recent prescriptions */}
        <div className="card p-6 sm:p-8">
          <div className="flex items-center justify-between"><h2 className="text-2xl text-forest">Recent prescriptions</h2><Link to="/portal/prescriptions" className="text-sm text-sage hover:text-forest">View all →</Link></div>
          <div className="mt-5 divide-y divide-charcoal/5">
            {myRx.slice(0, 3).map(r => (
              <div key={r.id} className="flex items-center gap-4 py-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-sage/15 text-forest"><Pill className="h-5 w-5" /></span>
                <div className="min-w-0 flex-1"><div className="font-medium text-forest">{r.medicines[0].remedy} <span className="text-sage">{r.medicines[0].potency}</span></div><div className="truncate text-xs text-muted">{r.medicines[0].dosage} · {r.medicines[0].duration}</div></div>
                <Badge>{r.status}</Badge>
              </div>
            ))}
          </div>
        </div>
        {/* Quick actions */}
        <div className="card p-6 sm:p-8">
          <h2 className="text-2xl text-forest">Quick actions</h2>
          <div className="mt-5 grid grid-cols-2 gap-3">
            {[[CalendarPlus, 'Book visit', '/portal/book'], [Video, 'Online consult', '/portal/book'], [FileText, 'Download records', '/portal/medical-history'], [MessageCircle, 'Reminders', '/portal/reminders']].map(([I, l, to]) => {
              const Icon = I as typeof Video
              return (
                <Link key={l as string} to={to as string} className="group flex flex-col gap-4 rounded-2xl bg-ivory p-4 ring-1 ring-charcoal/5 transition hover:-translate-y-0.5 hover:bg-forest hover:text-ivory">
                  <Icon className="h-5 w-5 text-sage group-hover:text-sage-light" /><span className="text-sm">{l as string}</span>
                </Link>
              )
            })}
          </div>
        </div>
      </div>
      {toast.node}
    </div>
  )
}

/* ---------------- Book ---------------- */
export function PortalBook() {
  return (<><DashHeader title="Book an appointment" text="Choose a concern, doctor and time that suits you." /><BookingFlow prefill={{ name: me.name, phone: me.phone, email: me.email }} /></>)
}

/* ---------------- Appointments ---------------- */
function ApptRow({ a, actions }: { a: typeof upcoming[number]; actions?: boolean }) {
  const doc = doctor
  const [cancel, setCancel] = useState(false)
  const toast = useToast()
  const d = new Date(a.date + 'T00:00')
  return (
    <div className="card flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:p-6">
      <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-2xl bg-beige/60 text-forest">
        <span className="text-[10px] uppercase tracking-widest text-sage">{d.toLocaleDateString('en', { month: 'short' })}</span><span className="font-serif text-3xl leading-none">{d.getDate()}</span>
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2"><span className="font-serif text-xl text-forest">{a.type}</span><Badge>{a.status}</Badge></div>
        <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-muted">
          <span className="flex items-center gap-2">{doc && <img src={doc.photo} alt="" className="h-6 w-6 rounded-full object-cover" />}{a.doctor}</span>
          <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" />{a.time}</span>
          <span className="flex items-center gap-1.5">{a.location === 'Online' ? <Video className="h-3.5 w-3.5" /> : <MapPin className="h-3.5 w-3.5" />}{a.location}</span>
          <span className="text-xs">{a.id}</span>
        </div>
      </div>
      {actions ? (
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={() => toast.show('Reschedule request sent')}>Reschedule</Button>
          <Button size="sm" variant="ghost" className="!text-red-700" onClick={() => setCancel(true)}>Cancel</Button>
        </div>
      ) : <Button size="sm" variant="outline" onClick={() => toast.show('Visit summary downloaded (demo)')}><Download className="h-4 w-4" />Summary</Button>}
      <Modal open={cancel} onClose={() => setCancel(false)} title="Cancel appointment?">
        <p className="text-muted">Your {a.type.toLowerCase()} with {a.doctor} on {fmtDate(a.date)} at {a.time} will be cancelled. You can rebook anytime.</p>
        <div className="mt-6 flex justify-end gap-2"><Button variant="ghost" onClick={() => setCancel(false)}>Keep it</Button><Button className="!bg-red-700" onClick={() => { setCancel(false); toast.show('Appointment cancelled') }}>Yes, cancel</Button></div>
      </Modal>
      {toast.node}
    </div>
  )
}

export function PortalUpcoming() {
  return (
    <>
      <DashHeader title="Upcoming appointments" text="Manage, reschedule or join your video consultation." actions={<Button to="/portal/book" size="sm"><CalendarPlus className="h-4 w-4" />New booking</Button>} />
      <div className="space-y-4">{upcoming.map(a => <ApptRow key={a.id} a={a} actions />)}</div>
      <div className="mt-6 flex items-start gap-3 rounded-2xl bg-sage/10 p-4 text-sm text-forest"><AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />Free cancellation up to 6 hours before your appointment.</div>
    </>
  )
}

export function PortalHistory() {
  const [f, setF] = useState<'All' | 'In clinic' | 'Online'>('All')
  const list = past.filter(a => f === 'All' || (f === 'Online') === (a.location === 'Online'))
  return (
    <>
      <DashHeader title="Appointment history" text={`${past.length} completed consultations since September 2026.`} actions={<Tabs tabs={['All', 'In clinic', 'Online'] as const} value={f} onChange={setF} />} />
      <div className="space-y-4">{list.length ? list.map(a => <ApptRow key={a.id} a={a} />) : <p className="card p-10 text-center text-muted">No appointments in this filter.</p>}</div>
    </>
  )
}

/* ---------------- Prescriptions ---------------- */
export function PortalPrescriptions() {
  const [tab, setTab] = useState<'All' | 'Active' | 'Completed'>('All')
  const [sel, setSel] = useState<typeof myRx[number] | null>(null)
  const list = myRx.filter(r => tab === 'All' || r.status === tab)
  return (
    <>
      <DashHeader title="Prescription history" text="Every remedy prescribed during your care." actions={<Tabs tabs={['All', 'Active', 'Completed'] as const} value={tab} onChange={setTab} />} />
      <div className="grid gap-4 md:grid-cols-2">
        {list.map((r, i) => (
          <motion.button key={r.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05, ease }} onClick={() => setSel(r)}
            className={cx('group rounded-3xl p-6 text-left transition hover:-translate-y-0.5 hover:shadow-lift', r.status === 'Active' ? 'bg-forest text-ivory' : 'card')}>
            <div className="flex items-start justify-between">
              <span className={cx('grid h-12 w-12 place-items-center rounded-2xl', r.status === 'Active' ? 'bg-ivory/10' : 'bg-sage/15 text-forest')}><Pill className="h-5 w-5" /></span>
              <span className={cx('text-xs', r.status === 'Active' ? 'text-sage-light' : 'text-muted')}>{r.id} · {fmtDate(r.date)}</span>
            </div>
            <div className="mt-6 font-serif text-3xl">{r.medicines[0].remedy} <span className={r.status === 'Active' ? 'text-sage-light' : 'text-sage'}>{r.medicines[0].potency}</span>{r.medicines.length > 1 && <span className="ml-2 align-middle font-sans text-xs opacity-60">+{r.medicines.length - 1} more</span>}</div>
            <div className={cx('mt-2 text-sm', r.status === 'Active' ? 'text-ivory/70' : 'text-muted')}>{r.medicines[0].dosage} · {r.medicines[0].duration}</div>
            <div className={cx('mt-5 flex items-center justify-between border-t pt-4 text-xs', r.status === 'Active' ? 'border-ivory/15 text-ivory/60' : 'border-charcoal/5 text-muted')}><span>{r.doctor}</span><span>{r.status === 'Active' ? '● Active' : 'Completed'}</span></div>
          </motion.button>
        ))}
      </div>
      <Modal open={!!sel} onClose={() => setSel(null)} title={sel ? `Prescription ${sel.id}` : ''}>
        {sel && (
          <div>
            <dl className="grid grid-cols-2 gap-4 text-sm">
              {[['Prescribed', fmtDate(sel.date)], ['By', sel.doctor], ['Reference', sel.id], ['Status', sel.status]].map(([k, v]) => <div key={k} className="rounded-2xl bg-white p-3 ring-1 ring-charcoal/5"><dt className="text-xs text-muted">{k}</dt><dd className="mt-1 text-forest">{v}</dd></div>)}
            </dl>
            <div className="mt-4 rounded-2xl bg-beige/60 p-4 text-sm text-forest"><span className="font-medium">Doctor’s note: </span>{sel.notes}</div>
            <div className="mt-6 flex justify-end gap-2"><Button variant="outline" size="sm"><Download className="h-4 w-4" />Download PDF</Button><Button size="sm" onClick={() => setSel(null)}>Done</Button></div>
          </div>
        )}
      </Modal>
    </>
  )
}

/* ---------------- Medical history ---------------- */
export function PortalMedical() {
  const toast = useToast()
  const [tab, setTab] = useState<'Overview' | 'Conditions' | 'Reports'>('Overview')
  return (
    <>
      <DashHeader title="Medical history" text="Your health record, kept securely by VitalCare (demo data)." actions={<Button size="sm" variant="outline" onClick={() => toast.show('Records export prepared (demo)')}><Download className="h-4 w-4" />Export records</Button>} />
      <Tabs tabs={['Overview', 'Conditions', 'Reports'] as const} value={tab} onChange={setTab} />
      <AnimatePresence mode="wait">
        <motion.div key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} className="mt-6">
          {tab === 'Overview' && (
            <div className="grid gap-6 lg:grid-cols-3">
              <div className="card p-6 lg:col-span-2">
                <h3 className="text-xl text-forest">Vitals</h3>
                <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {[['Blood group', 'B+'], ['Height', '164 cm'], ['Weight', '58 kg'], ['BP', '118/76']].map(([k, v]) => <div key={k} className="rounded-2xl bg-ivory p-4"><div className="text-xs text-muted">{k}</div><div className="mt-1 font-serif text-2xl text-forest">{v}</div></div>)}
                </div>
                <h3 className="mt-8 text-xl text-forest">Constitutional notes</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">Warm-blooded, prefers open air. Craves sweets; aversion to bathing in hot water. Sleeps on left side, sensitive to noise. Worse in mornings and after washing. Emotionally reserved, perfectionist tendencies.</p>
              </div>
              <div className="card p-6">
                <h3 className="text-xl text-forest">Allergies</h3>
                <div className="mt-4 flex flex-wrap gap-2">{['Dust mites', 'Penicillin', 'Shellfish'].map(a => <span key={a} className="rounded-full bg-red-50 px-3 py-1 text-xs text-red-700">{a}</span>)}</div>
                <h3 className="mt-8 text-xl text-forest">Family history</h3>
                <ul className="mt-3 space-y-2 text-sm text-muted"><li>Mother — Asthma</li><li>Father — Type 2 diabetes</li><li>Grandmother — Psoriasis</li></ul>
              </div>
            </div>
          )}
          {tab === 'Conditions' && (
            <div className="card divide-y divide-charcoal/5">
              {[['Hypothyroidism', 'Since 2024', 'Under treatment', Activity], ['Seasonal allergic rhinitis', 'Since 2019', 'Managed', Sparkles], ['Iron deficiency', '2023', 'Resolved', HeartPulse]].map(([c, s, st, I]) => {
                const Icon = I as typeof Activity
                return <div key={c as string} className="flex items-center gap-4 p-5"><span className="grid h-11 w-11 place-items-center rounded-xl bg-sage/15 text-forest"><Icon className="h-5 w-5" /></span><div className="flex-1"><div className="font-medium text-forest">{c as string}</div><div className="text-xs text-muted">{s as string}</div></div><Badge tone={st === 'Resolved' ? 'Completed' : st === 'Managed' ? 'Active' : 'Pending'}>{st as string}</Badge></div>
              })}
            </div>
          )}
          {tab === 'Reports' && (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[['Complete Blood Count', 'Nov 02, 2026', 'PDF · 240 KB'], ['Thyroid Profile', 'Sep 10, 2026', 'PDF · 180 KB'], ['IgE Allergy Panel', 'Sep 10, 2026', 'PDF · 410 KB'], ['Skin progress photos', 'Dec 04, 2026', '6 images']].map(([n, d, s]) => (
                <div key={n} className="card group flex items-center gap-4 p-5 transition hover:shadow-lift"><span className="grid h-12 w-12 place-items-center rounded-xl bg-beige text-forest"><FileText className="h-5 w-5" /></span><div className="min-w-0 flex-1"><div className="truncate font-medium text-forest">{n}</div><div className="text-xs text-muted">{d} · {s}</div></div><button onClick={() => toast.show(`${n} downloaded (demo)`)} aria-label={`Download ${n}`} className="grid h-9 w-9 place-items-center rounded-full ring-1 ring-charcoal/10 transition group-hover:bg-forest group-hover:text-ivory"><Download className="h-4 w-4" /></button></div>
              ))}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
      {toast.node}
    </>
  )
}

/* ---------------- Timeline ---------------- */
export function PortalTimeline() {
  return (
    <>
      <DashHeader title="Treatment timeline" text="Your thyroid care journey, from first consultation onward. (Demo data)" />
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="card p-6 sm:p-10">
          <div className="relative">
            <div className="absolute bottom-2 left-[19px] top-2 w-px bg-gradient-to-b from-forest via-sage to-beige" />
            {timeline.map((t, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1, ease, duration: 0.6 }} className="relative flex gap-6 pb-10 last:pb-0">
                <span className={cx('relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full', t.done ? 'bg-forest text-ivory' : 'bg-white text-sage ring-2 ring-sage')}>{t.done ? <Check className="h-4 w-4" /> : <Clock className="h-4 w-4" />}</span>
                <div className="flex-1 pt-1">
                  <div className="flex flex-wrap items-center gap-3"><span className="text-xs text-muted">{t.date}</span><span className={cx('rounded-full px-2 py-0.5 text-[10px] uppercase tracking-wider', t.tag === 'Milestone' ? 'bg-gold/15 text-[#8a6d35]' : t.done ? 'bg-sage/15 text-forest' : 'bg-beige text-muted')}>{t.tag}</span></div>
                  <h3 className="mt-1 text-2xl text-forest">{t.title}</h3>
                  <p className="mt-1 text-sm text-muted">{t.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <div className="rounded-3xl bg-forest p-6 text-ivory"><div className="text-xs uppercase tracking-[0.2em] text-sage-light">Overall improvement</div><div className="mt-3 font-serif text-6xl"><Counter to={70} suffix="%" /></div><p className="mt-2 text-sm text-ivory/60">Based on symptom scores at each follow-up.</p></div>
          <div className="card p-6"><div className="text-xs uppercase tracking-[0.2em] text-sage">Treating doctor</div><div className="mt-4 flex items-center gap-3"><img src={doctor.photo} alt="" className="h-12 w-12 rounded-full object-cover object-[58%_47%]" /><div><div className="font-serif text-lg text-forest">{doctor.name}</div><div className="text-xs text-muted">{doctor.qualification} · {doctor.role}</div></div></div></div>
          <div className="card p-6"><div className="text-xs uppercase tracking-[0.2em] text-sage">Plan</div><p className="mt-3 text-sm text-muted">Estimated 3 more months to maintenance phase, with monthly reviews.</p></div>
        </div>
      </div>
    </>
  )
}

/* ---------------- Notifications ---------------- */
export function PortalNotifications() {
  const [items, setItems] = useState(notifications)
  const [tab, setTab] = useState<'All' | 'Unread'>('All')
  const icon = { reminder: CalendarClock, prescription: Pill, whatsapp: MessageCircle, article: BookOpen } as const
  const list = items.filter(n => tab === 'All' || !n.read)
  return (
    <>
      <DashHeader title="Notifications" actions={<><Tabs tabs={['All', 'Unread'] as const} value={tab} onChange={setTab} /><Button size="sm" variant="ghost" onClick={() => setItems(items.map(n => ({ ...n, read: true })))}>Mark all read</Button></>} />
      <div className="card divide-y divide-charcoal/5 overflow-hidden">
        <AnimatePresence initial={false}>
          {list.map(n => {
            const I = icon[n.type as keyof typeof icon]
            return (
              <motion.div key={n.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, height: 0 }} className={cx('flex items-start gap-4 p-5 transition', !n.read && 'bg-sage/[0.06]')}>
                <span className={cx('grid h-11 w-11 shrink-0 place-items-center rounded-xl', n.type === 'whatsapp' ? 'bg-[#25D366]/15 text-[#128C7E]' : 'bg-sage/15 text-forest')}><I className="h-5 w-5" /></span>
                <div className="min-w-0 flex-1"><div className="flex items-center gap-2 font-medium text-forest">{n.title}{!n.read && <span className="h-2 w-2 rounded-full bg-gold" />}</div><p className="mt-0.5 text-sm text-muted">{n.text}</p><div className="mt-1 text-xs text-charcoal/40">{n.time}</div></div>
                <button onClick={() => setItems(items.filter(x => x.id !== n.id))} aria-label="Dismiss" className="grid h-8 w-8 place-items-center rounded-full text-muted hover:bg-beige"><X className="h-4 w-4" /></button>
              </motion.div>
            )
          })}
        </AnimatePresence>
        {!list.length && <p className="p-12 text-center text-muted">You’re all caught up.</p>}
      </div>
    </>
  )
}

/* ---------------- WhatsApp reminders ---------------- */
export function PortalReminders() {
  const [enabled, setEnabled] = useState(true)
  const [prefs, setPrefs] = useState({ appt: true, confirm: true, followup: true, dose: false, articles: false })
  const [timing, setTiming] = useState('24 hours before')
  const [fuDays, setFuDays] = useState('3 days')
  const toast = useToast()
  const set = (k: keyof typeof prefs) => (v: boolean) => setPrefs({ ...prefs, [k]: v })
  const msgs = !enabled ? [] : [
    prefs.appt && `Hello Riya!\n\nThis is a friendly reminder from VitalCare Homeopathy Clinic.\n\nYour appointment is ${timing === '2 hours before' ? 'in 2 hours' : 'tomorrow'}:\n\nDate: 09 Dec 2026\nTime: 11:00 AM\n\nWe look forward to seeing you.\n\nThank you!`,
    prefs.followup && `Hello Riya!

Your follow-up with Dr. Jay Sarvaiya is due in ${fuDays}. Reply here or call +91 92653 98097 to book.`,
    prefs.dose && `Time for your remedy: Calcarea Carbonica 200C.\nAvoid strong flavours 30 min before & after.`,
  ].filter(Boolean) as string[]

  return (
    <>
      <DashHeader title="WhatsApp reminders" text="Choose how and when we gently nudge you." />
      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <div className={cx('flex items-center gap-5 rounded-3xl p-6 transition-colors duration-500', enabled ? 'bg-[#075e54] text-white' : 'card')}>
            <span className={cx('grid h-14 w-14 shrink-0 place-items-center rounded-2xl', enabled ? 'bg-white/15' : 'bg-beige')}><MessageCircle className="h-7 w-7" /></span>
            <div className="flex-1"><div className="font-serif text-2xl">WhatsApp reminders</div><div className={cx('text-sm', enabled ? 'text-white/70' : 'text-muted')}>{enabled ? `Active on ${me.phone}` : 'Reminders are turned off'}</div></div>
            <Toggle on={enabled} onChange={setEnabled} label="Enable WhatsApp reminders" />
          </div>

          <motion.div animate={{ opacity: enabled ? 1 : 0.45 }} className={cx('space-y-6', !enabled && 'pointer-events-none')}>
            <div className="card p-6">
              <h3 className="flex items-center gap-2 text-xl text-forest"><CalendarClock className="h-5 w-5 text-sage" />Appointment reminders</h3>
              <div className="mt-4 divide-y divide-charcoal/5">
                <Pref label="Upcoming appointment reminder" desc="A gentle heads-up before each visit" on={prefs.appt} set={set('appt')} />
                <Pref label="Booking confirmation" desc="Instant confirmation when you book or reschedule" on={prefs.confirm} set={set('confirm')} />
              </div>
              <div className="mt-5"><div className="label">Reminder timing</div>
                <div className="flex flex-wrap gap-2">{['24 hours before', '2 hours before', 'Both'].map(t => <button key={t} onClick={() => setTiming(t)} className={cx('rounded-full px-4 py-2 text-sm transition', timing === t ? 'bg-forest text-ivory' : 'ring-1 ring-charcoal/10 hover:ring-sage')}>{t}</button>)}</div>
              </div>
            </div>
            <div className="card p-6">
              <h3 className="flex items-center gap-2 text-xl text-forest"><RefreshCw className="h-5 w-5 text-sage" />Follow-up & care</h3>
              <div className="mt-4 divide-y divide-charcoal/5">
                <Pref label="Follow-up due reminders" desc="When it’s time to review your progress" on={prefs.followup} set={set('followup')} />
                <Pref label="Medicine dose reminders" desc="Based on your active prescription schedule" on={prefs.dose} set={set('dose')} />
                <Pref label="Health articles & tips" desc="Occasional seasonal wellness notes" on={prefs.articles} set={set('articles')} />
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div><label className="label" htmlFor="fu">Remind me before follow-up</label><select id="fu" value={fuDays} onChange={e => setFuDays(e.target.value)} className="input"><option>1 day</option><option>3 days</option><option>5 days</option><option>1 week</option></select></div>
                <div><label className="label" htmlFor="qh">Quiet hours</label><select id="qh" className="input"><option>10 PM – 8 AM</option><option>9 PM – 7 AM</option><option>None</option></select></div>
              </div>
            </div>
            <div className="card flex flex-col gap-4 p-6 sm:flex-row sm:items-center">
              <Phone className="h-5 w-5 text-sage" /><div className="flex-1"><div className="text-sm font-medium text-forest">WhatsApp number</div><div className="text-sm text-muted">{me.phone} · Verified</div></div>
              <Button size="sm" variant="outline" onClick={() => toast.show('Verification code sent to new number (demo)')}>Change number</Button>
            </div>
          </motion.div>
          <div className="flex justify-end gap-2"><Button variant="ghost" onClick={() => { setEnabled(true); setPrefs({ appt: true, confirm: true, followup: true, dose: false, articles: false }); setTiming('24 hours before'); setFuDays('3 days'); toast.show('Preferences reset to defaults') }}>Reset</Button><Button onClick={() => toast.show('Reminder preferences saved')}>Save preferences</Button></div>
        </div>
        <div className="xl:sticky xl:top-24 xl:self-start">
          <div className="mb-4 text-center text-xs uppercase tracking-[0.2em] text-sage">Live preview</div>
          <WhatsAppPreview messages={msgs.length ? msgs : ['Reminders are paused. Turn them on to see a preview here.']} />
        </div>
      </div>
      {toast.node}
    </>
  )
}

function Pref({ label, desc, on, set }: { label: string; desc: string; on: boolean; set: (v: boolean) => void }) {
  return <div className="flex items-center gap-4 py-4"><div className="flex-1"><div className="text-sm font-medium text-forest">{label}</div><div className="text-xs text-muted">{desc}</div></div><Toggle on={on} onChange={set} label={label} /></div>
}

/* ---------------- Profile ---------------- */
export function PortalProfile() {
  const toast = useToast()
  return (
    <>
      <DashHeader title="My profile" />
      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <div className="card overflow-hidden">
          <div className="h-28 bg-gradient-to-br from-forest to-sage" />
          <div className="-mt-14 p-6 text-center">
            <div className="mx-auto grid h-28 w-28 place-items-center rounded-full bg-beige font-serif text-4xl text-forest ring-4 ring-white">{me.name.split(' ').map(x => x[0]).join('')}</div>
            <h2 className="mt-4 text-2xl text-forest">{me.name}</h2>
            <p className="text-sm text-muted">Patient since Sep 2026 · Demo · {me.id}</p>
            <div className="mt-6 grid grid-cols-3 divide-x divide-charcoal/5 rounded-2xl bg-ivory py-3 text-center">
              <div><div className="font-serif text-xl text-forest">{me.visits}</div><div className="text-[11px] text-muted">Visits</div></div>
              <div><div className="font-serif text-xl text-forest">{me.age}</div><div className="text-[11px] text-muted">Age</div></div>
              <div><div className="font-serif text-xl text-forest">B+</div><div className="text-[11px] text-muted">Blood</div></div>
            </div>
            <Button variant="outline" size="sm" className="mt-6 w-full" onClick={() => toast.show('Photo upload (demo)')}>Change photo</Button>
          </div>
        </div>
        <form onSubmit={e => { e.preventDefault(); toast.show('Profile updated') }} className="card p-6 sm:p-8">
          <h3 className="text-xl text-forest">Personal information</h3>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {[['Full name', me.name], ['Email', me.email], ['WhatsApp', me.phone], ['Date of birth', '1997-03-14', 'date'], ['City', me.city], ['Occupation', 'Teacher']].map(([l, v, t]) => (
              <div key={l}><label className="label" htmlFor={`p-${l}`}>{l}</label><input id={`p-${l}`} type={t ?? 'text'} defaultValue={v} className="input" /></div>
            ))}
            <div className="sm:col-span-2"><label className="label" htmlFor="p-addr">Address</label><textarea id="p-addr" rows={2} defaultValue="Demo address, Nana Mauva Road, Rajkot 360005" className="input resize-none" /></div>
          </div>
          <h3 className="mt-10 text-xl text-forest">Emergency contact</h3>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div><label className="label" htmlFor="p-ec">Name</label><input id="p-ec" defaultValue="Demo contact (Spouse)" className="input" /></div>
            <div><label className="label" htmlFor="p-ecp">Phone</label><input id="p-ecp" defaultValue="+91 90000 00000" className="input" /></div>
          </div>
          <div className="mt-8 flex justify-end gap-2"><Button type="button" variant="ghost" onClick={e => { e.currentTarget.form?.reset(); toast.show('Changes discarded') }}>Cancel</Button><Button>Save changes</Button></div>
        </form>
      </div>
      {toast.node}
    </>
  )
}

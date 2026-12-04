import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import {
  AlertTriangle, Bell, Building2, CalendarClock, CheckCheck, Clock, Download, Edit3, Eye, Globe, GraduationCap, Hourglass, Image as ImageIcon,
  Laptop, Layers, Loader2, Lock, MapPin, MessageCircle, Palette, Pill, Plus, RefreshCw, Send, Shield, Stethoscope, Trash2, TrendingUp, Upload, Users, XCircle,
} from 'lucide-react'
import { DashHeader } from '../../layouts/DashboardShell'
import { AreaChart, BarChart, Donut } from '../../components/charts'
import { Avatar, Badge, Button, Counter, Modal, Tabs, Toggle, cx, ease, fmtDate, useToast } from '../../components/ui'
import { TreatmentIcon } from '../../components/TreatmentIcon'
import { WhatsAppPreview } from '../../components/WhatsAppPreview'
import { articles, patientGrowth, patients, prescriptions as seedRx, revenueByMonth, testimonials, treatments, waLogs, waTemplates, type Medicine, type Prescription } from '../../data/mock'
import { clinic, doctor, opds, videoTestimonials } from '../../data/clinic'
import { Panel, SearchInput, Table } from './AdminCore'

/* ---------- Doctors ---------- */
export function AdminDoctors() {
  const [accepting, setAccepting] = useState<Record<string, boolean>>({ rajkot: true, paddhari: true, online: true })
  const [edit, setEdit] = useState(false)
  const toast = useToast()
  return (
    <>
      <DashHeader title="Doctor management" text="Profiles, qualifications and availability." actions={<Button size="sm" variant="outline" onClick={() => toast.show('Invite sent (demo)')}><Plus className="h-4 w-4" />Add doctor</Button>} />
      <div className="grid gap-6 xl:grid-cols-[380px_1fr]">
        <div className="card overflow-hidden">
          <div className="relative h-72"><img src={doctor.photo} alt={doctor.name} className="h-full w-full object-cover object-[58%_45%]" /><div className="absolute inset-0 bg-gradient-to-t from-forest-deep/85 to-transparent" />
            <div className="absolute bottom-5 left-5 text-ivory"><div className="font-serif text-2xl">{doctor.name}</div><div className="text-sm text-ivory/75">{doctor.qualification} · {doctor.role}</div></div>
          </div>
          <div className="space-y-4 p-6">
            <div className="flex items-start gap-3"><GraduationCap className="mt-0.5 h-5 w-5 text-sage" /><div><div className="text-xs text-muted">Qualification</div><div className="text-forest">{doctor.qualification}</div></div></div>
            <div className="flex items-start gap-3"><Stethoscope className="mt-0.5 h-5 w-5 text-sage" /><div><div className="text-xs text-muted">Specialisation</div><div className="text-forest">Chronic & lifestyle disorders · classical, personalised homeopathy</div></div></div>
            <Button variant="outline" className="w-full" onClick={() => setEdit(true)}><Edit3 className="h-4 w-4" />Edit profile</Button>
          </div>
        </div>
        <div className="space-y-6">
          <Panel title="Availability">
            <div className="space-y-3">
              {[...opds.map(o => ({ id: o.id, name: `${o.name} OPD`, days: o.days, hours: o.hours.join(' · '), icon: MapPin })), { id: 'online', name: 'Online consultation', days: 'By appointment', hours: 'Within OPD hours', icon: Laptop }].map(o => (
                <div key={o.id} className="flex flex-wrap items-center gap-4 rounded-2xl bg-ivory p-4">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-white text-forest ring-1 ring-charcoal/5"><o.icon className="h-5 w-5" /></span>
                  <div className="min-w-[180px] flex-1"><div className="font-medium text-forest">{o.name}</div><div className="text-xs text-muted">{o.days} · {o.hours}</div></div>
                  <label className="flex items-center gap-2 text-xs text-muted">{accepting[o.id] ? 'Accepting bookings' : 'Paused'}<Toggle size="sm" on={accepting[o.id]} onChange={v => { setAccepting({ ...accepting, [o.id]: v }); toast.show(`${o.name} ${v ? 'opened' : 'paused'} for booking`) }} label={`${o.name} bookings`} /></label>
                </div>
              ))}
            </div>
          </Panel>
          <Panel title="Weekly schedule">
            <div className="grid grid-cols-7 gap-2 text-center text-xs">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d, i) => (
                <div key={d} className={cx('rounded-2xl p-3', i === 6 ? 'bg-leaf/15 text-brand' : 'bg-forest text-ivory')}>
                  <div className="font-medium">{d}</div><div className="mt-1 opacity-75">{i === 6 ? 'Paddhari' : 'Rajkot'}</div>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-muted">10:00 AM – 1:30 PM · 4:00 PM – 8:30 PM</p>
          </Panel>
          <Panel title="Areas of practice"><div className="flex flex-wrap gap-2">{treatments.map(t => <span key={t.slug} className="flex items-center gap-2 rounded-full bg-ivory px-3 py-1.5 text-sm text-forest"><TreatmentIcon name={t.icon} className="h-4 w-4 text-sage" />{t.name}</span>)}</div></Panel>
        </div>
      </div>
      <Modal open={edit} onClose={() => setEdit(false)} title="Edit doctor profile" wide>
        <form onSubmit={e => { e.preventDefault(); setEdit(false); toast.show('Profile saved (demo)') }} className="grid gap-4 sm:grid-cols-2">
          <div className="flex items-center gap-4 sm:col-span-2"><img src={doctor.photo} alt="" className="h-16 w-16 rounded-2xl object-cover object-[58%_47%]" /><Button type="button" size="sm" variant="outline" onClick={() => toast.show('Photo picker (demo)')}><Upload className="h-4 w-4" />Change photo</Button></div>
          <div><label className="label" htmlFor="d-n">Name</label><input id="d-n" className="input" defaultValue={doctor.name} /></div>
          <div><label className="label" htmlFor="d-q">Qualification</label><input id="d-q" className="input" defaultValue={doctor.qualification} /></div>
          <div className="sm:col-span-2"><label className="label" htmlFor="d-r">Role</label><input id="d-r" className="input" defaultValue={doctor.role} /></div>
          <div className="sm:col-span-2"><label className="label" htmlFor="d-b">Biography</label><textarea id="d-b" rows={5} className="input resize-none" defaultValue={doctor.bio} /></div>
          <div className="flex justify-end gap-2 sm:col-span-2"><Button type="button" variant="ghost" onClick={() => setEdit(false)}>Cancel</Button><Button>Save</Button></div>
        </form>
      </Modal>
      {toast.node}
    </>
  )
}

/* ---------- Prescriptions ---------- */
function RxPad({ rx }: { rx: Prescription }) {
  return (
    <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-charcoal/10">
      <div className="flex items-start justify-between gap-4 border-b-2 border-leaf p-5">
        <img src={clinic.logo} alt="VitalCare" className="h-9" />
        <div className="text-right text-[11px] leading-relaxed text-muted"><div className="font-medium text-forest">{doctor.name}, {doctor.qualification}</div>{doctor.role}<br />{clinic.phone}</div>
      </div>
      <div className="grid grid-cols-2 gap-2 p-5 text-xs sm:grid-cols-4">
        {[['Patient', rx.patient], ['Patient ID', rx.patientId], ['Date', fmtDate(rx.date)], ['Rx no.', rx.id]].map(([k, v]) => <div key={k}><div className="text-muted">{k}</div><div className="font-medium text-forest">{v}</div></div>)}
      </div>
      <div className="px-5"><div className="font-serif text-3xl text-sage">℞</div>
        <table className="mt-2 w-full text-left text-sm"><thead><tr className="border-b border-charcoal/10 text-[11px] uppercase text-muted"><th className="py-2">Medicine</th><th>Potency</th><th>Dosage</th><th>Duration</th></tr></thead>
          <tbody>{rx.medicines.map((m, i) => <tr key={i} className="border-b border-charcoal/5"><td className="py-2.5 font-medium text-forest">{m.remedy}</td><td>{m.potency}</td><td className="text-muted">{m.dosage}</td><td className="text-muted">{m.duration}</td></tr>)}</tbody></table>
      </div>
      <div className="m-5 rounded-xl bg-ivory p-3 text-xs text-forest"><span className="font-medium">Instructions: </span>{rx.notes}</div>
      <div className="border-t border-charcoal/5 px-5 py-3 text-[10px] text-muted">{opds[0].address}</div>
    </div>
  )
}

const blankMed: Medicine = { remedy: '', potency: '30C', dosage: '', duration: '' }

export function AdminPrescriptions() {
  const [list, setList] = useState(seedRx)
  const [q, setQ] = useState('')
  const [preview, setPreview] = useState<Prescription | null>(null)
  const [creating, setCreating] = useState(false)
  const [meds, setMeds] = useState<Medicine[]>([{ ...blankMed }])
  const [pdf, setPdf] = useState(false)
  const toast = useToast()
  const shown = list.filter(r => (r.patient + r.id + r.medicines.map(m => m.remedy).join()).toLowerCase().includes(q.toLowerCase()))
  const download = () => { setPdf(true); setTimeout(() => { setPdf(false); toast.show('PDF preview generated (demo — no file saved)') }, 900) }
  const setMed = (i: number, k: keyof Medicine, v: string) => setMeds(ms => ms.map((m, j) => j === i ? { ...m, [k]: v } : m))
  return (
    <>
      <DashHeader title="Prescription management" text="Create, preview and share prescriptions." actions={<Button size="sm" onClick={() => { setMeds([{ ...blankMed }]); setCreating(true) }}><Plus className="h-4 w-4" />Create prescription</Button>} />
      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[['Issued this month', 96], ['Active', list.filter(r => r.status === 'Active').length], ['Completed', list.filter(r => r.status === 'Completed').length], ['Medicines prescribed', list.reduce((n, r) => n + r.medicines.length, 0)]].map(([l, v], i) => <div key={l as string} className={cx('rounded-3xl p-5', i === 0 ? 'bg-forest text-ivory' : 'card')}><div className={cx('text-xs', i === 0 ? 'text-ivory/60' : 'text-muted')}>{l}</div><div className="mt-2 font-serif text-3xl">{v}</div></div>)}
      </div>
      <Panel title="Prescriptions" action={<SearchInput value={q} onChange={setQ} placeholder="Search patient, remedy, Rx no." />}>
        <Table head={['Rx no.', 'Patient', 'Medicines', 'Date', 'Status', '']}>
          {shown.map(r => (
            <tr key={r.id} onClick={() => setPreview(r)} className="cursor-pointer hover:bg-ivory/70">
              <td className="px-5 py-3 text-muted sm:pl-6">{r.id}</td><td className="px-5 py-3 font-medium text-forest">{r.patient}</td>
              <td className="px-5 py-3">{r.medicines.map(m => <div key={m.remedy}><span className="font-serif text-forest">{m.remedy}</span> <span className="text-sage">{m.potency}</span></div>)}</td>
              <td className="px-5 py-3 text-muted">{fmtDate(r.date)}</td><td className="px-5 py-3"><Badge>{r.status}</Badge></td>
              <td className="px-5 py-3 text-right"><span className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs text-forest hover:bg-beige"><Eye className="h-3.5 w-3.5" />Preview</span></td>
            </tr>
          ))}
        </Table>
        {!shown.length && <p className="py-12 text-center text-sm text-muted">No prescriptions found.</p>}
      </Panel>

      <Modal open={!!preview} onClose={() => setPreview(null)} title="Prescription preview" wide>
        {preview && (<>
          <RxPad rx={preview} />
          <div className="mt-5 flex flex-wrap justify-end gap-2">
            <Button variant="ghost" size="sm" onClick={() => toast.show(`Prescription sent to ${preview.patient} on WhatsApp (demo)`)}><MessageCircle className="h-4 w-4" />Send on WhatsApp</Button>
            <Button size="sm" onClick={download} disabled={pdf}>{pdf ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}{pdf ? 'Preparing…' : 'Download PDF'}</Button>
          </div>
        </>)}
      </Modal>

      <Modal open={creating} onClose={() => setCreating(false)} title="Create prescription" wide>
        <form onSubmit={e => {
          e.preventDefault(); const f = new FormData(e.currentTarget); const p = patients.find(x => x.id === f.get('patient'))!
          const rx: Prescription = { id: `RX-${3313 + list.length - seedRx.length}`, date: '2026-12-04', doctor: doctor.name, patient: p.name, patientId: p.id, medicines: meds.filter(m => m.remedy.trim()), notes: String(f.get('notes') || 'Take as directed.'), status: 'Active' }
          setList([rx, ...list]); setCreating(false); setPreview(rx); toast.show(`${rx.id} issued`)
        }} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div><label className="label" htmlFor="rx-p">Patient</label><select id="rx-p" name="patient" className="input">{patients.map(p => <option key={p.id} value={p.id}>{p.name} — {p.id}</option>)}</select></div>
            <div><label className="label" htmlFor="rx-d">Doctor</label><input id="rx-d" className="input" value={`${doctor.name}, ${doctor.qualification}`} readOnly /></div>
          </div>
          <div>
            <div className="label">Medicines</div>
            <div className="space-y-2">
              {meds.map((m, i) => (
                <div key={i} className="grid gap-2 rounded-2xl bg-white p-3 ring-1 ring-charcoal/5 sm:grid-cols-[1.4fr_0.8fr_1.3fr_1fr_auto]">
                  <input aria-label="Remedy" required={i === 0} value={m.remedy} onChange={e => setMed(i, 'remedy', e.target.value)} placeholder="Remedy" className="input !py-2" />
                  <select aria-label="Potency" value={m.potency} onChange={e => setMed(i, 'potency', e.target.value)} className="input !py-2">{['6C', '30C', '200C', '1M', '10M', 'LM1', 'Q (Mother tincture)'].map(p => <option key={p}>{p}</option>)}</select>
                  <input aria-label="Dosage" value={m.dosage} onChange={e => setMed(i, 'dosage', e.target.value)} placeholder="4 pills, twice daily" className="input !py-2" />
                  <input aria-label="Duration" value={m.duration} onChange={e => setMed(i, 'duration', e.target.value)} placeholder="3 weeks" className="input !py-2" />
                  <button type="button" disabled={meds.length === 1} onClick={() => setMeds(meds.filter((_, j) => j !== i))} aria-label="Remove medicine" className="grid h-10 w-10 place-items-center self-center rounded-full text-muted hover:bg-red-50 hover:text-red-700 disabled:opacity-30"><Trash2 className="h-4 w-4" /></button>
                </div>
              ))}
            </div>
            <button type="button" onClick={() => setMeds([...meds, { ...blankMed }])} className="mt-2 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm text-forest hover:bg-beige"><Plus className="h-4 w-4" />Add medicine</button>
          </div>
          <div><label className="label" htmlFor="rx-n">Instructions</label><textarea id="rx-n" name="notes" rows={3} className="input resize-none" defaultValue="Avoid coffee, mint and strong flavours 30 minutes before and after medicine." /></div>
          <div className="flex justify-end gap-2"><Button type="button" variant="ghost" onClick={() => setCreating(false)}>Cancel</Button><Button><Pill className="h-4 w-4" />Issue & preview</Button></div>
        </form>
      </Modal>
      {toast.node}
    </>
  )
}

/* ---------- Treatments ---------- */
export function AdminTreatments() {
  const [pub, setPub] = useState<Record<string, boolean>>(Object.fromEntries(treatments.map(t => [t.slug, true])))
  const [edit, setEdit] = useState<typeof treatments[number] | null>(null)
  const toast = useToast()
  return (
    <>
      <DashHeader title="Treatment management" text="Treatment areas shown on the website and in booking." actions={<Button size="sm" onClick={() => toast.show('New treatment area form (demo)')}><Plus className="h-4 w-4" />Add treatment</Button>} />
      <div className="card divide-y divide-charcoal/5 overflow-hidden">
        {treatments.map((t, i) => (
          <motion.div key={t.slug} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }} className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
            <div className="relative h-20 w-full shrink-0 overflow-hidden rounded-2xl sm:w-28"><img src={t.image} alt="" className="h-full w-full object-cover" /><span className="absolute left-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-ivory/90 text-forest"><TreatmentIcon name={t.icon} className="h-4 w-4" /></span></div>
            <div className="min-w-0 flex-1">
              <div className="font-serif text-xl text-forest">{t.name}</div>
              <p className="mt-1 line-clamp-1 text-sm text-muted">{t.conditions.join(' · ')}</p>
              <div className="mt-1 text-xs text-muted">{t.conditions.length} conditions listed</div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-muted">{pub[t.slug] ? 'Published' : 'Hidden'}</span>
              <Toggle size="sm" on={pub[t.slug]} onChange={v => setPub({ ...pub, [t.slug]: v })} label={`${t.name} published`} />
              <button onClick={() => setEdit(t)} className="grid h-9 w-9 place-items-center rounded-full hover:bg-beige" aria-label={`Edit ${t.name}`}><Edit3 className="h-4 w-4 text-forest" /></button>
            </div>
          </motion.div>
        ))}
      </div>
      <Modal open={!!edit} onClose={() => setEdit(null)} title={edit?.name ?? ''} wide>
        {edit && (
          <form onSubmit={e => { e.preventDefault(); setEdit(null); toast.show('Treatment updated (demo)') }} className="space-y-4">
            <div><label className="label" htmlFor="t-n">Name</label><input id="t-n" className="input" defaultValue={edit.name} /></div>
            <div><label className="label" htmlFor="t-d">Description</label><textarea id="t-d" rows={4} className="input resize-none" defaultValue={edit.description} /></div>
            <div><label className="label" htmlFor="t-c">Conditions (comma separated)</label><textarea id="t-c" rows={3} className="input resize-none" defaultValue={edit.conditions.join(', ')} /></div>
            <div className="flex justify-end gap-2"><Button type="button" variant="ghost" onClick={() => setEdit(null)}>Cancel</Button><Button>Save</Button></div>
          </form>
        )}
      </Modal>
      {toast.node}
    </>
  )
}

/* ---------- WhatsApp Automation ---------- */
const SAMPLE: Record<string, string> = { patient_name: 'Riya', appointment_date: '09 Dec 2026', appointment_time: '11:00 AM', location: 'Rajnagar Chowk OPD, Rajkot' }
const fill = (s: string) => s.replace(/\{\{(\w+)\}\}/g, (_, k) => SAMPLE[k] ?? `{{${k}}}`)

export function AdminWhatsApp() {
  const [master, setMaster] = useState(true)
  const [tpls, setTpls] = useState(waTemplates)
  const [active, setActive] = useState('reminder')
  const [timing, setTiming] = useState({ h24: true, h2: true, custom: false })
  const [custom, setCustom] = useState({ value: 6, unit: 'hours' })
  const [logTab, setLogTab] = useState<'All' | 'Delivered' | 'Pending' | 'Failed'>('All')
  const [logs, setLogs] = useState(waLogs)
  const [saving, setSaving] = useState(false)
  const toast = useToast()
  const cur = tpls.find(t => t.id === active)!
  const shownLogs = logs.filter(l => logTab === 'All' || l.status === logTab)
  const count = (s: string) => logs.filter(l => l.status === s).length
  const reminderTimes = [timing.h24 && '24 hours before', timing.h2 && '2 hours before', timing.custom && `${custom.value} ${custom.unit} before`].filter(Boolean)

  return (
    <>
      <DashHeader title="WhatsApp automation" text="Visual prototype — not connected to any WhatsApp API."
        actions={<div className={cx('flex items-center gap-3 rounded-full py-1.5 pl-4 pr-1.5 transition-colors', master ? 'bg-[#075e54] text-white' : 'bg-white ring-1 ring-charcoal/10')}><span className="text-sm">{master ? 'Automation live' : 'Automation paused'}</span><Toggle on={master} onChange={v => { setMaster(v); toast.show(v ? 'All automations resumed' : 'All automations paused') }} label="Master automation switch" /></div>} />

      {/* A. Overview */}
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {[[Send, 'Total messages', 2897, 'bg-forest text-ivory'], [CheckCheck, 'Delivered', 2822, ''], [Hourglass, 'Pending', 47 + count('Pending'), ''], [XCircle, 'Failed', 26 + count('Failed'), '']].map(([I, l, v, c], i) => {
          const Icon = I as typeof Send
          return (
            <motion.div key={l as string} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }} className={cx('rounded-3xl p-5', (c as string) || 'card')}>
              <span className={cx('grid h-10 w-10 place-items-center rounded-xl', i === 0 ? 'bg-ivory/10' : i === 3 ? 'bg-red-50 text-red-700' : i === 2 ? 'bg-gold/15 text-[#8a6d35]' : 'bg-[#25D366]/15 text-[#128C7E]')}><Icon className="h-5 w-5" /></span>
              <div className="mt-4 font-serif text-3xl"><Counter to={v as number} /></div>
              <div className={cx('text-xs', i === 0 ? 'text-ivory/60' : 'text-muted')}>{l as string} · this month</div>
            </motion.div>
          )
        })}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.1fr_1fr]">
        {/* B. Automation settings */}
        <Panel title="Automation settings">
          <div className={cx('divide-y divide-charcoal/5 transition-opacity', !master && 'pointer-events-none opacity-45')}>
            {tpls.map(t => (
              <div key={t.id} className="flex items-center gap-4 py-3.5">
                <span className={cx('h-2 w-2 shrink-0 rounded-full', master && t.enabled ? 'animate-pulse bg-[#25D366]' : 'bg-charcoal/20')} />
                <button onClick={() => setActive(t.id)} className="min-w-0 flex-1 text-left"><div className={cx('text-sm font-medium', active === t.id ? 'text-brand' : 'text-forest')}>{t.name}</div><div className="truncate text-xs text-muted">{t.trigger} · {t.sent.toLocaleString('en-IN')} sent</div></button>
                <Toggle on={t.enabled} onChange={v => { setTpls(tpls.map(x => x.id === t.id ? { ...x, enabled: v } : x)); toast.show(`${t.name} ${v ? 'enabled' : 'disabled'}`) }} label={t.name} />
              </div>
            ))}
          </div>
        </Panel>

        {/* C. Reminder scheduling */}
        <Panel title="Reminder scheduling">
          <p className="-mt-2 mb-4 text-sm text-muted">When should appointment reminders go out?</p>
          <div className={cx('space-y-3', !master && 'pointer-events-none opacity-45')}>
            {([['h24', '24 hours before appointment', CalendarClock], ['h2', '2 hours before appointment', Clock]] as const).map(([k, l, I]) => (
              <label key={k} className={cx('flex cursor-pointer items-center gap-4 rounded-2xl p-4 ring-1 transition', timing[k] ? 'bg-forest/5 ring-forest' : 'ring-charcoal/10')}>
                <I className="h-5 w-5 text-sage" /><span className="flex-1 text-sm text-forest">{l}</span>
                <Toggle size="sm" on={timing[k]} onChange={v => setTiming({ ...timing, [k]: v })} label={l} />
              </label>
            ))}
            <div className={cx('rounded-2xl p-4 ring-1 transition', timing.custom ? 'bg-forest/5 ring-forest' : 'ring-charcoal/10')}>
              <div className="flex items-center gap-4"><Bell className="h-5 w-5 text-sage" /><span className="flex-1 text-sm text-forest">Custom reminder timing</span><Toggle size="sm" on={timing.custom} onChange={v => setTiming({ ...timing, custom: v })} label="Custom reminder" /></div>
              <AnimatePresence>
                {timing.custom && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    <div className="mt-3 flex items-center gap-2 pl-9">
                      <input type="number" min={1} max={72} value={custom.value} onChange={e => setCustom({ ...custom, value: Math.max(1, +e.target.value || 1) })} aria-label="Custom value" className="input !w-20 !py-2" />
                      <select value={custom.unit} onChange={e => setCustom({ ...custom, unit: e.target.value })} aria-label="Custom unit" className="input !w-32 !py-2"><option>minutes</option><option>hours</option><option>days</option></select>
                      <span className="text-sm text-muted">before</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
          <div className="mt-4 rounded-2xl bg-ivory p-3 text-xs text-forest">{reminderTimes.length ? `Reminders send ${reminderTimes.join(', ')}.` : 'No reminder timing selected.'}</div>
          <div className="mt-4 flex justify-end"><Button size="sm" disabled={saving} onClick={() => { setSaving(true); setTimeout(() => { setSaving(false); toast.show('Schedule saved') }, 700) }}>{saving && <Loader2 className="h-4 w-4 animate-spin" />}Save schedule</Button></div>
        </Panel>
      </div>

      {/* D. Templates */}
      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_360px]">
        <Panel title="Message templates">
          <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
            {tpls.map(t => <button key={t.id} onClick={() => setActive(t.id)} className={cx('whitespace-nowrap rounded-full px-4 py-2 text-sm transition', active === t.id ? 'bg-forest text-ivory' : 'bg-ivory text-forest ring-1 ring-charcoal/10 hover:ring-sage')}>{t.name}</button>)}
          </div>
          <label className="label mt-5" htmlFor="tpl-body">Template body</label>
          <textarea id="tpl-body" rows={10} value={cur.body} onChange={e => setTpls(tpls.map(x => x.id === active ? { ...x, body: e.target.value } : x))} className="input resize-none font-mono text-xs leading-relaxed" />
          <div className="mt-3 flex flex-wrap items-center gap-1.5"><span className="text-xs text-muted">Variables:</span>{['{{patient_name}}', '{{appointment_date}}', '{{appointment_time}}', '{{location}}'].map(v => (
            <button key={v} type="button" onClick={() => setTpls(tpls.map(x => x.id === active ? { ...x, body: x.body + ' ' + v } : x))} className="rounded-md bg-beige/70 px-2 py-0.5 font-mono text-[11px] text-forest hover:bg-beige">{v}</button>
          ))}</div>
          <div className="mt-5 flex flex-wrap justify-end gap-2">
            <Button size="sm" variant="ghost" onClick={() => setTpls(tpls.map(x => x.id === active ? { ...x, body: waTemplates.find(w => w.id === active)!.body } : x))}>Reset</Button>
            <Button size="sm" variant="outline" onClick={() => toast.show('Test message sent to the clinic number (demo)')}><Send className="h-4 w-4" />Send test</Button>
            <Button size="sm" onClick={() => toast.show(`“${cur.name}” template saved`)}>Save template</Button>
          </div>
        </Panel>
        <div className="xl:sticky xl:top-24 xl:self-start">
          <div className="mb-3 text-center text-xs uppercase tracking-[0.2em] text-sage">Live preview · {cur.name}</div>
          <WhatsAppPreview title="VitalCare Homeopathy" messages={[fill(cur.body)]} />
        </div>
      </div>

      {/* E. Logs + delivery */}
      <div className="mt-6 grid gap-6 xl:grid-cols-[320px_1fr]">
        <Panel title="Delivery breakdown">
          <div className="flex justify-center"><Donut size={170} label="97.4%" sub="delivered" parts={[{ v: 2822, color: '#128C7E', label: 'Delivered' }, { v: 47, color: '#B89B62', label: 'Pending' }, { v: 26, color: '#dc2626', label: 'Failed' }]} /></div>
          <ul className="mt-5 space-y-2 text-sm">{[['Delivered', '#128C7E', '2,822'], ['Pending', '#B89B62', '47'], ['Failed', '#dc2626', '26']].map(([l, c, v]) => <li key={l} className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full" style={{ background: c }} /><span className="flex-1 text-forest">{l}</span><span className="text-muted">{v}</span></li>)}</ul>
        </Panel>
        <Panel title="Message logs" action={<Tabs tabs={['All', 'Delivered', 'Pending', 'Failed'] as const} value={logTab} onChange={setLogTab} />}>
          <Table head={['Patient name', 'Phone number', 'Message type', 'Date', 'Delivery status', '']} min={780}>
            {shownLogs.map(l => (
              <tr key={l.to + l.date} className="hover:bg-ivory/70">
                <td className="px-5 py-3 sm:pl-6"><div className="flex items-center gap-3"><Avatar name={l.to} size={32} /><span className="font-medium text-forest">{l.to}</span></div></td>
                <td className="px-5 py-3 text-muted">{l.phone}</td><td className="px-5 py-3 text-muted">{l.type}</td><td className="px-5 py-3 text-muted">{l.date}</td><td className="px-5 py-3"><Badge>{l.status}</Badge></td>
                <td className="px-5 py-3 text-right">{l.status === 'Failed' && <button onClick={() => { setLogs(ls => ls.map(x => x === l ? { ...x, status: 'Pending' } : x)); toast.show(`Retrying message to ${l.to}`) }} className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs text-forest hover:bg-beige"><RefreshCw className="h-3 w-3" />Retry</button>}</td>
              </tr>
            ))}
          </Table>
          {!shownLogs.length && <p className="py-10 text-center text-sm text-muted">No messages with this status.</p>}
        </Panel>
      </div>
      {toast.node}
    </>
  )
}

/* ---------- Reports ---------- */
export function AdminReports() {
  const [period, setPeriod] = useState<'30 days' | 'Quarter' | 'Year'>('Year')
  const toast = useToast()
  const slice = period === 'Year' ? 12 : period === 'Quarter' ? 3 : 1
  return (
    <>
      <DashHeader title="Reports & analytics" text="Clinic performance at a glance (demo data)." actions={<><Tabs tabs={['30 days', 'Quarter', 'Year'] as const} value={period} onChange={setPeriod} /><Button size="sm" variant="outline" onClick={() => toast.show('Report PDF prepared (demo)')}><Download className="h-4 w-4" />PDF</Button></>} />
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {[['Revenue', `₹${revenueByMonth.slice(-slice).reduce((s, r) => s + r.v, 0).toFixed(1)}L`], ['New patients', String(slice === 12 ? 488 : slice === 3 ? 138 : 46)], ['Online share', '22%'], ['Follow-up rate', '81%']].map(([l, v], i) => (
          <div key={l} className={cx('rounded-3xl p-5', i === 0 ? 'bg-forest text-ivory' : 'card')}>
            <div className={cx('text-xs', i === 0 ? 'text-ivory/60' : 'text-muted')}>{l} · {period}</div>
            <div className="mt-2 font-serif text-3xl">{v}</div>
            <div className={cx('mt-1 flex items-center gap-1 text-xs', i === 0 ? 'text-leaf' : 'text-sage')}><TrendingUp className="h-3 w-3" />vs prior period</div>
          </div>
        ))}
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Panel title="Revenue trend"><AreaChart data={revenueByMonth.slice(-Math.max(slice, 3))} format={v => `₹${v}L`} /></Panel>
        <Panel title="Patient growth"><AreaChart data={patientGrowth.slice(-Math.max(slice, 3))} format={v => v.toLocaleString('en-IN')} /></Panel>
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <Panel title="Monthly visits" className="xl:col-span-2"><BarChart height={240} data={revenueByMonth.map((r, i) => ({ label: r.m, a: Math.round(r.v * 20), b: Math.round(r.v * 55 + i * 3) }))} /></Panel>
        <Panel title="Patients by area">
          <div className="space-y-4">
            {treatments.map((t, i) => {
              const v = [26, 22, 20, 12, 11, 9][i]
              return (
                <div key={t.slug}><div className="flex justify-between text-sm"><span className="text-forest">{t.short}</span><span className="text-muted">{v}%</span></div>
                  <div className="mt-1.5 h-2 rounded-full bg-beige/60"><motion.div className="h-full rounded-full bg-gradient-to-r from-sage to-forest" initial={{ width: 0 }} whileInView={{ width: `${v * 3}%` }} viewport={{ once: true }} transition={{ duration: 1, delay: i * 0.08, ease }} /></div></div>
              )
            })}
          </div>
        </Panel>
      </div>
      {toast.node}
    </>
  )
}

/* ---------- Website content ---------- */
export function AdminContent() {
  const [tab, setTab] = useState<'Pages' | 'Blog' | 'Testimonials' | 'Media'>('Pages')
  const [publishing, setPublishing] = useState(false)
  const toast = useToast()
  return (
    <>
      <DashHeader title="Website content" text="Edit what visitors see on the VitalCare website." actions={<Button size="sm" to="/" variant="outline"><Globe className="h-4 w-4" />View site</Button>} />
      <Tabs tabs={['Pages', 'Blog', 'Testimonials', 'Media'] as const} value={tab} onChange={setTab} />
      <AnimatePresence mode="wait">
        <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="mt-6">
          {tab === 'Pages' && (
            <div className="grid gap-6 xl:grid-cols-2">
              <Panel title="Homepage hero">
                <div className="space-y-4">
                  <div><label className="label" htmlFor="h-e">Eyebrow</label><input id="h-e" className="input" defaultValue={clinic.tagline} /></div>
                  <div><label className="label" htmlFor="h-h">Headline</label><input id="h-h" className="input font-serif" defaultValue="Experience gentle, natural & effective healing." /></div>
                  <div><label className="label" htmlFor="h-s">Introduction</label><textarea id="h-s" rows={3} className="input resize-none" defaultValue={`Classical and personalised homeopathy by ${doctor.name}, ${doctor.qualification}.`} /></div>
                  <div className="grid grid-cols-2 gap-4"><div><label className="label" htmlFor="h-c1">Primary CTA</label><input id="h-c1" className="input" defaultValue="Book Appointment" /></div><div><label className="label" htmlFor="h-c2">Secondary CTA</label><input id="h-c2" className="input" defaultValue="Explore Treatments" /></div></div>
                  <div className="flex justify-end gap-2"><Button size="sm" variant="ghost" to="/">Preview</Button><Button size="sm" disabled={publishing} onClick={() => { setPublishing(true); setTimeout(() => { setPublishing(false); toast.show('Homepage published (demo)') }, 900) }}>{publishing && <Loader2 className="h-4 w-4 animate-spin" />}Publish</Button></div>
                </div>
              </Panel>
              <Panel title="Site pages">
                <div className="divide-y divide-charcoal/5">
                  {[['Home', '/'], ['About', '/about'], ['Our Doctor', '/doctor'], ['Treatments', '/treatments'], ['Success Stories', '/stories'], ['Contact', '/contact']].map(([p, to]) => (
                    <div key={p} className="flex items-center gap-3 py-3"><Layers className="h-4 w-4 text-sage" /><div className="flex-1 text-sm font-medium text-forest">{p}</div><Badge tone="Active">Live</Badge><Button size="sm" variant="ghost" to={to} className="!px-3"><Eye className="h-4 w-4" /></Button></div>
                  ))}
                </div>
              </Panel>
            </div>
          )}
          {tab === 'Blog' && (
            <Panel title={`${articles.length} articles`} action={<Button size="sm" onClick={() => toast.show('Article editor opened (demo)')}><Plus className="h-4 w-4" />New article</Button>}>
              <div className="divide-y divide-charcoal/5">{articles.map(a => (
                <div key={a.slug} className="flex items-center gap-4 py-3"><img src={a.image} alt="" className="h-14 w-20 rounded-xl object-cover" /><div className="min-w-0 flex-1"><div className="truncate font-medium text-forest">{a.title}</div><div className="text-xs text-muted">{a.category} · {a.date}</div></div><Badge tone="Demo">Demo</Badge><Button size="sm" variant="ghost" to={`/blog/${a.slug}`} className="!px-3"><Eye className="h-4 w-4" /></Button></div>
              ))}</div>
            </Panel>
          )}
          {tab === 'Testimonials' && (
            <div className="space-y-6">
              <Panel title="Video testimonials (from the clinic)"><div className="grid grid-cols-2 gap-3 sm:grid-cols-4">{videoTestimonials.map(v => <div key={v.poster} className="overflow-hidden rounded-2xl"><img src={v.poster} alt={v.title} className="aspect-[9/14] w-full object-cover" /><div className="bg-ivory p-2 text-xs text-forest">{v.title}</div></div>)}</div></Panel>
              <Panel title="Written testimonials" action={<Badge tone="Demo">Placeholder content</Badge>}>
                <div className="grid gap-4 md:grid-cols-2">{testimonials.map((t, i) => (
                  <div key={t.name} className="rounded-2xl bg-ivory p-4"><div className="flex items-center gap-3"><Avatar name={t.name} size={36} /><div className="flex-1 text-sm font-medium text-forest">{t.name}</div><Toggle size="sm" on={i !== 3} onChange={v => toast.show(v ? 'Shown on website' : 'Hidden from website')} label="Show on website" /></div><p className="mt-3 line-clamp-3 text-sm text-muted">“{t.quote}”</p></div>
                ))}</div>
              </Panel>
            </div>
          )}
          {tab === 'Media' && (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              <button onClick={() => toast.show('Upload dialog (demo)')} className="grid aspect-square place-items-center rounded-3xl border-2 border-dashed border-charcoal/15 text-muted transition hover:border-sage hover:text-forest"><div className="text-center"><Upload className="mx-auto h-6 w-6" /><div className="mt-2 text-xs">Upload</div></div></button>
              {[clinic.logo, doctor.photo, '/clinic/remedies.jpg', ...videoTestimonials.map(v => v.poster), ...treatments.slice(0, 3).map(t => t.image)].map((src, i) => (
                <div key={i} className="group relative aspect-square overflow-hidden rounded-3xl bg-white ring-1 ring-charcoal/5"><img src={src} alt="" className={cx('h-full w-full transition duration-500 group-hover:scale-105', i === 0 ? 'object-contain p-4' : 'object-cover')} /><div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-charcoal/70 to-transparent p-3 opacity-0 transition group-hover:opacity-100"><ImageIcon className="h-4 w-4 text-ivory" /><button onClick={() => toast.show('Delete is disabled in the demo')} aria-label="Delete"><Trash2 className="h-4 w-4 text-ivory" /></button></div></div>
              ))}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
      {toast.node}
    </>
  )
}

/* ---------- Settings ---------- */
export function AdminSettings() {
  const sections = [{ k: 'Clinic', icon: Building2 }, { k: 'OPD timings', icon: Clock }, { k: 'Team & roles', icon: Users }, { k: 'Notifications', icon: Bell }, { k: 'Branding', icon: Palette }, { k: 'Security', icon: Shield }] as const
  const [sec, setSec] = useState<typeof sections[number]['k']>('Clinic')
  const [n, setN] = useState({ email: true, wa: true, daily: true, fail: true })
  const [sec2fa, setSec2fa] = useState({ tfa: true, timeout: true, alerts: false })
  const toast = useToast()
  const save = (e: React.FormEvent) => { e.preventDefault(); toast.show('Settings saved (demo)') }
  return (
    <>
      <DashHeader title="Settings" />
      <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
        <nav className="card no-scrollbar flex h-fit gap-1 overflow-x-auto p-2 lg:flex-col" aria-label="Settings sections">
          {sections.map(s => (
            <button key={s.k} onClick={() => setSec(s.k)} className={cx('relative flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition', sec === s.k ? 'text-ivory' : 'text-charcoal/70 hover:bg-ivory')}>
              {sec === s.k && <motion.span layoutId="settings-nav" className="absolute inset-0 rounded-xl bg-forest" />}
              <s.icon className="relative h-4 w-4" /><span className="relative whitespace-nowrap">{s.k}</span>
            </button>
          ))}
        </nav>
        <AnimatePresence mode="wait">
          <motion.div key={sec} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            {sec === 'Clinic' && (
              <Panel title="Clinic information">
                <form onSubmit={save} className="grid gap-4 sm:grid-cols-2">
                  {[['Clinic name', clinic.name], ['Doctor', `${doctor.name}, ${doctor.qualification}`], ['Phone / WhatsApp', clinic.phone], ['Email', clinic.email]].map(([l, v]) => <div key={l}><label className="label" htmlFor={`s-${l}`}>{l}</label><input id={`s-${l}`} className="input" defaultValue={v} /></div>)}
                  <div className="sm:col-span-2"><label className="label" htmlFor="s-ig">Instagram</label><input id="s-ig" className="input" defaultValue={clinic.instagram} /></div>
                  <div className="flex justify-end sm:col-span-2"><Button>Save changes</Button></div>
                </form>
              </Panel>
            )}
            {sec === 'OPD timings' && (
              <Panel title="OPD locations & timings">
                <form onSubmit={save} className="space-y-4">
                  {opds.map(o => (
                    <div key={o.id} className="grid gap-3 rounded-2xl bg-ivory p-4 sm:grid-cols-2">
                      <div className="sm:col-span-2 font-serif text-lg text-forest">{o.name}</div>
                      <div className="sm:col-span-2"><label className="label" htmlFor={`o-a-${o.id}`}>Address</label><input id={`o-a-${o.id}`} className="input" defaultValue={o.address} /></div>
                      <div><label className="label" htmlFor={`o-d-${o.id}`}>Days</label><input id={`o-d-${o.id}`} className="input" defaultValue={o.days} /></div>
                      <div><label className="label" htmlFor={`o-h-${o.id}`}>Hours</label><input id={`o-h-${o.id}`} className="input" defaultValue={o.hours.join(' · ')} /></div>
                    </div>
                  ))}
                  <div className="flex justify-end"><Button>Save timings</Button></div>
                </form>
              </Panel>
            )}
            {sec === 'Team & roles' && (
              <Panel title="Team members" action={<Button size="sm" onClick={() => toast.show('Invite sent (demo)')}><Plus className="h-4 w-4" />Invite</Button>}>
                <div className="divide-y divide-charcoal/5">{[[doctor.name, 'Doctor'], ['Clinic Admin (demo)', 'Admin'], ['Reception (demo)', 'Reception']].map(([nm, r]) => (
                  <div key={nm} className="flex items-center gap-3 py-3"><Avatar name={nm} size={36} /><div className="flex-1 text-sm font-medium text-forest">{nm}</div><select defaultValue={r} aria-label={`${nm} role`} className="rounded-full border border-charcoal/10 bg-white px-3 py-1.5 text-xs"><option>Admin</option><option>Doctor</option><option>Reception</option></select></div>
                ))}</div>
              </Panel>
            )}
            {sec === 'Notifications' && (
              <Panel title="Staff notifications">
                <div className="divide-y divide-charcoal/5">
                  {([['email', 'Email alert for new bookings'], ['wa', 'WhatsApp alert to the doctor for new bookings'], ['daily', 'Daily schedule summary at 9 AM'], ['fail', 'Alert on failed WhatsApp delivery']] as const).map(([k, l]) => (
                    <div key={k} className="flex items-center justify-between gap-4 py-4"><span className="text-sm text-forest">{l}</span><Toggle on={n[k]} onChange={v => setN({ ...n, [k]: v })} label={l} /></div>
                  ))}
                </div>
              </Panel>
            )}
            {sec === 'Branding' && (
              <Panel title="Brand">
                <img src={clinic.logo} alt="VitalCare logo" className="h-12" />
                <div className="mt-6 grid grid-cols-4 gap-3 sm:grid-cols-8">{[['Sage', '#718B73'], ['Forest', '#254C3A'], ['Leaf', '#95A800'], ['Brand', '#3E6913'], ['Ivory', '#FAF9F4'], ['Beige', '#E8E1D3'], ['White', '#FFFFFF'], ['Charcoal', '#252B27']].map(([nm, c]) => <div key={nm}><div className="aspect-square rounded-2xl ring-1 ring-charcoal/10" style={{ background: c }} /><div className="mt-2 text-xs text-forest">{nm}</div><div className="font-mono text-[10px] text-muted">{c}</div></div>)}</div>
                <div className="mt-8 grid gap-4 sm:grid-cols-2"><div className="rounded-2xl bg-ivory p-5"><div className="text-xs text-muted">Headings</div><div className="mt-1 font-serif text-3xl text-forest">Playfair Display</div></div><div className="rounded-2xl bg-ivory p-5"><div className="text-xs text-muted">Body</div><div className="mt-1 text-2xl text-forest">DM Sans</div></div></div>
              </Panel>
            )}
            {sec === 'Security' && (
              <Panel title="Security">
                <div className="divide-y divide-charcoal/5">
                  {([['tfa', Lock, 'Two-factor authentication', 'Required for admin accounts'], ['timeout', Shield, 'Session timeout', 'Sign out after 30 minutes idle'], ['alerts', AlertTriangle, 'Login alerts', 'Notify on new device sign-in']] as const).map(([k, I, t, d]) => (
                    <div key={k} className="flex items-center gap-4 py-4"><I className="h-5 w-5 text-sage" /><div className="flex-1"><div className="text-sm font-medium text-forest">{t}</div><div className="text-xs text-muted">{d}</div></div><Toggle on={sec2fa[k]} onChange={v => setSec2fa({ ...sec2fa, [k]: v })} label={t} /></div>
                  ))}
                </div>
              </Panel>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
      {toast.node}
    </>
  )
}


import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import {
  AlertTriangle, Bell, Building2, CalendarCheck, CheckCheck, Clock, CreditCard, Download, Edit3, Eye, Globe, Image as ImageIcon, Layers, Lock,
  MessageCircle, MoreHorizontal, Palette, Pill, Plus, RefreshCw, Send, Shield, Trash2, TrendingUp, Upload, Users, XCircle,
} from 'lucide-react'
import { DashHeader } from '../../layouts/DashboardShell'
import { AreaChart, BarChart, Donut } from '../../components/charts'
import { Avatar, Badge, Button, Counter, Modal, Stars, Tabs, Toggle, cx, ease, fmtDate, useToast } from '../../components/ui'
import { WhatsAppPreview } from '../../components/WhatsAppPreview'
import { articles, doctors, patientGrowth, prescriptions, revenueByMonth, testimonials, treatments, waLogs, waTemplates } from '../../data/mock'
import { Panel, SearchInput, Table } from './AdminCore'

/* ---------- Doctors ---------- */
export function AdminDoctors() {
  const [avail, setAvail] = useState<Record<string, boolean>>(Object.fromEntries(doctors.map(d => [d.slug, true])))
  const [edit, setEdit] = useState<typeof doctors[number] | null>(null)
  const toast = useToast()
  return (
    <>
      <DashHeader title="Doctor management" text={`${doctors.length} practising doctors`} actions={<Button size="sm" onClick={() => setEdit(doctors[0])}><Plus className="h-4 w-4" />Add doctor</Button>} />
      <div className="grid gap-5 md:grid-cols-2 2xl:grid-cols-4">
        {doctors.map((d, i) => (
          <motion.div key={d.slug} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06, ease }} className="card overflow-hidden">
            <div className="relative h-48"><img src={d.photo} alt="" className="h-full w-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-forest-deep/80 to-transparent" />
              <span className={cx('absolute left-4 top-4 rounded-full px-2.5 py-1 text-[11px] backdrop-blur', avail[d.slug] ? 'bg-sage-light/90 text-forest' : 'bg-charcoal/60 text-ivory')}>{avail[d.slug] ? '● Available' : 'On leave'}</span>
              <div className="absolute bottom-4 left-4 text-ivory"><div className="font-serif text-xl">{d.name}</div><div className="text-xs text-ivory/70">{d.specialty}</div></div>
            </div>
            <div className="p-5">
              <div className="grid grid-cols-3 gap-2 text-center">
                {[[d.experience, 'Years'], [`${(d.patients / 1000).toFixed(1)}k`, 'Patients'], [d.rating, 'Rating']].map(([v, l]) => <div key={l as string} className="rounded-xl bg-ivory py-2"><div className="font-serif text-lg text-forest">{v}</div><div className="text-[10px] text-muted">{l}</div></div>)}
              </div>
              <div className="mt-4 flex flex-wrap gap-1">{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => <span key={day} className={cx('rounded-md px-2 py-1 text-[11px]', d.days.includes(day) ? 'bg-forest text-ivory' : 'bg-beige/50 text-muted')}>{day}</span>)}</div>
              <div className="mt-5 flex items-center justify-between border-t border-charcoal/5 pt-4">
                <label className="flex items-center gap-2 text-xs text-muted"><Toggle size="sm" on={avail[d.slug]} onChange={v => setAvail({ ...avail, [d.slug]: v })} label="Availability" />Accepting bookings</label>
                <button onClick={() => setEdit(d)} className="grid h-8 w-8 place-items-center rounded-full hover:bg-beige" aria-label="Edit"><Edit3 className="h-4 w-4 text-forest" /></button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      <Modal open={!!edit} onClose={() => setEdit(null)} title="Doctor profile" wide>
        {edit && (
          <form onSubmit={e => { e.preventDefault(); setEdit(null); toast.show('Doctor profile saved') }} className="grid gap-4 sm:grid-cols-2">
            <div className="flex items-center gap-4 sm:col-span-2"><img src={edit.photo} alt="" className="h-16 w-16 rounded-2xl object-cover" /><Button type="button" size="sm" variant="outline"><Upload className="h-4 w-4" />Upload photo</Button></div>
            <div><label className="label">Name</label><input className="input" defaultValue={edit.name} /></div>
            <div><label className="label">Title</label><input className="input" defaultValue={edit.title} /></div>
            <div><label className="label">Specialty</label><input className="input" defaultValue={edit.specialty} /></div>
            <div><label className="label">Experience (years)</label><input type="number" className="input" defaultValue={edit.experience} /></div>
            <div className="sm:col-span-2"><label className="label">Biography</label><textarea rows={4} className="input resize-none" defaultValue={edit.bio} /></div>
            <div className="flex justify-end gap-2 sm:col-span-2"><Button type="button" variant="ghost" onClick={() => setEdit(null)}>Cancel</Button><Button>Save</Button></div>
          </form>
        )}
      </Modal>
      {toast.node}
    </>
  )
}

/* ---------- Prescriptions ---------- */
export function AdminPrescriptions() {
  const [q, setQ] = useState('')
  const [modal, setModal] = useState(false)
  const toast = useToast()
  const list = prescriptions.filter(r => (r.patient + r.remedy + r.id).toLowerCase().includes(q.toLowerCase()))
  return (
    <>
      <DashHeader title="Prescription management" text="All remedies prescribed across the clinic." actions={<Button size="sm" onClick={() => setModal(true)}><Plus className="h-4 w-4" />New prescription</Button>} />
      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[['Issued this month', 186], ['Active', 412], ['Avg. per patient', 3.4], ['Refill requests', 9]].map(([l, v], i) => <div key={l as string} className={cx('rounded-3xl p-5', i === 0 ? 'bg-forest text-ivory' : 'card')}><div className={cx('text-xs', i === 0 ? 'text-ivory/60' : 'text-muted')}>{l}</div><div className="mt-2 font-serif text-3xl">{v}</div></div>)}
      </div>
      <Panel title="Recent prescriptions" action={<SearchInput value={q} onChange={setQ} placeholder="Search patient or remedy" />}>
        <Table head={['Rx ID', 'Patient', 'Remedy', 'Dosage', 'Duration', 'Doctor', 'Date', 'Status']}>
          {list.map(r => (
            <tr key={r.id} className="hover:bg-ivory/70">
              <td className="px-5 py-3 text-muted sm:pl-6">{r.id}</td><td className="px-5 py-3 font-medium text-forest">{r.patient}</td>
              <td className="px-5 py-3"><span className="font-serif text-forest">{r.remedy}</span> <span className="text-sage">{r.potency}</span></td>
              <td className="px-5 py-3 text-muted">{r.dosage}</td><td className="px-5 py-3 text-muted">{r.duration}</td><td className="px-5 py-3 text-muted">{r.doctor}</td>
              <td className="px-5 py-3 text-muted">{fmtDate(r.date)}</td><td className="px-5 py-3"><Badge>{r.status}</Badge></td>
            </tr>
          ))}
        </Table>
      </Panel>
      <Modal open={modal} onClose={() => setModal(false)} title="New prescription" wide>
        <form onSubmit={e => { e.preventDefault(); setModal(false); toast.show('Prescription issued · patient notified on WhatsApp') }} className="grid gap-4 sm:grid-cols-2">
          <div><label className="label">Patient</label><input className="input" defaultValue="Priya Sharma" /></div>
          <div><label className="label">Doctor</label><select className="input">{doctors.map(d => <option key={d.slug}>{d.name}</option>)}</select></div>
          <div><label className="label">Remedy</label><input className="input" placeholder="e.g. Sulphur" /></div>
          <div><label className="label">Potency</label><select className="input">{['6C', '30C', '200C', '1M', '10M', 'LM1'].map(p => <option key={p}>{p}</option>)}</select></div>
          <div><label className="label">Dosage</label><input className="input" placeholder="4 pills, twice daily" /></div>
          <div><label className="label">Duration</label><input className="input" placeholder="3 weeks" /></div>
          <div className="sm:col-span-2"><label className="label">Instructions</label><textarea rows={3} className="input resize-none" /></div>
          <div className="flex justify-end gap-2 sm:col-span-2"><Button type="button" variant="ghost" onClick={() => setModal(false)}>Cancel</Button><Button><Pill className="h-4 w-4" />Issue prescription</Button></div>
        </form>
      </Modal>
      {toast.node}
    </>
  )
}

/* ---------- Treatments ---------- */
export function AdminTreatments() {
  const [pub, setPub] = useState<Record<string, boolean>>(Object.fromEntries(treatments.map(t => [t.slug, true])))
  return (
    <>
      <DashHeader title="Treatment management" text="Programmes shown on the website and used in booking." actions={<Button size="sm"><Plus className="h-4 w-4" />Add treatment</Button>} />
      <div className="card divide-y divide-charcoal/5 overflow-hidden">
        {treatments.map((t, i) => (
          <motion.div key={t.slug} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }} className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
            <img src={t.image} alt="" className="h-20 w-full rounded-2xl object-cover sm:w-28" />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2"><span className="font-serif text-xl text-forest">{t.name}</span><span className="rounded-full bg-beige/70 px-2 py-0.5 text-[11px] text-forest">{t.category}</span></div>
              <p className="mt-1 line-clamp-1 text-sm text-muted">{t.description}</p>
              <div className="mt-2 flex gap-4 text-xs text-muted"><span>{t.duration}</span><span>{t.conditions.length} conditions</span><span>{[412, 318, 264, 201, 176, 148][i]} patients</span></div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-muted">{pub[t.slug] ? 'Published' : 'Hidden'}</span>
              <Toggle size="sm" on={pub[t.slug]} onChange={v => setPub({ ...pub, [t.slug]: v })} label="Published" />
              <button className="grid h-9 w-9 place-items-center rounded-full hover:bg-beige" aria-label="Edit"><Edit3 className="h-4 w-4 text-forest" /></button>
            </div>
          </motion.div>
        ))}
      </div>
    </>
  )
}

/* ---------- WhatsApp Automation ---------- */
export function AdminWhatsApp() {
  const [master, setMaster] = useState(true)
  const [tpls, setTpls] = useState(waTemplates)
  const [active, setActive] = useState(waTemplates[0].id)
  const [logTab, setLogTab] = useState<'All' | 'Read' | 'Delivered' | 'Failed'>('All')
  const toast = useToast()
  const cur = tpls.find(t => t.id === active)!
  const fill = (s: string) => s.replace('{{name}}', 'Priya').replace('{{doctor}}', 'Dr. Ananya Mehra').replace('{{time}}', '11:00 AM').replace('{{date}}', 'Dec 09').replace('{{remedy}}', 'Sulphur').replace('{{potency}}', '200C')
  const logs = waLogs.filter(l => logTab === 'All' || l.status === logTab)

  return (
    <>
      <DashHeader title="WhatsApp automation" text="Automated reminders sent through the WhatsApp Business API (UI prototype)."
        actions={<div className={cx('flex items-center gap-3 rounded-full py-1.5 pl-4 pr-1.5 transition-colors', master ? 'bg-[#075e54] text-white' : 'bg-white ring-1 ring-charcoal/10')}><span className="text-sm">{master ? 'Automation live' : 'Automation paused'}</span><Toggle on={master} onChange={setMaster} label="Master automation" /></div>} />

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {[[Send, 'Messages sent', 5042, '+18%'], [CheckCheck, 'Delivery rate', 97.8, '%'], [Eye, 'Read rate', 84.2, '%'], [CalendarCheck, 'Confirmations', 1126, 'via reply']].map(([I, l, v, s], i) => {
          const Icon = I as typeof Send
          return (
            <motion.div key={l as string} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }} className="card p-5">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#25D366]/15 text-[#128C7E]"><Icon className="h-5 w-5" /></span>
              <div className="mt-4 font-serif text-3xl text-forest"><Counter to={v as number} decimals={(v as number) % 1 ? 1 : 0} suffix={s === '%' ? '%' : ''} /></div>
              <div className="text-xs text-muted">{l as string}{s !== '%' && <span className="ml-1 text-sage">{s as string}</span>}</div>
            </motion.div>
          )
        })}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        {[['Appointment reminders', 'appt_reminder', 'Next batch: Today 6:00 PM · 42 patients', 78], ['Follow-up reminders', 'followup', 'Next batch: Tomorrow 8:30 AM · 19 patients', 54]].map(([t, id, next, pct]) => {
          const tp = tpls.find(x => x.id === id)!
          const on = master && tp.enabled
          return (
            <div key={id as string} className="card p-6">
              <div className="flex items-start justify-between gap-4">
                <div><div className="flex items-center gap-2"><span className={cx('h-2 w-2 rounded-full', on ? 'animate-pulse bg-[#25D366]' : 'bg-charcoal/25')} /><h3 className="font-serif text-xl text-forest">{t as string}</h3></div><p className="mt-1 text-xs text-muted">{tp.trigger}</p></div>
                <Toggle on={tp.enabled} onChange={v => setTpls(tpls.map(x => x.id === id ? { ...x, enabled: v } : x))} label={t as string} />
              </div>
              <div className="mt-5 flex items-center gap-2 rounded-2xl bg-ivory p-3 text-sm text-forest"><Clock className="h-4 w-4 text-sage" />{on ? next : 'Paused — no messages will be sent'}</div>
              <div className="mt-4"><div className="flex justify-between text-xs text-muted"><span>Today’s queue processed</span><span>{pct}%</span></div><div className="mt-1.5 h-1.5 rounded-full bg-beige/60"><motion.div className="h-full rounded-full bg-[#25D366]" initial={{ width: 0 }} animate={{ width: on ? `${pct}%` : '0%' }} transition={{ duration: 1, ease }} /></div></div>
            </div>
          )
        })}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_360px]">
        <Panel title="Message templates" action={<Button size="sm" variant="outline"><Plus className="h-4 w-4" />New template</Button>}>
          <div className="space-y-2">
            {tpls.map(t => (
              <button key={t.id} onClick={() => setActive(t.id)} className={cx('flex w-full items-center gap-4 rounded-2xl p-4 text-left transition', active === t.id ? 'bg-forest/5 ring-2 ring-forest' : 'ring-1 ring-charcoal/5 hover:ring-sage')}>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#25D366]/15 text-[#128C7E]"><MessageCircle className="h-5 w-5" /></span>
                <div className="min-w-0 flex-1"><div className="font-medium text-forest">{t.name}</div><div className="truncate text-xs text-muted">{t.trigger} · {t.sent.toLocaleString('en-IN')} sent</div></div>
                <span className={cx('rounded-full px-2 py-0.5 text-[11px]', t.enabled ? 'bg-sage/15 text-forest' : 'bg-beige text-muted')}>{t.enabled ? 'Active' : 'Off'}</span>
              </button>
            ))}
          </div>
          <div className="mt-5">
            <label className="label" htmlFor="tpl-body">Template body · {cur.name}</label>
            <textarea id="tpl-body" rows={6} value={cur.body} onChange={e => setTpls(tpls.map(x => x.id === active ? { ...x, body: e.target.value } : x))} className="input resize-none font-mono text-xs leading-relaxed" />
            <div className="mt-2 flex flex-wrap gap-1.5">{['{{name}}', '{{doctor}}', '{{time}}', '{{date}}', '{{remedy}}'].map(v => <span key={v} className="rounded-md bg-beige/70 px-2 py-0.5 font-mono text-[11px] text-forest">{v}</span>)}</div>
            <div className="mt-4 flex justify-end gap-2"><Button size="sm" variant="ghost" onClick={() => toast.show('Test message sent to +91 98200 •••00')}>Send test</Button><Button size="sm" onClick={() => toast.show('Template saved')}>Save template</Button></div>
          </div>
        </Panel>
        <div className="xl:sticky xl:top-24 xl:self-start">
          <div className="mb-3 text-center text-xs uppercase tracking-[0.2em] text-sage">Template preview</div>
          <WhatsAppPreview messages={[fill(cur.body)]} />
        </div>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[360px_1fr]">
        <Panel title="Delivery statistics">
          <div className="flex justify-center"><Donut size={170} label="97.8%" sub="delivered" parts={[{ v: 84, color: '#128C7E', label: 'Read' }, { v: 13.8, color: '#25D366', label: 'Delivered' }, { v: 2.2, color: '#dc2626', label: 'Failed' }]} /></div>
          <ul className="mt-5 space-y-2 text-sm">{[['Read', '#128C7E', '84.0%'], ['Delivered, unread', '#25D366', '13.8%'], ['Failed', '#dc2626', '2.2%']].map(([l, c, v]) => <li key={l} className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full" style={{ background: c }} /><span className="flex-1 text-forest">{l}</span><span className="text-muted">{v}</span></li>)}</ul>
        </Panel>
        <Panel title="Recent notification logs" action={<Tabs tabs={['All', 'Read', 'Delivered', 'Failed'] as const} value={logTab} onChange={setLogTab} />}>
          <Table head={['Recipient', 'Template', 'Sent', 'Status', '']}>
            {logs.map((l, i) => (
              <tr key={i} className="hover:bg-ivory/70">
                <td className="px-5 py-3 sm:pl-6"><div className="flex items-center gap-3"><Avatar name={l.to} size={32} /><div><div className="font-medium text-forest">{l.to}</div><div className="text-xs text-muted">{l.phone}</div></div></div></td>
                <td className="px-5 py-3 text-muted">{l.template}</td><td className="px-5 py-3 text-muted">{l.time}</td><td className="px-5 py-3"><Badge>{l.status}</Badge></td>
                <td className="px-5 py-3 text-right">{l.status === 'Failed' && <button onClick={() => toast.show(`Retrying message to ${l.to}`)} className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs text-forest hover:bg-beige"><RefreshCw className="h-3 w-3" />Retry</button>}</td>
              </tr>
            ))}
          </Table>
        </Panel>
      </div>
      {toast.node}
    </>
  )
}

/* ---------- Reports ---------- */
export function AdminReports() {
  const [period, setPeriod] = useState<'30 days' | 'Quarter' | 'Year'>('Year')
  return (
    <>
      <DashHeader title="Reports & analytics" text="Clinic performance at a glance." actions={<><Tabs tabs={['30 days', 'Quarter', 'Year'] as const} value={period} onChange={setPeriod} /><Button size="sm" variant="outline"><Download className="h-4 w-4" />PDF</Button></>} />
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {[['Revenue', '₹58.9L', '+21%'], ['New patients', '1,264', '+34%'], ['Avg. visits / patient', '5.2', '+0.4'], ['Patient satisfaction', '4.9/5', '+0.1']].map(([l, v, d], i) => (
          <div key={l} className={cx('rounded-3xl p-5', i === 0 ? 'bg-forest text-ivory' : 'card')}>
            <div className={cx('text-xs', i === 0 ? 'text-ivory/60' : 'text-muted')}>{l}</div>
            <div className="mt-2 font-serif text-3xl">{v}</div>
            <div className={cx('mt-1 flex items-center gap-1 text-xs', i === 0 ? 'text-sage-light' : 'text-sage')}><TrendingUp className="h-3 w-3" />{d} vs prior</div>
          </div>
        ))}
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Panel title="Revenue trend"><AreaChart data={revenueByMonth} format={v => `₹${v}L`} /></Panel>
        <Panel title="Patient growth"><AreaChart data={patientGrowth} format={v => v.toLocaleString('en-IN')} /></Panel>
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <Panel title="Monthly visits" className="xl:col-span-2">
          <BarChart height={240} data={revenueByMonth.map((r, i) => ({ label: r.m, a: Math.round(r.v * 18), b: Math.round(r.v * 40 + i * 6) }))} />
        </Panel>
        <Panel title="Booking sources">
          <div className="space-y-4">
            {[['Website', 42], ['WhatsApp', 28], ['Walk-in', 16], ['Phone', 9], ['Referral', 5]].map(([s, v], i) => (
              <div key={s as string}><div className="flex justify-between text-sm"><span className="text-forest">{s}</span><span className="text-muted">{v}%</span></div>
                <div className="mt-1.5 h-2 rounded-full bg-beige/60"><motion.div className="h-full rounded-full bg-gradient-to-r from-sage to-forest" initial={{ width: 0 }} whileInView={{ width: `${(v as number) * 2}%` }} viewport={{ once: true }} transition={{ duration: 1, delay: i * 0.08, ease }} /></div></div>
            ))}
          </div>
        </Panel>
      </div>
      <Panel title="Top conditions treated" className="mt-6">
        <Table head={['Condition', 'Patients', 'Avg. duration', 'Improvement rate', 'Trend']}>
          {[['Eczema & dermatitis', 412, '5.1 mo', 91], ['PCOS', 318, '6.4 mo', 87], ['Allergic rhinitis', 264, '4.2 mo', 93], ['Anxiety & insomnia', 201, '3.8 mo', 89], ['IBS', 176, '4.6 mo', 85]].map(([c, p, d, r]) => (
            <tr key={c as string}><td className="px-5 py-3 font-medium text-forest sm:pl-6">{c}</td><td className="px-5 py-3 text-muted">{p}</td><td className="px-5 py-3 text-muted">{d}</td>
              <td className="px-5 py-3"><div className="flex items-center gap-2"><div className="h-1.5 w-24 rounded-full bg-beige/60"><div className="h-full rounded-full bg-sage" style={{ width: `${r}%` }} /></div><span className="text-xs text-forest">{r}%</span></div></td>
              <td className="px-5 py-3 text-sage"><TrendingUp className="h-4 w-4" /></td></tr>
          ))}
        </Table>
      </Panel>
    </>
  )
}

/* ---------- Website content ---------- */
export function AdminContent() {
  const [tab, setTab] = useState<'Pages' | 'Journal' | 'Testimonials' | 'Media'>('Pages')
  const toast = useToast()
  return (
    <>
      <DashHeader title="Website content" text="Edit what visitors see on vitalcare.in." actions={<Button size="sm" to="/" variant="outline"><Globe className="h-4 w-4" />View site</Button>} />
      <Tabs tabs={['Pages', 'Journal', 'Testimonials', 'Media'] as const} value={tab} onChange={setTab} />
      <AnimatePresence mode="wait">
        <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="mt-6">
          {tab === 'Pages' && (
            <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
              <Panel title="Homepage hero">
                <div className="space-y-4">
                  <div><label className="label">Eyebrow</label><input className="input" defaultValue="Classical Homeopathy · Est. 2004" /></div>
                  <div><label className="label">Headline</label><input className="input font-serif" defaultValue="Gentle healing, rooted in the whole of you." /></div>
                  <div><label className="label">Subheading</label><textarea rows={3} className="input resize-none" defaultValue="Individualised remedies for chronic and everyday concerns — prescribed with patience by doctors who listen to your whole story." /></div>
                  <div className="grid grid-cols-2 gap-4"><div><label className="label">Primary CTA</label><input className="input" defaultValue="Book a Consultation" /></div><div><label className="label">Secondary CTA</label><input className="input" defaultValue="Our philosophy" /></div></div>
                  <div className="flex justify-end gap-2"><Button size="sm" variant="ghost">Preview</Button><Button size="sm" onClick={() => toast.show('Homepage updated')}>Publish</Button></div>
                </div>
              </Panel>
              <Panel title="Site pages">
                <div className="divide-y divide-charcoal/5">
                  {[['Home', 'Updated 2 days ago', true], ['About Us', 'Updated Nov 12', true], ['Treatments', 'Updated Nov 28', true], ['Doctors', 'Updated Oct 30', true], ['Contact', 'Updated Sep 18', true], ['Careers', 'Draft', false]].map(([p, u, live]) => (
                    <div key={p as string} className="flex items-center gap-3 py-3"><Layers className="h-4 w-4 text-sage" /><div className="flex-1"><div className="text-sm font-medium text-forest">{p}</div><div className="text-xs text-muted">{u}</div></div><Badge tone={live ? 'Active' : 'Pending'}>{live ? 'Live' : 'Draft'}</Badge><button className="grid h-8 w-8 place-items-center rounded-full hover:bg-beige" aria-label="Edit"><Edit3 className="h-4 w-4" /></button></div>
                  ))}
                </div>
              </Panel>
            </div>
          )}
          {tab === 'Journal' && (
            <Panel title={`${articles.length} articles`} action={<Button size="sm"><Plus className="h-4 w-4" />New article</Button>}>
              <div className="divide-y divide-charcoal/5">{articles.map((a, i) => (
                <div key={a.slug} className="flex items-center gap-4 py-3"><img src={a.image} alt="" className="h-14 w-20 rounded-xl object-cover" /><div className="min-w-0 flex-1"><div className="truncate font-medium text-forest">{a.title}</div><div className="text-xs text-muted">{a.author} · {a.date} · {[1240, 860, 2100, 640, 980, 720][i]} views</div></div><Badge tone={i === 5 ? 'Pending' : 'Active'}>{i === 5 ? 'Scheduled' : 'Published'}</Badge><button className="grid h-8 w-8 place-items-center rounded-full hover:bg-beige" aria-label="More"><MoreHorizontal className="h-4 w-4" /></button></div>
              ))}</div>
            </Panel>
          )}
          {tab === 'Testimonials' && (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{testimonials.map((t, i) => (
              <div key={t.name} className="card p-5"><div className="flex items-center gap-3"><img src={t.photo} alt="" className="h-10 w-10 rounded-full object-cover" /><div className="flex-1"><div className="text-sm font-medium text-forest">{t.name}</div><Stars /></div><Toggle size="sm" on={i !== 4} onChange={() => toast.show('Visibility updated')} label="Show on site" /></div><p className="mt-3 line-clamp-3 text-sm text-muted">“{t.quote}”</p></div>
            ))}</div>
          )}
          {tab === 'Media' && (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              <button className="grid aspect-square place-items-center rounded-3xl border-2 border-dashed border-charcoal/15 text-muted transition hover:border-sage hover:text-forest"><div className="text-center"><Upload className="mx-auto h-6 w-6" /><div className="mt-2 text-xs">Upload</div></div></button>
              {[...treatments.map(t => t.image), ...doctors.map(d => d.photo)].map((src, i) => (
                <div key={i} className="group relative aspect-square overflow-hidden rounded-3xl"><img src={src} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /><div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-charcoal/70 to-transparent p-3 opacity-0 transition group-hover:opacity-100"><ImageIcon className="h-4 w-4 text-ivory" /><Trash2 className="h-4 w-4 text-ivory" /></div></div>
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
  const sections = [
    { k: 'Clinic', icon: Building2 }, { k: 'Team & roles', icon: Users }, { k: 'Notifications', icon: Bell }, { k: 'Billing', icon: CreditCard },
    { k: 'Branding', icon: Palette }, { k: 'Security', icon: Shield },
  ] as const
  const [sec, setSec] = useState<typeof sections[number]['k']>('Clinic')
  const [n, setN] = useState({ email: true, sms: false, wa: true, daily: true, fail: true })
  const toast = useToast()
  return (
    <>
      <DashHeader title="Settings" />
      <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
        <nav className="card h-fit p-2">
          {sections.map(s => (
            <button key={s.k} onClick={() => setSec(s.k)} className={cx('relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition', sec === s.k ? 'text-ivory' : 'text-charcoal/70 hover:bg-ivory')}>
              {sec === s.k && <motion.span layoutId="settings-nav" className="absolute inset-0 rounded-xl bg-forest" />}
              <s.icon className="relative h-4 w-4" /><span className="relative">{s.k}</span>
            </button>
          ))}
        </nav>
        <AnimatePresence mode="wait">
          <motion.div key={sec} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            {sec === 'Clinic' && (
              <Panel title="Clinic information">
                <form onSubmit={e => { e.preventDefault(); toast.show('Settings saved') }} className="grid gap-4 sm:grid-cols-2">
                  {[['Clinic name', 'Vital Care Homeopathy'], ['Registration no.', 'AYUSH/MH/2004/1182'], ['Phone', '+91 20 4000 2200'], ['Email', 'care@vitalcare.in']].map(([l, v]) => <div key={l}><label className="label">{l}</label><input className="input" defaultValue={v} /></div>)}
                  <div className="sm:col-span-2"><label className="label">Address</label><input className="input" defaultValue="12 Banyan Lane, Koregaon Park, Pune 411001" /></div>
                  <div><label className="label">Opening hours</label><input className="input" defaultValue="Mon–Sat · 09:30 – 19:00" /></div>
                  <div><label className="label">Default slot length</label><select className="input"><option>30 minutes</option><option>45 minutes</option><option>60 minutes</option></select></div>
                  <div><label className="label">New consult fee (₹)</label><input className="input" defaultValue="1500" /></div>
                  <div><label className="label">Follow-up fee (₹)</label><input className="input" defaultValue="800" /></div>
                  <div className="flex justify-end sm:col-span-2"><Button>Save changes</Button></div>
                </form>
              </Panel>
            )}
            {sec === 'Team & roles' && (
              <Panel title="Team members" action={<Button size="sm"><Plus className="h-4 w-4" />Invite</Button>}>
                <div className="divide-y divide-charcoal/5">{[...doctors.map(d => [d.name, 'Doctor', d.photo]), ['Kavya Rao', 'Admin', ''], ['Sameer Joshi', 'Reception', '']].map(([nm, r, p]) => (
                  <div key={nm} className="flex items-center gap-3 py-3"><Avatar name={nm} src={p || undefined} size={36} /><div className="flex-1 text-sm font-medium text-forest">{nm}</div><select defaultValue={r} className="rounded-full border border-charcoal/10 bg-white px-3 py-1.5 text-xs"><option>Admin</option><option>Doctor</option><option>Reception</option></select></div>
                ))}</div>
              </Panel>
            )}
            {sec === 'Notifications' && (
              <Panel title="Staff notifications">
                <div className="divide-y divide-charcoal/5">
                  {([['email', 'Email alerts for new bookings'], ['sms', 'SMS alerts for cancellations'], ['wa', 'WhatsApp alerts to doctors'], ['daily', 'Daily summary at 8 AM'], ['fail', 'Alert on failed WhatsApp delivery']] as const).map(([k, l]) => (
                    <div key={k} className="flex items-center justify-between py-4"><span className="text-sm text-forest">{l}</span><Toggle on={n[k]} onChange={v => setN({ ...n, [k]: v })} label={l} /></div>
                  ))}
                </div>
              </Panel>
            )}
            {sec === 'Billing' && (
              <div className="space-y-6">
                <div className="relative overflow-hidden rounded-3xl bg-forest p-6 text-ivory"><div className="text-xs uppercase tracking-[0.2em] text-sage-light">Current plan</div><div className="mt-2 font-serif text-3xl">Premium Clinic</div><p className="mt-1 text-sm text-ivory/60">Unlimited patients · 4 doctors · WhatsApp automation</p><div className="mt-5 flex items-end gap-1"><span className="font-serif text-4xl">₹4,999</span><span className="pb-1 text-sm text-ivory/60">/ month</span></div></div>
                <Panel title="Invoices"><div className="divide-y divide-charcoal/5">{['Dec 2026', 'Nov 2026', 'Oct 2026'].map(m => <div key={m} className="flex items-center justify-between py-3 text-sm"><span className="text-forest">{m}</span><span className="text-muted">₹4,999</span><Badge tone="Completed">Paid</Badge><button className="text-sage hover:text-forest" aria-label="Download"><Download className="h-4 w-4" /></button></div>)}</div></Panel>
              </div>
            )}
            {sec === 'Branding' && (
              <Panel title="Brand palette">
                <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">{[['Sage', '#718B73'], ['Forest', '#254C3A'], ['Ivory', '#FAF9F4'], ['Beige', '#E8E1D3'], ['White', '#FFFFFF'], ['Charcoal', '#252B27']].map(([nm, c]) => <div key={nm}><div className="aspect-square rounded-2xl ring-1 ring-charcoal/10" style={{ background: c }} /><div className="mt-2 text-xs text-forest">{nm}</div><div className="font-mono text-[10px] text-muted">{c}</div></div>)}</div>
                <div className="mt-8 grid gap-4 sm:grid-cols-2"><div className="rounded-2xl bg-ivory p-5"><div className="text-xs text-muted">Headings</div><div className="mt-1 font-serif text-3xl text-forest">Playfair Display</div></div><div className="rounded-2xl bg-ivory p-5"><div className="text-xs text-muted">Body</div><div className="mt-1 text-2xl text-forest">DM Sans</div></div></div>
              </Panel>
            )}
            {sec === 'Security' && (
              <Panel title="Security">
                <div className="divide-y divide-charcoal/5">
                  {[[Lock, 'Two-factor authentication', 'Required for all admin accounts', true], [Shield, 'Session timeout', 'Sign out after 30 minutes idle', true], [AlertTriangle, 'Login alerts', 'Notify on new device sign-in', false]].map(([I, t, d, on]) => {
                    const Icon = I as typeof Lock
                    return <div key={t as string} className="flex items-center gap-4 py-4"><Icon className="h-5 w-5 text-sage" /><div className="flex-1"><div className="text-sm font-medium text-forest">{t as string}</div><div className="text-xs text-muted">{d as string}</div></div><Toggle on={on as boolean} onChange={() => toast.show('Security setting updated')} label={t as string} /></div>
                  })}
                </div>
                <div className="mt-4 flex items-center gap-3 rounded-2xl bg-red-50 p-4 text-sm text-red-700"><XCircle className="h-4 w-4" />Sign out all other sessions<Button size="sm" variant="ghost" className="ml-auto !text-red-700">Sign out</Button></div>
              </Panel>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
      {toast.node}
    </>
  )
}

import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CalendarCheck, Check, ChevronLeft, ChevronRight, Laptop, Loader2, MapPin, Sparkles } from 'lucide-react'
import { Button, cx, ease } from './ui'
import { TreatmentIcon } from './TreatmentIcon'
import { timeSlots, treatments } from '../data/mock'
import { doctor, opds } from '../data/clinic'
import { WhatsAppPreview } from './WhatsAppPreview'

const STEPS = ['Concern', 'Location', 'Date & time', 'Your details'] as const
const LOCATIONS = [
  ...opds.map(o => ({ id: o.id, name: `${o.name} OPD`, sub: o.address, days: o.days, hours: o.hours.join(' · '), dayNums: o.dayNums, online: false })),
  { id: 'online', name: 'Online consultation', sub: 'Consult from home', days: 'Timing confirmed by the clinic', hours: 'demo slots shown', dayNums: [0, 1, 2, 3, 4, 5, 6], online: true },
]

/** Multi-step appointment booking UI. Demo only — confirms locally, sends nothing. */
export default function BookingFlow({ compact = false, prefill }: { compact?: boolean; prefill?: { name: string; phone: string; email: string } }) {
  const [params] = useSearchParams()
  const [step, setStep] = useState(0)
  const [dir, setDir] = useState(1)
  const [concern, setConcern] = useState<string | null>(null)
  const [location, setLocation] = useState<string | null>(params.get('location'))
  const [month, setMonth] = useState(11)
  const [date, setDate] = useState<number | null>(null)
  const [time, setTime] = useState<string | null>(null)
  const [form, setForm] = useState(prefill ?? { name: '', phone: '', email: '' })
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)

  const loc = LOCATIONS.find(l => l.id === location)
  const emailOk = !form.email.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
  const canNext = [!!concern, !!loc, !!date && !!time, form.name.trim().length > 1 && form.phone.replace(/\D/g, '').length >= 10 && emailOk][step]
  const go = (d: number) => { setDir(d); setStep(s => s + d) }
  const year = 2026 + Math.floor(month / 12)
  const m = month % 12
  const first = new Date(year, m, 1).getDay()
  const daysIn = new Date(year, m + 1, 0).getDate()
  const monthName = new Date(year, m).toLocaleDateString('en', { month: 'long', year: 'numeric' })
  const isPast = (d: number) => year === 2026 && m === 11 && d < 4
  const closed = (d: number) => !loc?.dayNums.includes(new Date(year, m, d).getDay())
  const dateLabel = date ? new Date(year, m, date).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' }) : ''
  const confirm = () => { setLoading(true); setTimeout(() => { setLoading(false); setDone(true) }, 1100) }

  if (done) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ ease, duration: 0.7 }} className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.2 }} className="grid h-16 w-16 place-items-center rounded-full bg-leaf text-white"><Check className="h-8 w-8" /></motion.div>
          <h2 className="mt-6 text-4xl text-forest sm:text-5xl">Request received, {form.name.split(' ')[0]}.</h2>
          <p className="mt-4 text-muted">In the live site the clinic would confirm on WhatsApp. This is a demo — nothing has been sent.</p>
          <dl className="mt-8 divide-y divide-charcoal/10 rounded-3xl bg-white p-2 shadow-soft ring-1 ring-charcoal/5">
            {[['Doctor', doctor.name], ['Concern', concern], ['Location', loc?.name], ['Date', dateLabel], ['Time', time], ['Reference', 'APT-2053 (demo)']].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 px-4 py-3 text-sm"><dt className="text-muted">{k}</dt><dd className="text-right font-medium text-forest">{v}</dd></div>
            ))}
          </dl>
          <div className="mt-6 flex flex-wrap gap-3"><Button to="/portal" arrow>Go to patient portal</Button><Button variant="ghost" onClick={() => { setDone(false); setStep(0); setDate(null); setTime(null) }}>Book another</Button></div>
        </div>
        <WhatsAppPreview messages={[`Hello ${form.name.split(' ')[0]}!\n\nYour appointment at VitalCare Homeopathy Clinic is confirmed.\n\nDate: ${dateLabel}\nTime: ${time}\nLocation: ${loc?.name}\n\nThank you!`]} />
      </motion.div>
    )
  }

  return (
    <div className={cx('grid gap-8', !compact && 'lg:grid-cols-[1fr_340px]')}>
      <div className="card overflow-hidden">
        <div className="border-b border-charcoal/5 p-5 sm:p-7">
          <ol className="flex items-center gap-2 sm:gap-4" aria-label="Booking progress">
            {STEPS.map((s, i) => (
              <li key={s} className="flex flex-1 items-center gap-2 sm:gap-3" aria-current={i === step ? 'step' : undefined}>
                <span className={cx('grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs transition-all duration-500', i < step ? 'bg-leaf text-white' : i === step ? 'bg-forest text-ivory ring-4 ring-forest/10' : 'bg-beige/70 text-forest/50')}>
                  {i < step ? <Check className="h-4 w-4" /> : i + 1}
                </span>
                <span className={cx('hidden text-sm md:block', i === step ? 'text-forest' : 'text-muted')}>{s}</span>
                {i < STEPS.length - 1 && <span className="h-px flex-1 bg-charcoal/10"><motion.span className="block h-full bg-leaf" animate={{ width: i < step ? '100%' : '0%' }} transition={{ duration: 0.6 }} /></span>}
              </li>
            ))}
          </ol>
        </div>

        <div className="relative min-h-[440px] overflow-hidden p-5 sm:p-8">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div key={step} initial={{ opacity: 0, x: dir * 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: dir * -40 }} transition={{ duration: 0.45, ease }}>
              {step === 0 && (
                <>
                  <h3 className="text-2xl text-forest sm:text-3xl">What brings you to us?</h3>
                  <p className="mt-1 text-sm text-muted">Choose the closest area. You can share details later.</p>
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {[...treatments.map(t => ({ k: t.name, d: t.conditions.slice(0, 3).join(', '), icon: t.icon })), { k: 'General consultation', d: 'Not sure? Start here.', icon: '' }].map(o => (
                      <button key={o.k} aria-pressed={concern === o.k} onClick={() => setConcern(o.k)} className={cx('flex items-center gap-4 rounded-2xl p-3 text-left ring-1 transition', concern === o.k ? 'bg-forest/5 ring-2 ring-forest' : 'ring-charcoal/10 hover:ring-sage')}>
                        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-sage/15 text-forest">{o.icon ? <TreatmentIcon name={o.icon} className="h-5 w-5" /> : <Sparkles className="h-5 w-5" />}</span>
                        <div className="min-w-0 flex-1"><div className="font-medium text-forest">{o.k}</div><div className="truncate text-xs text-muted">{o.d}</div></div>
                        <span className={cx('grid h-5 w-5 shrink-0 place-items-center rounded-full ring-1', concern === o.k ? 'bg-forest text-ivory ring-forest' : 'ring-charcoal/20')}>{concern === o.k && <Check className="h-3 w-3" />}</span>
                      </button>
                    ))}
                  </div>
                </>
              )}
              {step === 1 && (
                <>
                  <h3 className="text-2xl text-forest sm:text-3xl">Where would you like to consult?</h3>
                  <p className="mt-1 text-sm text-muted">All consultations are with {doctor.name}, {doctor.qualification}.</p>
                  <div className="mt-6 grid gap-3">
                    {LOCATIONS.map(l => (
                      <button key={l.id} aria-pressed={location === l.id} onClick={() => { setLocation(l.id); setDate(null); setTime(null) }} className={cx('flex items-start gap-4 rounded-2xl p-4 text-left ring-1 transition', location === l.id ? 'bg-forest/5 ring-2 ring-forest' : 'ring-charcoal/10 hover:ring-sage')}>
                        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-sage/15 text-forest">{l.online ? <Laptop className="h-5 w-5" /> : <MapPin className="h-5 w-5" />}</span>
                        <div className="min-w-0 flex-1">
                          <div className="font-serif text-lg text-forest">{l.name}</div>
                          <div className="text-xs text-muted">{l.sub}</div>
                          <div className="mt-1.5 text-xs text-forest">{l.days} · {l.hours}</div>
                        </div>
                        <span className={cx('mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full ring-1', location === l.id ? 'bg-forest text-ivory ring-forest' : 'ring-charcoal/20')}>{location === l.id && <Check className="h-3 w-3" />}</span>
                      </button>
                    ))}
                  </div>
                </>
              )}
              {step === 2 && (
                <div className="grid gap-8 md:grid-cols-2">
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="font-serif text-xl text-forest">{monthName}</h3>
                      <div className="flex gap-1">
                        <button disabled={month <= 11} onClick={() => setMonth(month - 1)} aria-label="Previous month" className="grid h-8 w-8 place-items-center rounded-full hover:bg-beige disabled:opacity-30"><ChevronLeft className="h-4 w-4" /></button>
                        <button disabled={month >= 13} onClick={() => setMonth(month + 1)} aria-label="Next month" className="grid h-8 w-8 place-items-center rounded-full hover:bg-beige disabled:opacity-30"><ChevronRight className="h-4 w-4" /></button>
                      </div>
                    </div>
                    <div className="mt-4 grid grid-cols-7 gap-1 text-center text-[11px] text-muted">{['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => <span key={i}>{d}</span>)}</div>
                    <div className="mt-2 grid grid-cols-7 gap-1">
                      {Array.from({ length: first }).map((_, i) => <span key={'e' + i} />)}
                      {Array.from({ length: daysIn }, (_, i) => i + 1).map(d => {
                        const off = isPast(d) || closed(d)
                        return (
                          <button key={d} disabled={off} aria-pressed={date === d} onClick={() => { setDate(d); setTime(null) }} aria-label={`${d} ${monthName}${off ? ', unavailable' : ''}`}
                            className={cx('aspect-square rounded-xl text-sm transition', date === d ? 'bg-forest text-ivory' : off ? 'text-charcoal/20' : 'text-forest hover:bg-beige')}>{d}</button>
                        )
                      })}
                    </div>
                    <p className="mt-3 text-xs text-muted">{loc?.name}: {loc?.days}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-forest">{date ? dateLabel : 'Select a date to see times'}</h4>
                    {(['Morning', 'Evening'] as const).map(part => (
                      <div key={part} className="mt-4">
                        <div className="text-[11px] uppercase tracking-[0.18em] text-muted">{part}</div>
                        <div className="mt-2 grid grid-cols-4 gap-2">
                          {timeSlots.filter(t => (part === 'Morning') === (+t.slice(0, 2) < 14)).map((t, i) => (
                            <button key={t} disabled={!date || (i + (date ?? 0)) % 5 === 0} aria-pressed={time === t} onClick={() => setTime(t)}
                              className={cx('rounded-xl py-2.5 text-sm transition disabled:cursor-not-allowed disabled:opacity-25', time === t ? 'bg-forest text-ivory' : 'ring-1 ring-charcoal/10 hover:ring-sage')}>{t}</button>
                          ))}
                        </div>
                      </div>
                    ))}
                    <p className="mt-4 text-xs text-muted">Availability shown is demo data.</p>
                  </div>
                </div>
              )}
              {step === 3 && (
                <>
                  <h3 className="text-2xl text-forest sm:text-3xl">Your details</h3>
                  <p className="mt-1 text-sm text-muted">Confirmation and reminders are sent on WhatsApp.</p>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div><label className="label" htmlFor="bf-name">Full name *</label><input id="bf-name" className="input" autoComplete="name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
                    <div><label className="label" htmlFor="bf-phone">WhatsApp number *</label><input id="bf-phone" className="input" inputMode="tel" autoComplete="tel" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+91" /></div>
                    <div className="sm:col-span-2"><label className="label" htmlFor="bf-email">Email</label><input id="bf-email" type="email" autoComplete="email" className="input" aria-invalid={!emailOk} aria-describedby={emailOk ? undefined : 'bf-email-err'} value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />{!emailOk && <p id="bf-email-err" className="mt-1 text-xs text-red-700">Please enter a valid email address.</p>}</div>
                    <div className="sm:col-span-2"><label className="label" htmlFor="bf-notes">Anything we should know?</label><textarea id="bf-notes" rows={3} className="input resize-none" placeholder="Briefly describe your symptoms or history" /></div>
                    <label className="flex items-center gap-3 text-sm text-muted sm:col-span-2"><input type="checkbox" defaultChecked className="h-4 w-4 accent-[#254C3A]" />Send me WhatsApp reminders for this appointment</label>
                  </div>
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-between border-t border-charcoal/5 p-5 sm:px-8">
          <Button variant="ghost" onClick={() => go(-1)} disabled={step === 0}><ArrowLeft className="h-4 w-4" />Back</Button>
          {step < 3
            ? <Button onClick={() => go(1)} disabled={!canNext}>Continue<ArrowRight className="h-4 w-4" /></Button>
            : <Button onClick={confirm} disabled={!canNext || loading}>{loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <CalendarCheck className="h-4 w-4" />}{loading ? 'Booking…' : 'Confirm booking'}</Button>}
        </div>
      </div>

      {!compact && (
        <aside className="h-fit rounded-[28px] bg-forest p-7 text-ivory lg:sticky lg:top-28">
          <div className="flex items-center gap-3">
            <img src={doctor.photo} alt="" className="h-12 w-12 rounded-full object-cover object-[58%_47%]" />
            <div><div className="font-serif text-lg">{doctor.name}</div><div className="text-xs text-ivory/60">{doctor.qualification} · {doctor.role}</div></div>
          </div>
          <dl className="mt-7 space-y-5 border-t border-ivory/15 pt-6 text-sm">
            {[['Concern', concern], ['Location', loc?.name], ['Date', dateLabel], ['Time', time]].map(([k, v]) => (
              <div key={k as string}><dt className="text-ivory/50">{k}</dt><dd className={cx('mt-1 font-serif text-lg', !v && 'text-ivory/30')}>{v || '—'}</dd></div>
            ))}
          </dl>
          <p className="mt-8 border-t border-ivory/15 pt-6 text-xs text-ivory/50">Prefer to talk? Call +91 92653 98097.</p>
        </aside>
      )}
    </div>
  )
}

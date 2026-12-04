import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CalendarCheck, Check, ChevronLeft, ChevronRight, MapPin, Sparkles, Video } from 'lucide-react'
import { Button, Stars, cx, ease } from './ui'
import { doctors, timeSlots, treatments } from '../data/mock'
import { WhatsAppPreview } from './WhatsAppPreview'

const STEPS = ['Concern', 'Doctor', 'Date & time', 'Your details'] as const

/** Multi-step appointment booking UI. Mock only — confirms locally. */
export default function BookingFlow({ compact = false, prefill }: { compact?: boolean; prefill?: { name: string; phone: string; email: string } }) {
  const [params] = useSearchParams()
  const pre = params.get('doctor')
  const [step, setStep] = useState(0)
  const [dir, setDir] = useState(1)
  const [concern, setConcern] = useState<string | null>(null)
  const [doctor, setDoctor] = useState<string | null>(pre)
  const [month, setMonth] = useState(11)
  const [date, setDate] = useState<number | null>(null)
  const [time, setTime] = useState<string | null>(null)
  const [mode, setMode] = useState<'In-clinic' | 'Video'>('In-clinic')
  const [form, setForm] = useState(prefill ?? { name: '', phone: '', email: '' })
  const [done, setDone] = useState(false)

  const canNext = [!!concern, !!doctor, !!date && !!time, !!form.name && !!form.phone][step]
  const go = (d: number) => { setDir(d); setStep(s => s + d) }
  const doc = doctors.find(d => d.slug === doctor)
  const year = 2026 + Math.floor(month / 12)
  const m = month % 12
  const first = new Date(year, m, 1).getDay()
  const daysIn = new Date(year, m + 1, 0).getDate()
  const monthName = new Date(year, m).toLocaleDateString('en', { month: 'long', year: 'numeric' })
  const isPast = (d: number) => year === 2026 && m === 11 && d < 5
  const isSunday = (d: number) => new Date(year, m, d).getDay() === 0
  const dateLabel = date ? new Date(year, m, date).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' }) : ''

  if (done) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ ease, duration: 0.7 }} className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.2 }} className="grid h-16 w-16 place-items-center rounded-full bg-sage text-white"><Check className="h-8 w-8" /></motion.div>
          <h2 className="mt-6 text-4xl text-forest sm:text-5xl">You’re booked, {form.name.split(' ')[0]}.</h2>
          <p className="mt-4 text-muted">A confirmation has been sent to your WhatsApp. We look forward to meeting you.</p>
          <dl className="mt-8 divide-y divide-charcoal/10 rounded-3xl bg-white p-2 shadow-soft ring-1 ring-charcoal/5">
            {[['Doctor', doc?.name], ['Date', dateLabel], ['Time', time], ['Mode', mode], ['Reference', 'APT-2053']].map(([k, v]) => (
              <div key={k} className="flex justify-between px-4 py-3 text-sm"><dt className="text-muted">{k}</dt><dd className="font-medium text-forest">{v}</dd></div>
            ))}
          </dl>
          <div className="mt-6 flex flex-wrap gap-3"><Button to="/portal" arrow>Go to patient portal</Button><Button variant="ghost" onClick={() => { setDone(false); setStep(0); setDate(null); setTime(null) }}>Book another</Button></div>
        </div>
        <WhatsAppPreview messages={[`Hello ${form.name.split(' ')[0]} 🌿\nYour appointment with ${doc?.name} is confirmed for ${dateLabel} at ${time}.\n\nRef: APT-2053\nReply 2 to reschedule.\n— Vital Care Homeopathy`]} />
      </motion.div>
    )
  }

  return (
    <div className={cx('grid gap-8', !compact && 'lg:grid-cols-[1fr_340px]')}>
      <div className="card overflow-hidden">
        {/* progress */}
        <div className="border-b border-charcoal/5 p-5 sm:p-7">
          <div className="flex items-center gap-2 sm:gap-4">
            {STEPS.map((s, i) => (
              <div key={s} className="flex flex-1 items-center gap-2 sm:gap-3">
                <span className={cx('grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs transition-all duration-500', i < step ? 'bg-sage text-white' : i === step ? 'bg-forest text-ivory ring-4 ring-forest/10' : 'bg-beige/70 text-forest/50')}>
                  {i < step ? <Check className="h-4 w-4" /> : i + 1}
                </span>
                <span className={cx('hidden text-sm md:block', i === step ? 'text-forest' : 'text-muted')}>{s}</span>
                {i < STEPS.length - 1 && <span className="h-px flex-1 bg-charcoal/10"><motion.span className="block h-full bg-sage" animate={{ width: i < step ? '100%' : '0%' }} transition={{ duration: 0.6 }} /></span>}
              </div>
            ))}
          </div>
        </div>

        <div className="relative min-h-[440px] overflow-hidden p-5 sm:p-8">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div key={step} custom={dir} initial={{ opacity: 0, x: dir * 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: dir * -40 }} transition={{ duration: 0.45, ease }}>
              {step === 0 && (
                <>
                  <h3 className="text-2xl text-forest sm:text-3xl">What brings you to us?</h3>
                  <p className="mt-1 text-sm text-muted">Choose the area closest to your concern. You can share details later.</p>
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {[...treatments.map(t => ({ k: t.name, d: t.tagline, img: t.image })), { k: 'General consultation', d: 'Not sure? Start here.', img: '' }].map(o => (
                      <button key={o.k} onClick={() => setConcern(o.k)} className={cx('group flex items-center gap-4 rounded-2xl p-3 text-left ring-1 transition', concern === o.k ? 'bg-forest/5 ring-2 ring-forest' : 'ring-charcoal/10 hover:ring-sage')}>
                        {o.img ? <img src={o.img} alt="" className="h-14 w-14 rounded-xl object-cover" /> : <span className="grid h-14 w-14 place-items-center rounded-xl bg-beige"><Sparkles className="h-5 w-5 text-sage" /></span>}
                        <div className="min-w-0 flex-1"><div className="font-medium text-forest">{o.k}</div><div className="truncate text-xs text-muted">{o.d}</div></div>
                        <span className={cx('grid h-5 w-5 place-items-center rounded-full ring-1', concern === o.k ? 'bg-forest text-ivory ring-forest' : 'ring-charcoal/20')}>{concern === o.k && <Check className="h-3 w-3" />}</span>
                      </button>
                    ))}
                  </div>
                </>
              )}
              {step === 1 && (
                <>
                  <h3 className="text-2xl text-forest sm:text-3xl">Choose your doctor</h3>
                  <p className="mt-1 text-sm text-muted">All our doctors offer in-clinic and video consultations.</p>
                  <div className="mt-6 grid gap-3">
                    {doctors.map(d => (
                      <button key={d.slug} onClick={() => setDoctor(d.slug)} className={cx('flex items-center gap-4 rounded-2xl p-3 text-left ring-1 transition', doctor === d.slug ? 'bg-forest/5 ring-2 ring-forest' : 'ring-charcoal/10 hover:ring-sage')}>
                        <img src={d.photo} alt="" className="h-16 w-16 rounded-xl object-cover" />
                        <div className="min-w-0 flex-1">
                          <div className="font-serif text-lg text-forest">{d.name}</div>
                          <div className="text-xs text-muted">{d.specialty} · {d.experience} yrs</div>
                          <div className="mt-1 flex items-center gap-2"><Stars /><span className="text-xs text-muted">{d.rating}</span></div>
                        </div>
                        <div className="hidden text-right text-xs text-muted sm:block">Available<br /><span className="text-forest">{d.days.join(' · ')}</span></div>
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
                        <button onClick={() => setMonth(month + 1)} aria-label="Next month" className="grid h-8 w-8 place-items-center rounded-full hover:bg-beige"><ChevronRight className="h-4 w-4" /></button>
                      </div>
                    </div>
                    <div className="mt-4 grid grid-cols-7 gap-1 text-center text-[11px] text-muted">{['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => <span key={i}>{d}</span>)}</div>
                    <div className="mt-2 grid grid-cols-7 gap-1">
                      {Array.from({ length: first }).map((_, i) => <span key={'e' + i} />)}
                      {Array.from({ length: daysIn }, (_, i) => i + 1).map(d => {
                        const off = isPast(d) || isSunday(d)
                        return (
                          <button key={d} disabled={off} onClick={() => { setDate(d); setTime(null) }}
                            className={cx('aspect-square rounded-xl text-sm transition', date === d ? 'bg-forest text-ivory' : off ? 'text-charcoal/20' : 'text-forest hover:bg-beige')}>{d}</button>
                        )
                      })}
                    </div>
                  </div>
                  <div>
                    <div className="grid grid-cols-2 gap-2 rounded-2xl bg-beige/50 p-1">
                      {(['In-clinic', 'Video'] as const).map(x => (
                        <button key={x} onClick={() => setMode(x)} className={cx('flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm transition', mode === x ? 'bg-white text-forest shadow-soft' : 'text-muted')}>
                          {x === 'Video' ? <Video className="h-4 w-4" /> : <MapPin className="h-4 w-4" />}{x}
                        </button>
                      ))}
                    </div>
                    <h4 className="mt-6 text-sm font-medium text-forest">{date ? dateLabel : 'Select a date to see times'}</h4>
                    <div className="mt-3 grid grid-cols-3 gap-2">
                      {timeSlots.map((t, i) => (
                        <button key={t} disabled={!date || (i + (date ?? 0)) % 5 === 0} onClick={() => setTime(t)}
                          className={cx('rounded-xl py-2.5 text-sm transition disabled:cursor-not-allowed disabled:opacity-25', time === t ? 'bg-sage text-white' : 'ring-1 ring-charcoal/10 hover:ring-sage')}>{t}</button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
              {step === 3 && (
                <>
                  <h3 className="text-2xl text-forest sm:text-3xl">Your details</h3>
                  <p className="mt-1 text-sm text-muted">We’ll send confirmation and reminders on WhatsApp.</p>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div><label className="label" htmlFor="bf-name">Full name *</label><input id="bf-name" className="input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Priya Sharma" /></div>
                    <div><label className="label" htmlFor="bf-phone">WhatsApp number *</label><input id="bf-phone" className="input" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+91 98200 11223" /></div>
                    <div className="sm:col-span-2"><label className="label" htmlFor="bf-email">Email</label><input id="bf-email" type="email" className="input" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@email.com" /></div>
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
            : <Button onClick={() => setDone(true)} disabled={!canNext}><CalendarCheck className="h-4 w-4" />Confirm booking</Button>}
        </div>
      </div>

      {!compact && (
        <aside className="h-fit rounded-[28px] bg-forest p-7 text-ivory lg:sticky lg:top-28">
          <div className="text-xs uppercase tracking-[0.25em] text-sage-light">Summary</div>
          <dl className="mt-6 space-y-5 text-sm">
            {[['Concern', concern], ['Doctor', doc?.name], ['Date', dateLabel], ['Time', time && `${time} · ${mode}`]].map(([k, v]) => (
              <div key={k as string}><dt className="text-ivory/50">{k}</dt><dd className={cx('mt-1 font-serif text-lg', !v && 'text-ivory/30')}>{v || '—'}</dd></div>
            ))}
          </dl>
          <div className="mt-8 border-t border-ivory/15 pt-6 text-sm">
            <div className="flex justify-between"><span className="text-ivory/60">Consultation fee</span><span>₹1,500</span></div>
            <p className="mt-3 text-xs text-ivory/45">Pay at the clinic. Free cancellation up to 6 hours before.</p>
          </div>
        </aside>
      )}
    </div>
  )
}

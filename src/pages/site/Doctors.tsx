import { motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, Award, CalendarDays, Globe, GraduationCap, Search, Users } from 'lucide-react'
import { Button, PageHero, Reveal, Stars, cx, ease } from '../../components/ui'
import { IMAGES, doctors, testimonials, timeSlots } from '../../data/mock'

export function DoctorsPage() {
  const [q, setQ] = useState('')
  const [spec, setSpec] = useState('All')
  const specs = ['All', ...doctors.map(d => d.specialty)]
  const list = useMemo(() => doctors.filter(d =>
    (spec === 'All' || d.specialty === spec) && (d.name + d.specialty + d.focus.join()).toLowerCase().includes(q.toLowerCase())), [q, spec])

  return (
    <>
      <PageHero eyebrow="Our doctors" image={IMAGES.consult} title={<>Experienced hands, <em className="text-sage-light">gentle</em> approach.</>}
        text="Each of our physicians holds postgraduate qualifications in homeopathy and a particular depth in their speciality." />
      <section className="py-20 sm:py-28">
        <div className="container-lux">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="no-scrollbar flex gap-2 overflow-x-auto">
              {specs.map(s => (
                <button key={s} onClick={() => setSpec(s)} className={cx('whitespace-nowrap rounded-full px-4 py-2 text-sm transition', spec === s ? 'bg-forest text-ivory' : 'bg-white text-forest ring-1 ring-charcoal/10 hover:ring-sage')}>{s}</button>
              ))}
            </div>
            <label className="relative lg:w-72">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search doctor or condition" className="input !rounded-full !pl-11" />
            </label>
          </div>
          <motion.div layout className="mt-12 space-y-6">
            {list.map((d, i) => (
              <motion.div layout key={d.slug} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08, ease, duration: 0.8 }}>
                <Link to={`/doctors/${d.slug}`} className={cx('group grid overflow-hidden rounded-[32px] bg-white shadow-soft ring-1 ring-charcoal/5 transition hover:shadow-lift md:grid-cols-[320px_1fr]', i % 2 && 'md:grid-cols-[1fr_320px]')}>
                  <div className={cx('aspect-[4/3] overflow-hidden md:aspect-auto', i % 2 && 'md:order-2')}>
                    <img src={d.photo} alt={d.name} className="h-full w-full object-cover transition duration-1000 group-hover:scale-105" />
                  </div>
                  <div className="flex flex-col justify-between gap-8 p-8 sm:p-10">
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-xs uppercase tracking-[0.25em] text-sage">{d.title}</span>
                        <span className="grid h-11 w-11 place-items-center rounded-full ring-1 ring-charcoal/10 transition group-hover:bg-forest group-hover:text-ivory"><ArrowUpRight className="h-4 w-4" /></span>
                      </div>
                      <h2 className="mt-3 text-3xl text-forest sm:text-4xl">{d.name}</h2>
                      <p className="mt-1 italic text-muted">{d.specialty}</p>
                      <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted">{d.bio}</p>
                    </div>
                    <div className="flex flex-wrap gap-x-8 gap-y-3 border-t border-charcoal/10 pt-6 text-sm">
                      <span className="flex items-center gap-2 text-forest"><Award className="h-4 w-4 text-sage" />{d.experience} yrs experience</span>
                      <span className="flex items-center gap-2 text-forest"><Users className="h-4 w-4 text-sage" />{d.patients.toLocaleString('en-IN')}+ patients</span>
                      <span className="flex items-center gap-2 text-forest"><Stars />{d.rating}</span>
                      <span className="flex items-center gap-2 text-forest"><CalendarDays className="h-4 w-4 text-sage" />{d.days.join(', ')}</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
            {!list.length && <p className="py-20 text-center text-muted">No doctors match your search.</p>}
          </motion.div>
        </div>
      </section>
    </>
  )
}

export function DoctorDetail() {
  const { slug } = useParams()
  const d = doctors.find(x => x.slug === slug)
  const [slot, setSlot] = useState<string | null>(null)
  const [day, setDay] = useState(0)
  if (!d) return <Navigate to="/doctors" replace />
  const days = Array.from({ length: 6 }, (_, i) => { const dt = new Date(2026, 11, 5 + i); return { w: dt.toLocaleDateString('en', { weekday: 'short' }), n: dt.getDate() } })

  return (
    <>
      <section className="relative overflow-hidden bg-forest pt-32 text-ivory sm:pt-40">
        <div className="grain absolute inset-0" />
        <div className="container-lux relative grid gap-12 lg:grid-cols-[1fr_420px] lg:items-end">
          <div className="pb-16">
            <Link to="/doctors" className="inline-flex items-center gap-2 text-sm text-ivory/60 hover:text-ivory"><ArrowLeft className="h-4 w-4" /> All doctors</Link>
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-10 block text-xs uppercase tracking-[0.25em] text-sage-light">{d.title}</motion.span>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ ease, duration: 1 }} className="mt-4 text-5xl sm:text-7xl">{d.name}</motion.h1>
            <p className="mt-4 text-xl italic text-ivory/70">{d.specialty}</p>
            <div className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-ivory/15 pt-8">
              <div><div className="font-serif text-4xl">{d.experience}</div><div className="text-xs text-ivory/55">Years</div></div>
              <div><div className="font-serif text-4xl">{(d.patients / 1000).toFixed(1)}k</div><div className="text-xs text-ivory/55">Patients</div></div>
              <div><div className="font-serif text-4xl">{d.rating}</div><div className="text-xs text-ivory/55">Rating</div></div>
            </div>
          </div>
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease }} className="aspect-[4/5] overflow-hidden rounded-t-full">
            <img src={d.photo} alt={d.name} className="h-full w-full object-cover" />
          </motion.div>
        </div>
      </section>
      <section className="py-20 sm:py-28">
        <div className="container-lux grid gap-12 lg:grid-cols-[1fr_400px]">
          <div className="space-y-14">
            <Reveal>
              <h2 className="text-3xl text-forest">About</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">{d.bio}</p>
            </Reveal>
            <Reveal>
              <h2 className="text-3xl text-forest">Areas of focus</h2>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">{d.focus.map(f => <div key={f} className="rounded-2xl bg-beige/60 p-5 font-serif text-lg text-forest">{f}</div>)}</div>
            </Reveal>
            <Reveal className="grid gap-10 sm:grid-cols-2">
              <div>
                <h3 className="flex items-center gap-2 text-2xl text-forest"><GraduationCap className="h-5 w-5 text-sage" /> Education</h3>
                <ul className="mt-4 space-y-3 text-sm text-muted">{d.education.map(e => <li key={e} className="border-l-2 border-sage/40 pl-4">{e}</li>)}</ul>
              </div>
              <div>
                <h3 className="flex items-center gap-2 text-2xl text-forest"><Globe className="h-5 w-5 text-sage" /> Languages</h3>
                <div className="mt-4 flex flex-wrap gap-2">{d.languages.map(l => <span key={l} className="rounded-full bg-white px-3 py-1.5 text-sm ring-1 ring-charcoal/10">{l}</span>)}</div>
              </div>
            </Reveal>
            <Reveal>
              <h2 className="text-3xl text-forest">Patient words</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {testimonials.slice(0, 2).map(t => (
                  <div key={t.name} className="card p-6"><Stars /><p className="mt-3 font-serif text-lg leading-snug text-forest">“{t.quote}”</p><p className="mt-4 text-sm text-muted">— {t.name}</p></div>
                ))}
              </div>
            </Reveal>
          </div>
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="card p-6 sm:p-8">
              <h3 className="text-2xl text-forest">Book with {d.name.split(' ')[1]}</h3>
              <p className="mt-1 text-sm text-muted">Available {d.days.join(', ')}</p>
              <div className="mt-6 grid grid-cols-6 gap-1.5">
                {days.map((x, i) => (
                  <button key={i} onClick={() => setDay(i)} className={cx('rounded-xl py-2 text-center transition', day === i ? 'bg-forest text-ivory' : 'hover:bg-beige/60')}>
                    <div className="text-[10px] uppercase opacity-70">{x.w}</div><div className="font-serif text-lg">{x.n}</div>
                  </button>
                ))}
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2">
                {timeSlots.slice(0, 9).map((t, i) => (
                  <button key={t} disabled={(i + day) % 4 === 0} onClick={() => setSlot(t)}
                    className={cx('rounded-xl py-2 text-sm transition disabled:cursor-not-allowed disabled:line-through disabled:opacity-30', slot === t ? 'bg-sage text-white' : 'ring-1 ring-charcoal/10 hover:ring-sage')}>{t}</button>
                ))}
              </div>
              <Button to={`/book?doctor=${d.slug}`} className="mt-6 w-full" arrow>{slot ? `Continue · ${slot}` : 'Continue booking'}</Button>
              <p className="mt-3 text-center text-xs text-muted">Consultation fee ₹1,500 · Follow-ups ₹800</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}

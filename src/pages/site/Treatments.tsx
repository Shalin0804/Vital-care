import { motion } from 'framer-motion'
import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, Check, Laptop, MessageCircle, Plus, Search } from 'lucide-react'
import { Button, PageHero, Reveal, cx, ease } from '../../components/ui'
import { TreatmentIcon } from '../../components/TreatmentIcon'
import { IMAGES, treatments } from '../../data/mock'
import { clinic, doctor } from '../../data/clinic'

export function TreatmentsPage() {
  const [q, setQ] = useState('')
  const query = q.trim().toLowerCase()
  const list = treatments.filter(t => !query || (t.name + t.conditions.join(' ')).toLowerCase().includes(query))
  return (
    <>
      <PageHero eyebrow="Treatments & services" image={IMAGES.bottles} title={<>We treat the person, <em className="text-leaf">not just the condition</em>.</>}
        text="Classical, personalised homeopathy across six areas of care — for infants, adults and elders." />
      <section className="py-20 sm:py-28">
        <div className="container-lux">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-muted">{list.length} of {treatments.length} areas of care</p>
            <label className="relative sm:w-80"><Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search a condition, e.g. PCOS, migraine" aria-label="Search conditions" className="input !rounded-full !pl-11" /></label>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {list.map((t, i) => (
              <motion.div key={t.slug} layout initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06, ease, duration: 0.7 }}>
                <Link to={`/treatments/${t.slug}`} className="group grid h-full overflow-hidden rounded-[32px] bg-white shadow-soft ring-1 ring-charcoal/5 transition duration-500 hover:-translate-y-1 hover:shadow-lift sm:grid-cols-[200px_1fr]">
                  <div className="relative h-48 overflow-hidden sm:h-auto">
                    <img src={t.image} alt="" className="h-full w-full object-cover transition duration-1000 group-hover:scale-110" />
                    <span className="absolute left-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-ivory/90 text-forest"><TreatmentIcon name={t.icon} className="h-5 w-5" /></span>
                  </div>
                  <div className="flex flex-col p-7">
                    <div className="flex items-start justify-between gap-4">
                      <h2 className="text-2xl leading-tight text-forest sm:text-3xl">{t.name}</h2>
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full ring-1 ring-charcoal/10 transition group-hover:bg-forest group-hover:text-ivory"><ArrowUpRight className="h-4 w-4" /></span>
                    </div>
                    <p className="mt-2 text-sm text-muted">{t.tagline}</p>
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {t.conditions.map(c => <span key={c} className={cx('rounded-full px-2.5 py-1 text-xs', query && c.toLowerCase().includes(query) ? 'bg-leaf text-white' : 'bg-beige/60 text-forest')}>{c}</span>)}
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
          {!list.length && (
            <div className="mt-10 rounded-[32px] bg-beige/50 p-10 text-center">
              <p className="font-serif text-2xl text-forest">Looking for treatment for something specific?</p>
              <p className="mt-2 text-muted">Feel free to contact us or book a consultation — we’re here to help.</p>
              <div className="mt-6 flex justify-center gap-3"><Button to="/book">Book consultation</Button><Button variant="outline" onClick={() => { window.location.href = clinic.phoneHref }}>Call {clinic.phone}</Button></div>
            </div>
          )}
          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-[32px] bg-forest p-8 text-ivory sm:flex-row sm:items-center sm:p-10">
            <div><h3 className="text-3xl">Looking for something specific?</h3><p className="mt-2 text-ivory/70">Feel free to contact us or book a consultation — we’re here to help.</p></div>
            <div className="flex flex-wrap gap-3"><Button to="/book" variant="light" arrow>Book consultation</Button><a href={clinic.whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm ring-1 ring-ivory/25 hover:bg-ivory/10"><MessageCircle className="h-4 w-4" />WhatsApp</a></div>
          </div>
        </div>
      </section>
    </>
  )
}

const faqs = [
  ['Can I continue my current medication?', 'Homeopathy can generally be taken alongside conventional treatment. Please share all current medicines at your consultation, and never stop prescribed medication without consulting the doctor who prescribed it.'],
  ['Is homeopathy suitable for children and elders?', 'Yes — VitalCare is family-friendly, caring for patients of all ages, from infants to the elderly.'],
  ['Do you offer online consultations?', 'Yes. Online consultation is available for patients who cannot visit the Rajkot or Paddhari OPD.'],
  ['What happens at the first consultation?', 'Dr. Sarvaiya takes a detailed history covering your physical symptoms, lifestyle, mind and emotions, then prescribes an individualised remedy and plans your follow-ups.'],
]

export function TreatmentDetail() {
  const { slug } = useParams()
  const t = treatments.find(x => x.slug === slug)
  const [open, setOpen] = useState<number | null>(0)
  if (!t) return <Navigate to="/treatments" replace />
  const others = treatments.filter(x => x.slug !== t.slug).slice(0, 3)
  return (
    <>
      <section className="relative flex min-h-[78svh] items-end overflow-hidden bg-forest-deep text-ivory">
        <motion.img initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ duration: 2, ease }} src={t.image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-55" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/50 to-forest-deep/30" />
        <div className="container-lux relative pb-16 pt-40">
          <Link to="/treatments" className="inline-flex items-center gap-2 text-sm text-ivory/60 hover:text-ivory"><ArrowLeft className="h-4 w-4" /> All treatments</Link>
          <span className="mt-8 grid h-14 w-14 place-items-center rounded-full bg-ivory/10 ring-1 ring-ivory/25 backdrop-blur"><TreatmentIcon name={t.icon} className="h-6 w-6 text-leaf" /></span>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease }} className="mt-6 max-w-4xl text-5xl leading-[1.02] sm:text-7xl">{t.name}</motion.h1>
          <p className="mt-4 font-serif text-2xl italic text-ivory/75">{t.tagline}</p>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-lux grid gap-16 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <Reveal><p className="font-serif text-2xl leading-relaxed text-forest sm:text-3xl">{t.description}</p></Reveal>
            <Reveal className="mt-14">
              <h2 className="text-3xl text-forest">Conditions we treat</h2>
              <div className="mt-6 grid gap-2 sm:grid-cols-2">{t.conditions.map(c => <div key={c} className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 ring-1 ring-charcoal/5"><Check className="h-4 w-4 shrink-0 text-leaf" /><span className="text-forest">{c}</span></div>)}</div>
              <p className="mt-3 text-sm text-muted">…and related conditions. Not sure if yours is covered? Ask the clinic.</p>
            </Reveal>
            <Reveal className="mt-14">
              <h2 className="text-3xl text-forest">Our approach</h2>
              <ol className="mt-8 grid gap-4 sm:grid-cols-2">
                {t.approach.map((a, i) => <li key={a} className="card flex gap-4 p-6"><span className="font-serif text-3xl text-sage">0{i + 1}</span><span className="pt-2 text-forest">{a}</span></li>)}
              </ol>
            </Reveal>
            <Reveal className="mt-14">
              <h2 className="text-3xl text-forest">Frequently asked</h2>
              <div className="mt-6 divide-y divide-charcoal/10 border-y border-charcoal/10">
                {faqs.map(([q, a], i) => (
                  <div key={q}>
                    <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className="flex w-full items-center justify-between gap-6 py-6 text-left">
                      <span className="font-serif text-xl text-forest">{q}</span>
                      <Plus className={cx('h-5 w-5 shrink-0 text-sage transition-transform duration-500', open === i && 'rotate-45')} />
                    </button>
                    <motion.div initial={false} animate={{ height: open === i ? 'auto' : 0, opacity: open === i ? 1 : 0 }} transition={{ duration: 0.45, ease }} className="overflow-hidden"><p className="pb-6 text-muted">{a}</p></motion.div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-[32px] bg-forest p-8 text-ivory">
              <h3 className="text-3xl">Begin your treatment</h3>
              <ul className="mt-6 space-y-3 text-sm text-ivory/75">
                {['Detailed first consultation', 'Personalised remedy plan', 'Regular follow-ups', 'Online consultation available'].map(x => <li key={x} className="flex gap-3"><Check className="h-4 w-4 shrink-0 text-leaf" />{x}</li>)}
              </ul>
              <Button to="/book" variant="light" className="mt-8 w-full" arrow>Book consultation</Button>
            </div>
            <Link to="/doctor" className="card flex items-center gap-4 p-5 transition hover:shadow-lift">
              <img src={doctor.photo} alt="" className="h-16 w-16 rounded-2xl object-cover object-[58%_47%]" />
              <div><div className="text-xs uppercase tracking-[0.2em] text-sage">Your doctor</div><div className="font-serif text-lg text-forest">{doctor.name}</div><div className="text-sm text-muted">{doctor.qualification} · {doctor.role}</div></div>
            </Link>
            <div className="card flex items-center gap-3 p-5 text-sm text-forest"><Laptop className="h-5 w-5 text-sage" />Online consultation available</div>
          </aside>
        </div>
      </section>

      <section className="bg-beige/50 py-20">
        <div className="container-lux">
          <h2 className="text-3xl text-forest">Related treatments</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {others.map(o => (
              <Link key={o.slug} to={`/treatments/${o.slug}`} className="group relative h-72 overflow-hidden rounded-[28px]">
                <img src={o.image} alt="" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/90 to-transparent" />
                <div className="absolute bottom-0 p-6 text-ivory"><h3 className="text-2xl">{o.name}</h3><p className="text-sm text-ivory/70">{o.tagline}</p></div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

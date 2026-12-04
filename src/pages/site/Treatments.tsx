import { motion } from 'framer-motion'
import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, Check, Clock, Plus, Repeat } from 'lucide-react'
import { Button, PageHero, Reveal, cx, ease } from '../../components/ui'
import { IMAGES, doctors, treatments } from '../../data/mock'

export function TreatmentsPage() {
  const cats = ['All', ...new Set(treatments.map(t => t.category))]
  const [cat, setCat] = useState('All')
  const list = treatments.filter(t => cat === 'All' || t.category === cat)
  return (
    <>
      <PageHero eyebrow="Treatments" image={IMAGES.bottles} title={<>Remedies as <em className="text-sage-light">individual</em> as you are.</>}
        text="Explore our core areas of care. Every treatment begins with a detailed consultation and evolves with your progress." />
      <section className="py-20 sm:py-28">
        <div className="container-lux">
          <div className="no-scrollbar flex gap-2 overflow-x-auto">
            {cats.map(c => <button key={c} onClick={() => setCat(c)} className={cx('whitespace-nowrap rounded-full px-4 py-2 text-sm transition', cat === c ? 'bg-forest text-ivory' : 'bg-white text-forest ring-1 ring-charcoal/10 hover:ring-sage')}>{c}</button>)}
          </div>
          <div className="mt-14 divide-y divide-charcoal/10 border-y border-charcoal/10">
            {list.map((t, i) => (
              <motion.div key={t.slug} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06, ease, duration: 0.7 }}>
                <Link to={`/treatments/${t.slug}`} className="group grid items-center gap-6 py-8 md:grid-cols-[60px_1fr_1fr_200px_48px] md:gap-10">
                  <span className="hidden font-serif text-sm text-sage md:block">0{i + 1}</span>
                  <div>
                    <span className="text-xs uppercase tracking-[0.2em] text-sage">{t.category}</span>
                    <h2 className="mt-1 text-3xl text-forest transition group-hover:translate-x-2 sm:text-4xl">{t.name}</h2>
                  </div>
                  <p className="text-sm leading-relaxed text-muted">{t.description}</p>
                  <div className="h-28 overflow-hidden rounded-2xl md:h-24"><img src={t.image} alt="" className="h-full w-full object-cover grayscale-[40%] transition duration-700 group-hover:scale-110 group-hover:grayscale-0" /></div>
                  <span className="hidden h-12 w-12 place-items-center rounded-full ring-1 ring-charcoal/10 transition group-hover:bg-forest group-hover:text-ivory md:grid"><ArrowUpRight className="h-4 w-4" /></span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

const faqs = [
  ['How soon will I notice improvement?', 'Many patients notice changes in sleep, energy and mood within the first few weeks; physical symptoms follow progressively. Chronic conditions typically need 3–9 months.'],
  ['Can I continue my current medication?', 'Yes. Homeopathy can be taken alongside conventional medication. We never ask you to stop anything without consulting your prescribing doctor.'],
  ['Are the remedies safe for children and pregnancy?', 'Our remedies are highly diluted and non-toxic, making them suitable for infants, expectant mothers and elders under supervision.'],
  ['Do you offer video consultations?', 'Yes. Follow-ups and many first consultations can be done via secure video, with remedies couriered to you.'],
]

export function TreatmentDetail() {
  const { slug } = useParams()
  const t = treatments.find(x => x.slug === slug)
  const [open, setOpen] = useState<number | null>(0)
  if (!t) return <Navigate to="/treatments" replace />
  const others = treatments.filter(x => x.slug !== t.slug).slice(0, 3)
  return (
    <>
      <section className="relative flex min-h-[80svh] items-end overflow-hidden bg-forest-deep text-ivory">
        <motion.img initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ duration: 2, ease }} src={t.image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/50 to-forest-deep/30" />
        <div className="container-lux relative pb-16 pt-40">
          <Link to="/treatments" className="inline-flex items-center gap-2 text-sm text-ivory/60 hover:text-ivory"><ArrowLeft className="h-4 w-4" /> All treatments</Link>
          <span className="mt-8 block text-xs uppercase tracking-[0.25em] text-sage-light">{t.category}</span>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease }} className="mt-4 max-w-4xl text-5xl leading-[1.02] sm:text-7xl">{t.name}</motion.h1>
          <p className="mt-4 font-serif text-2xl italic text-ivory/75">{t.tagline}</p>
          <div className="mt-10 flex flex-wrap gap-8 border-t border-ivory/15 pt-6 text-sm">
            <span className="flex items-center gap-2"><Clock className="h-4 w-4 text-sage-light" />Typical duration: {t.duration}</span>
            <span className="flex items-center gap-2"><Repeat className="h-4 w-4 text-sage-light" />Follow-ups: {t.sessions}</span>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-lux grid gap-16 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <Reveal><p className="font-serif text-2xl leading-relaxed text-forest sm:text-3xl">{t.description}</p></Reveal>
            <Reveal className="mt-14">
              <h2 className="text-3xl text-forest">Conditions we treat</h2>
              <div className="mt-6 flex flex-wrap gap-3">{t.conditions.map(c => <span key={c} className="rounded-full bg-beige/70 px-5 py-2.5 text-forest">{c}</span>)}</div>
            </Reveal>
            <Reveal className="mt-14">
              <h2 className="text-3xl text-forest">Our approach</h2>
              <ol className="mt-8 grid gap-4 sm:grid-cols-2">
                {t.approach.map((a, i) => (
                  <li key={a} className="card flex gap-4 p-6"><span className="font-serif text-3xl text-sage">0{i + 1}</span><span className="pt-2 text-forest">{a}</span></li>
                ))}
              </ol>
            </Reveal>
            <Reveal className="mt-14">
              <h2 className="text-3xl text-forest">Frequently asked</h2>
              <div className="mt-6 divide-y divide-charcoal/10 border-y border-charcoal/10">
                {faqs.map(([q, a], i) => (
                  <div key={q}>
                    <button onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-6 py-6 text-left">
                      <span className="font-serif text-xl text-forest">{q}</span>
                      <Plus className={cx('h-5 w-5 shrink-0 text-sage transition-transform duration-500', open === i && 'rotate-45')} />
                    </button>
                    <motion.div initial={false} animate={{ height: open === i ? 'auto' : 0, opacity: open === i ? 1 : 0 }} transition={{ duration: 0.45, ease }} className="overflow-hidden">
                      <p className="pb-6 text-muted">{a}</p>
                    </motion.div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-[32px] bg-forest p-8 text-ivory">
              <h3 className="text-3xl">Begin your treatment</h3>
              <ul className="mt-6 space-y-3 text-sm text-ivory/75">
                {['90-minute first consultation', 'Personalised remedy plan', 'WhatsApp follow-up reminders', 'Progress tracking in your portal'].map(x => <li key={x} className="flex gap-3"><Check className="h-4 w-4 shrink-0 text-sage-light" />{x}</li>)}
              </ul>
              <Button to="/book" variant="light" className="mt-8 w-full" arrow>Book consultation</Button>
            </div>
            <div className="card p-6">
              <div className="text-xs uppercase tracking-[0.2em] text-sage">Recommended doctor</div>
              <Link to={`/doctors/${doctors[1].slug}`} className="mt-4 flex items-center gap-4">
                <img src={doctors[1].photo} alt="" className="h-14 w-14 rounded-full object-cover" />
                <div><div className="font-serif text-lg text-forest">{doctors[1].name}</div><div className="text-sm text-muted">{doctors[1].specialty}</div></div>
              </Link>
            </div>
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

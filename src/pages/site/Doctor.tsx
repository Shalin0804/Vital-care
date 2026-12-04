import { motion } from 'framer-motion'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CalendarDays, GraduationCap, Laptop, MapPin, MessageCircle, Stethoscope } from 'lucide-react'
import { Button, Reveal, cx, ease } from '../../components/ui'
import { TreatmentIcon } from '../../components/TreatmentIcon'
import { treatments, timeSlots } from '../../data/mock'
import { clinic, doctor, opds } from '../../data/clinic'

export default function DoctorPage() {
  const [loc, setLoc] = useState(0)
  const [slot, setSlot] = useState<string | null>(null)
  const opd = opds[loc]
  return (
    <>
      <section className="relative overflow-hidden bg-forest pt-32 text-ivory sm:pt-40">
        <div className="grain absolute inset-0" />
        <div className="absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-leaf/15 blur-3xl" />
        <div className="container-lux relative grid gap-12 lg:grid-cols-[1fr_460px] lg:items-end">
          <div className="pb-16">
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="eyebrow text-leaf">Our doctor</motion.span>
            <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ ease, duration: 1 }} className="mt-6 text-5xl sm:text-7xl">{doctor.name}</motion.h1>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="mt-4 text-xl italic text-ivory/75">{doctor.qualification} · {doctor.role}</motion.p>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} className="mt-10 grid max-w-xl gap-4 border-t border-ivory/15 pt-8 sm:grid-cols-3">
              {[[GraduationCap, 'Qualification', doctor.qualification], [Stethoscope, 'Practice', 'Classical homeopathy'], [Laptop, 'Consultations', 'In-clinic & online']].map(([I, k, v]) => {
                const Icon = I as typeof Laptop
                return <div key={k as string}><Icon className="h-5 w-5 text-leaf" /><div className="mt-3 text-xs text-ivory/55">{k as string}</div><div className="font-serif text-lg">{v as string}</div></div>
              })}
            </motion.div>
          </div>
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease }} className="aspect-[4/5] overflow-hidden rounded-t-full">
            <img src={doctor.photo} alt={doctor.name} className="h-full w-full scale-[1.5] object-cover object-[58%_47%]" />
          </motion.div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-lux grid gap-12 lg:grid-cols-[1fr_400px]">
          <div className="space-y-16">
            <Reveal>
              <h2 className="text-3xl text-forest sm:text-4xl">About {doctor.name.replace('Dr. ', 'Dr. ')}</h2>
              <p className="mt-5 text-lg leading-relaxed text-muted">{doctor.bio}</p>
              <blockquote className="mt-8 border-l-2 border-leaf pl-6 font-serif text-2xl italic leading-snug text-forest">“{doctor.mission}”</blockquote>
            </Reveal>
            <Reveal>
              <h2 className="text-3xl text-forest">Areas of practice</h2>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {treatments.map(t => (
                  <Link key={t.slug} to={`/treatments/${t.slug}`} className="group flex items-center gap-4 rounded-2xl bg-white p-4 ring-1 ring-charcoal/5 transition hover:ring-sage">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-sage/15 text-forest"><TreatmentIcon name={t.icon} className="h-5 w-5" /></span>
                    <span className="font-serif text-lg text-forest">{t.name}</span>
                  </Link>
                ))}
              </div>
            </Reveal>
            <Reveal>
              <h2 className="text-3xl text-forest">Where to consult</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {opds.map(o => (
                  <div key={o.id} className="card p-6"><MapPin className="h-5 w-5 text-sage" /><div className="mt-3 font-serif text-xl text-forest">{o.name}</div><p className="mt-1 text-sm text-muted">{o.address}</p><p className="mt-3 text-sm text-forest">{o.days}</p><p className="text-sm text-muted">{o.hours.join(' · ')}</p></div>
                ))}
              </div>
            </Reveal>
          </div>
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="card p-6 sm:p-8">
              <h3 className="text-2xl text-forest">Book with Dr. Sarvaiya</h3>
              <div className="mt-5 grid grid-cols-2 gap-1 rounded-2xl bg-beige/50 p-1">
                {opds.map((o, i) => <button key={o.id} onClick={() => { setLoc(i); setSlot(null) }} className={cx('rounded-xl py-2 text-sm transition', loc === i ? 'bg-white text-forest shadow-soft' : 'text-muted')}>{o.id === 'rajkot' ? 'Rajkot' : 'Paddhari'}</button>)}
              </div>
              <p className="mt-4 flex items-center gap-2 text-sm text-muted"><CalendarDays className="h-4 w-4 text-sage" />{opd.days}</p>
              <div className="mt-4 grid grid-cols-4 gap-2">
                {timeSlots.slice(0, 12).map((t, i) => (
                  <button key={t} disabled={i % 5 === 2} onClick={() => setSlot(t)}
                    className={cx('rounded-xl py-2 text-xs transition disabled:cursor-not-allowed disabled:line-through disabled:opacity-30', slot === t ? 'bg-forest text-ivory' : 'ring-1 ring-charcoal/10 hover:ring-sage')}>{t}</button>
                ))}
              </div>
              <Button to={`/book?location=${opd.id}`} className="mt-6 w-full" arrow>{slot ? `Continue · ${slot}` : 'Continue booking'}</Button>
              <a href={clinic.whatsapp} target="_blank" rel="noreferrer" className="mt-3 flex items-center justify-center gap-2 rounded-full py-3 text-sm text-forest ring-1 ring-charcoal/10 hover:bg-ivory"><MessageCircle className="h-4 w-4 text-[#25D366]" />Ask on WhatsApp</a>
              <p className="mt-4 text-center text-xs text-muted">Slot availability shown is demo data.</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}

import { HeartHandshake, Laptop, Leaf, ShieldCheck, Sparkles, Users } from 'lucide-react'
import { Button, PageHero, Reveal, SectionHeading } from '../../components/ui'
import { TreatmentIcon } from '../../components/TreatmentIcon'
import { IMAGES, treatments } from '../../data/mock'
import { clinic, doctor, opds, whyUs } from '../../data/clinic'
import { Link } from 'react-router-dom'

const icons = [ShieldCheck, Sparkles, HeartHandshake, Laptop, Users]

export default function About() {
  return (
    <>
      <PageHero eyebrow="About VitalCare" image={IMAGES.remedies} title={<>Homeopathy that treats the <em className="text-leaf">whole person</em>.</>}
        text={`${clinic.name} by ${doctor.name} — classical and personalised homeopathy in Rajkot and Paddhari.`} />

      <section className="py-24 sm:py-32">
        <div className="container-lux grid gap-16 lg:grid-cols-2 lg:items-center">
          <Reveal className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-[40px_40px_200px_40px]">
              <img src={doctor.photo} alt={`${doctor.name} in the VitalCare consultation room`} className="h-full w-full object-cover object-[55%_50%]" />
            </div>
            <div className="absolute -bottom-6 right-6 rounded-2xl bg-white p-5 shadow-lift">
              <div className="flex items-center gap-3"><Leaf className="h-5 w-5 text-leaf" /><div><div className="font-serif text-lg text-forest">{doctor.name}</div><div className="text-xs text-muted">{doctor.qualification} · {doctor.role}</div></div></div>
            </div>
          </Reveal>
          <div>
            <SectionHeading eyebrow="Our story" title={<>Traditional wisdom, <em className="text-sage">modern care</em>.</>} />
            <Reveal delay={0.1} className="mt-6 space-y-5 text-lg leading-relaxed text-muted">
              <p>{doctor.bio}</p>
              <p>{doctor.mission}</p>
              <p>VitalCare sees patients at two OPDs — Rajnagar Chowk in Rajkot and Paddhari — and offers online consultations for those who prefer to consult from home.</p>
            </Reveal>
            <Reveal delay={0.2} className="mt-8 flex flex-wrap gap-3"><Button to="/doctor" arrow>Meet the doctor</Button><Button to="/contact" variant="ghost">Visit the clinic</Button></Reveal>
          </div>
        </div>
      </section>

      <section className="bg-beige/50 py-24 sm:py-32">
        <div className="container-lux">
          <SectionHeading eyebrow="Why choose VitalCare" title="What guides our care" align="center" />
          <div className="mt-14 grid gap-px overflow-hidden rounded-[32px] bg-charcoal/10 sm:grid-cols-2 lg:grid-cols-5">
            {whyUs.map((w, i) => {
              const Icon = icons[i]
              return (
                <Reveal key={w.t} delay={i * 0.06} className="bg-ivory p-8">
                  <Icon className="h-7 w-7 text-sage" />
                  <h3 className="mt-8 text-2xl text-forest">{w.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{w.d}</p>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-32">
        <div className="container-lux grid gap-14 lg:grid-cols-[1fr_1.2fr]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading eyebrow="We treat…" title={<>Six areas of <em className="text-sage">care</em>.</>} text="From children’s recurring complaints to long-standing chronic conditions." />
            <Reveal delay={0.1} className="mt-8"><Button to="/treatments" variant="outline" arrow>Treatments & services</Button></Reveal>
          </div>
          <div className="divide-y divide-charcoal/10 border-y border-charcoal/10">
            {treatments.map((t, i) => (
              <Reveal key={t.slug} delay={i * 0.05}>
                <Link to={`/treatments/${t.slug}`} className="group flex items-center gap-5 py-6">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-sage/15 text-forest transition group-hover:bg-forest group-hover:text-ivory"><TreatmentIcon name={t.icon} className="h-5 w-5" /></span>
                  <div className="flex-1"><h3 className="text-2xl text-forest transition group-hover:translate-x-1">{t.name}</h3><p className="text-sm text-muted">{t.conditions.slice(0, 4).join(' · ')}</p></div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24 sm:pb-32">
        <div className="container-lux grid gap-4 md:grid-cols-2">
          {opds.map((o, i) => (
            <Reveal key={o.id} delay={i * 0.1} className={i ? 'rounded-[32px] bg-beige p-8 sm:p-10' : 'rounded-[32px] bg-forest p-8 text-ivory sm:p-10'}>
              <div className={i ? 'text-xs uppercase tracking-[0.2em] text-sage' : 'text-xs uppercase tracking-[0.2em] text-leaf'}>OPD · {o.days}</div>
              <h3 className={i ? 'mt-3 text-3xl text-forest' : 'mt-3 text-3xl'}>{o.name}</h3>
              <p className={i ? 'mt-3 text-sm text-muted' : 'mt-3 text-sm text-ivory/70'}>{o.address}</p>
              <p className={i ? 'mt-4 text-sm text-forest' : 'mt-4 text-sm'}>{o.hours.join('  ·  ')}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}

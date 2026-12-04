import { Award, Leaf, Sprout, TreePine } from 'lucide-react'
import { Button, Counter, PageHero, Reveal, SectionHeading } from '../../components/ui'
import { IMAGES, doctors } from '../../data/mock'
import { Link } from 'react-router-dom'

const milestones = [
  { y: '2004', t: 'A single room in Pune', d: 'Dr. Ananya Mehra opens a two-chair practice above a bookshop.' },
  { y: '2011', t: 'A team of four', d: 'Specialists in dermatology, paediatrics and women’s health join.' },
  { y: '2018', t: 'The Banyan Lane sanctuary', d: 'Our purpose-built clinic opens, designed around calm and natural light.' },
  { y: '2024', t: 'Digital care companion', d: 'Patient portal and WhatsApp reminders launch for continuity of care.' },
]

export default function About() {
  return (
    <>
      <PageHero eyebrow="About Vital Care" image={IMAGES.clinic} title={<>Twenty years of <em className="text-sage-light">listening</em> closely.</>}
        text="We began with a belief that medicine should make room for the whole person. That belief still shapes every consultation." />

      <section className="py-24 sm:py-32">
        <div className="container-lux grid gap-16 lg:grid-cols-[1fr_1fr] lg:items-center">
          <Reveal className="font-serif text-3xl leading-[1.35] text-forest sm:text-4xl">
            “A remedy is only as precise as our understanding of the person in front of us. <em className="text-sage">So we take time to understand.</em>”
            <div className="mt-8 flex items-center gap-4 font-sans text-base">
              <img src={doctors[0].photo} alt="" className="h-14 w-14 rounded-full object-cover" />
              <div><div className="font-medium text-forest">{doctors[0].name}</div><div className="text-sm text-muted">Founder</div></div>
            </div>
          </Reveal>
          <Reveal delay={0.15} className="space-y-5 text-lg leading-relaxed text-muted">
            <p>Vital Care is a classical homeopathy clinic devoted to chronic and constitutional care. Our doctors combine rigorous postgraduate training with the patience the discipline demands.</p>
            <p>We see families across generations — children with recurring colds, women navigating hormonal shifts, professionals living with stress, elders seeking comfort in movement.</p>
            <div className="grid grid-cols-3 gap-6 border-t border-charcoal/10 pt-8">
              {[[29, 'k+', 'Patients'], [4, '', 'Specialists'], [22, '', 'Years']].map(([n, s, l]) => (
                <div key={l as string}><div className="font-serif text-4xl text-forest"><Counter to={n as number} suffix={s as string} /></div><div className="mt-1 text-sm">{l}</div></div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-beige/50 py-24 sm:py-32">
        <div className="container-lux">
          <SectionHeading eyebrow="Our values" title="What guides our practice" align="center" />
          <div className="mt-16 grid gap-px overflow-hidden rounded-[32px] bg-charcoal/10 sm:grid-cols-2 lg:grid-cols-4">
            {[[Leaf, 'Gentleness', 'Remedies that work with the body, never against it.'], [Sprout, 'Patience', 'Healing has its own rhythm. We honour it.'], [TreePine, 'Integrity', 'Honest timelines, transparent expectations.'], [Award, 'Excellence', 'Continuous learning, careful documentation.']].map(([I, t, d], i) => {
              const Icon = I as typeof Leaf
              return (
                <Reveal key={i} delay={i * 0.08} className="bg-ivory p-8 sm:p-10">
                  <Icon className="h-7 w-7 text-sage" />
                  <h3 className="mt-8 text-2xl text-forest">{t as string}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{d as string}</p>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-32">
        <div className="container-lux grid gap-16 lg:grid-cols-[1fr_1.3fr]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading eyebrow="Our journey" title={<>From a single room to a <em className="text-sage">sanctuary</em>.</>} />
            <Reveal delay={0.1} className="mt-10 overflow-hidden rounded-[32px]"><img src={IMAGES.plants} alt="" className="h-72 w-full object-cover" /></Reveal>
          </div>
          <div className="relative border-l border-sage/30 pl-10">
            {milestones.map((m, i) => (
              <Reveal key={m.y} delay={i * 0.1} className="relative pb-16 last:pb-0">
                <span className="absolute -left-[46px] top-2 h-3 w-3 rounded-full bg-sage ring-8 ring-ivory" />
                <div className="font-serif text-6xl text-beige-dark">{m.y}</div>
                <h3 className="mt-2 text-3xl text-forest">{m.t}</h3>
                <p className="mt-3 max-w-md text-muted">{m.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24 sm:pb-32">
        <div className="container-lux">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading eyebrow="The team" title="Meet the doctors" />
            <Button to="/doctors" variant="outline" arrow>All doctors</Button>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {doctors.map((d, i) => (
              <Reveal key={d.slug} delay={i * 0.08}>
                <Link to={`/doctors/${d.slug}`} className="group block">
                  <div className="aspect-[3/4] overflow-hidden rounded-[28px]"><img src={d.photo} alt={d.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" /></div>
                  <h3 className="mt-4 text-xl text-forest">{d.name}</h3>
                  <p className="text-sm text-muted">{d.specialty}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

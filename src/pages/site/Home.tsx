import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowRight, ArrowUpRight, CalendarCheck, ChevronLeft, ChevronRight, Clock, HeartHandshake, Laptop, Leaf, MapPin, MessageCircle, Phone, Play,
  Quote, ShieldCheck, Sparkles, Stethoscope, Users,
} from 'lucide-react'
import { Badge, Blob, Button, Reveal, SectionHeading, cx, ease } from '../../components/ui'
import { TreatmentIcon } from '../../components/TreatmentIcon'
import { IMAGES, testimonials, treatments } from '../../data/mock'
import { clinic, doctor, mapEmbed, mapLink, opds, successStories, videoTestimonials, whyUs } from '../../data/clinic'

/* ---------- B. Hero ---------- */
function FloatingLeaf({ className, delay = 0 }: { className: string; delay?: number }) {
  return (
    <motion.svg aria-hidden viewBox="0 0 40 40" className={cx('pointer-events-none absolute text-leaf/40', className)}
      animate={{ y: [0, -18, 0], rotate: [0, 12, 0] }} transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay }}>
      <path d="M34 6C18 6 6 14 6 30c0 2 1 4 1 4s2-12 18-20C15 22 10 30 10 30s16 4 22-10c3-7 2-14 2-14z" fill="currentColor" />
    </motion.svg>
  )
}

function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const words = ['Gentle,', 'natural', '&', 'effective', 'healing.']
  const todayOpd = opds.find(o => o.dayNums.includes(new Date().getDay()))!

  return (
    <section ref={ref} className="relative overflow-hidden bg-forest-deep text-ivory">
      <div className="grain absolute inset-0" />
      <motion.div aria-hidden className="absolute -left-40 top-10 h-[520px] w-[520px] rounded-full bg-sage/25 blur-3xl" animate={{ x: [0, 60, 0], y: [0, 40, 0] }} transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }} />
      <motion.div aria-hidden className="absolute -right-20 bottom-0 h-[420px] w-[420px] rounded-full bg-leaf/15 blur-3xl" animate={{ x: [0, -50, 0], y: [0, -30, 0] }} transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }} />
      <FloatingLeaf className="left-[46%] top-32 h-10 w-10" />
      <FloatingLeaf className="bottom-40 left-[8%] h-7 w-7" delay={2} />
      <FloatingLeaf className="right-[6%] top-[22%] h-8 w-8" delay={4} />

      <div className="container-lux relative grid min-h-[100svh] items-center gap-12 pb-16 pt-32 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:pt-28">
        <motion.div style={{ y: textY }}>
          <motion.span initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, duration: 1, ease }} className="eyebrow text-leaf">
            {clinic.tagline}
          </motion.span>
          <h1 className="mt-6 text-[13vw] leading-[0.98] sm:text-7xl xl:text-[88px]">
            <span className="block overflow-hidden pb-1"><motion.span className="block font-sans text-[0.32em] font-light tracking-normal text-ivory/70" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ delay: 0.4, duration: 1, ease }}>Experience</motion.span></span>
            {words.map((w, i) => (
              <span key={i} className="inline-block overflow-hidden pb-2 align-bottom">
                <motion.span initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ delay: 0.5 + i * 0.08, duration: 1.1, ease }}
                  className={cx('inline-block', w === 'natural' && 'italic text-sage-light')}>{w}&nbsp;</motion.span>
              </span>
            ))}
          </h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 1, ease }} className="mt-6 max-w-xl text-lg leading-relaxed text-ivory/75">
            Classical and personalised homeopathy by <span className="text-ivory">{doctor.name}</span>, {doctor.qualification} — caring for chronic and lifestyle disorders, women’s health and children in Rajkot and Paddhari.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.25, duration: 1, ease }} className="mt-9 flex flex-wrap items-center gap-3">
            <Button to="/book" variant="light" size="lg" arrow>Book Appointment</Button>
            <Button to="/treatments" size="lg" className="!bg-ivory/10 ring-1 ring-ivory/25 hover:!bg-ivory/20">Explore Treatments</Button>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 1 }} className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-ivory/15 pt-6 text-sm text-ivory/70">
            <span className="flex items-center gap-2"><Laptop className="h-4 w-4 text-leaf" />Online consultation available</span>
            <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-leaf" />2 OPDs · Rajkot & Paddhari</span>
            <a href={clinic.phoneHref} className="flex items-center gap-2 hover:text-ivory"><Phone className="h-4 w-4 text-leaf" />{clinic.phone}</a>
          </motion.div>
        </motion.div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <motion.div initial={{ clipPath: 'inset(100% 0 0 0 round 240px 240px 32px 32px)' }} animate={{ clipPath: 'inset(0% 0 0 0 round 240px 240px 32px 32px)' }} transition={{ delay: 0.4, duration: 1.6, ease }}
            className="relative aspect-[4/5] overflow-hidden lg:ml-auto lg:max-w-[500px]">
            <motion.img style={{ y: imgY }} initial={{ scale: 1.2 }} animate={{ scale: 1.08 }} transition={{ duration: 2.4, ease }}
              src={IMAGES.remedies} alt="Homeopathic globules in glass vials" className="h-full w-full object-cover object-[70%_center]" />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/60 via-transparent to-transparent" />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5, duration: 1, ease }}
            className="absolute -left-2 bottom-10 flex items-center gap-3 rounded-2xl bg-ivory p-3 pr-5 text-charcoal shadow-lift sm:-left-8">
            <img src={doctor.photo} alt="" className="h-14 w-14 rounded-xl object-cover object-[58%_48%]" />
            <div><div className="font-serif text-lg leading-tight text-forest">{doctor.name}</div><div className="text-xs text-muted">{doctor.qualification} · {doctor.role}</div></div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.7, duration: 1, ease }}
            className="absolute -right-1 top-8 rounded-2xl bg-ivory/10 p-4 text-sm ring-1 ring-ivory/25 backdrop-blur-xl sm:right-0 lg:-right-6">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-leaf"><span className="relative flex h-2 w-2"><span className="absolute h-2 w-2 animate-ping rounded-full bg-leaf opacity-70" /><span className="h-2 w-2 rounded-full bg-leaf" /></span>OPD today</div>
            <div className="mt-2 font-serif text-lg">{todayOpd.name}</div>
            <div className="text-xs text-ivory/65">{todayOpd.hours.join(' · ')}</div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function Marquee() {
  const items = treatments.flatMap(t => t.conditions.slice(0, 3))
  return (
    <div className="overflow-hidden border-b border-charcoal/5 bg-ivory py-6" aria-label="Conditions we treat">
      <motion.div className="flex w-max gap-12" animate={{ x: ['0%', '-50%'] }} transition={{ duration: 50, ease: 'linear', repeat: Infinity }}>
        {[...items, ...items].map((t, i) => (
          <span key={i} className="flex items-center gap-12 whitespace-nowrap font-serif text-2xl italic text-forest/70 sm:text-3xl">{t}<Leaf className="h-4 w-4 text-leaf" /></span>
        ))}
      </motion.div>
    </div>
  )
}

/* ---------- C. Trust & introduction ---------- */
function Introduction() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="container-lux">
        <Reveal className="mx-auto max-w-4xl text-center">
          <span className="eyebrow justify-center">Expert homeopathic care in Rajkot</span>
          <p className="mt-8 font-serif text-3xl leading-[1.35] text-forest sm:text-[44px]">
            At VitalCare, the mission is simple — to <em className="text-sage">restore health naturally</em>, gently, deeply and effectively.
          </p>
        </Reveal>
        <div className="mt-20 grid gap-px overflow-hidden rounded-[32px] bg-charcoal/10 md:grid-cols-3">
          {[
            { icon: Leaf, k: 'The clinic', t: 'VitalCare Homeopathy Clinic', d: 'Two OPDs — Rajnagar Chowk, Rajkot (Mon–Sat) and Paddhari (Sunday) — with online consultations for patients who can’t visit.' },
            { icon: Stethoscope, k: 'The doctor', t: `${doctor.name}, ${doctor.qualification}`, d: 'Consulting Homeopath treating chronic and lifestyle disorders, known for a compassionate approach and sharp clinical insight.' },
            { icon: HeartHandshake, k: 'The philosophy', t: 'Classical & personalised', d: 'Traditional healing wisdom blended with modern patient care. Remedies are chosen for the individual — mind, body and emotions.' },
          ].map((c, i) => (
            <Reveal key={c.k} delay={i * 0.1} className="group bg-ivory p-8 transition-colors duration-500 hover:bg-white sm:p-10">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-sage/15 text-forest transition group-hover:bg-forest group-hover:text-ivory"><c.icon className="h-5 w-5" /></span>
              <div className="mt-8 text-xs uppercase tracking-[0.22em] text-sage">{c.k}</div>
              <h3 className="mt-2 text-2xl text-forest">{c.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{c.d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- D. Featured treatments ---------- */
function Treatments() {
  const [open, setOpen] = useState(0)
  return (
    <section className="bg-beige/40 py-24 sm:py-32">
      <div className="container-lux">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading eyebrow="We treat…" title={<>Care for <em className="text-sage">every age</em> and every concern.</>} text="Six areas of care, each built on detailed case-taking and individualised remedies." />
          <Reveal><Button to="/treatments" variant="outline" arrow>All treatments & services</Button></Reveal>
        </div>
        <Reveal className="mt-14 hidden h-[560px] gap-3 lg:flex">
          {treatments.map((t, i) => (
            <motion.div key={t.slug} tabIndex={open === i ? -1 : 0} role={open === i ? undefined : 'button'} aria-label={open === i ? undefined : `Show ${t.name}`} aria-expanded={open === i}
              onMouseEnter={() => setOpen(i)} onFocus={() => setOpen(i)} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpen(i) } }} animate={{ flex: open === i ? 4.2 : 1 }} transition={{ duration: 0.8, ease }}
              className="group relative min-w-0 overflow-hidden rounded-[32px]">
              <img src={t.image} alt="" className={cx('absolute inset-0 h-full w-full object-cover transition-transform duration-[1.5s]', open === i && 'scale-105')} />
              <div className={cx('absolute inset-0 transition-colors duration-700', open === i ? 'bg-gradient-to-t from-forest-deep/95 via-forest-deep/40 to-forest-deep/10' : 'bg-forest/75')} />
              <div className="absolute inset-0 flex flex-col justify-end p-7 text-ivory">
                <span className="absolute left-7 top-7 grid h-11 w-11 place-items-center rounded-full bg-ivory/10 ring-1 ring-ivory/25 backdrop-blur"><TreatmentIcon name={t.icon} className="h-5 w-5" /></span>
                <AnimatePresence mode="wait">
                  {open === i ? (
                    <motion.div key="o" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.6, delay: 0.15, ease }} className="max-w-md">
                      <h3 className="text-4xl leading-tight">{t.name}</h3>
                      <p className="mt-3 text-sm text-ivory/75">{t.tagline}</p>
                      <div className="mt-5 flex flex-wrap gap-2">{t.conditions.slice(0, 5).map(c => <span key={c} className="rounded-full bg-ivory/10 px-3 py-1 text-xs ring-1 ring-ivory/20 backdrop-blur">{c}</span>)}</div>
                      <Link to={`/treatments/${t.slug}`} className="mt-6 inline-flex items-center gap-2 rounded-full bg-ivory px-5 py-2.5 text-sm text-forest transition hover:bg-white">Explore treatment <ArrowUpRight className="h-4 w-4" /></Link>
                    </motion.div>
                  ) : (
                    <motion.h3 key="c" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="rotate-180 whitespace-nowrap text-2xl [writing-mode:vertical-rl]">{t.short}</motion.h3>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:hidden">
          {treatments.map((t, i) => (
            <Reveal key={t.slug} delay={(i % 2) * 0.08}>
              <Link to={`/treatments/${t.slug}`} className="group relative block h-72 overflow-hidden rounded-[28px]">
                <img src={t.image} alt="" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/95 via-forest-deep/30" />
                <span className="absolute left-5 top-5 grid h-10 w-10 place-items-center rounded-full bg-ivory/15 text-ivory backdrop-blur"><TreatmentIcon name={t.icon} className="h-4 w-4" /></span>
                <div className="absolute bottom-0 p-6 text-ivory">
                  <h3 className="text-2xl">{t.name}</h3>
                  <p className="mt-1 text-sm text-ivory/70">{t.conditions.slice(0, 3).join(' · ')}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- E. Meet our doctor ---------- */
function Doctor() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [50, -50])
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div ref={ref} className="container-lux grid items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -inset-4 rounded-t-full rounded-b-[48px] bg-gradient-to-b from-leaf/25 to-sage/10" />
          <motion.div style={{ y }} className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[40px]">
            <img src={doctor.photo} alt={`${doctor.name} at the VitalCare clinic`} className="h-full w-full scale-[1.55] object-cover object-[58%_47%]" />
          </motion.div>
          <Reveal delay={0.3} className="absolute -right-3 bottom-12 rounded-2xl bg-white px-5 py-4 shadow-lift sm:-right-10">
            <div className="text-[11px] uppercase tracking-[0.2em] text-sage">Qualification</div>
            <div className="mt-1 font-serif text-2xl text-forest">{doctor.qualification}</div>
          </Reveal>
        </div>
        <div>
          <SectionHeading eyebrow="Meet your doctor" title={<>{doctor.name}</>} />
          <Reveal delay={0.1}><p className="mt-3 text-xl italic text-sage">{doctor.qualification} · {doctor.role}</p></Reveal>
          <Reveal delay={0.15}><p className="mt-7 text-lg leading-relaxed text-muted">{doctor.bio}</p></Reveal>
          <Reveal delay={0.2} className="mt-7 border-l-2 border-leaf pl-6 font-serif text-xl italic leading-snug text-forest">“{doctor.mission}”</Reveal>
          <Reveal delay={0.25} className="mt-8 flex flex-wrap gap-2">{doctor.focus.map(f => <span key={f} className="rounded-full bg-white px-4 py-2 text-sm text-forest ring-1 ring-charcoal/10">{f}</span>)}</Reveal>
          <Reveal delay={0.3} className="mt-10 flex flex-wrap gap-3">
            <Button to="/book" arrow>Book with Dr. Sarvaiya</Button>
            <Button to="/doctor" variant="ghost">Full profile</Button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ---------- F. Why choose ---------- */
const whyIcons = [ShieldCheck, Sparkles, HeartHandshake, Laptop, Users]
function WhyUs() {
  return (
    <section className="relative overflow-hidden bg-forest py-24 text-ivory sm:py-32">
      <div className="grain absolute inset-0" />
      <Blob className="-right-40 top-0 h-[500px] w-[500px] bg-sage/25" />
      <div className="container-lux relative grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading light eyebrow="Why choose VitalCare" title={<>Patient-focused care, <em className="text-leaf">from infants to elders</em>.</>}
            text="Every consultation is personal. Every remedy is chosen for you — not just for your diagnosis." />
          <Reveal delay={0.2} className="mt-10"><Button to="/about" variant="light" arrow>About the clinic</Button></Reveal>
        </div>
        <div>
          {whyUs.map((w, i) => {
            const Icon = whyIcons[i]
            return (
              <Reveal key={w.t} delay={i * 0.07}>
                <div className="group grid grid-cols-[auto_1fr_auto] items-center gap-6 border-t border-ivory/15 py-8 last:border-b sm:gap-10">
                  <span className="font-serif text-sm text-ivory/40">0{i + 1}</span>
                  <div>
                    <h3 className="text-3xl transition-transform duration-500 group-hover:translate-x-2 sm:text-4xl">{w.t}</h3>
                    <p className="mt-2 text-ivory/65">{w.d}</p>
                  </div>
                  <span className="grid h-12 w-12 place-items-center rounded-full ring-1 ring-ivory/20 transition duration-500 group-hover:bg-leaf group-hover:text-forest-deep group-hover:ring-leaf"><Icon className="h-5 w-5" /></span>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ---------- G. How it works ---------- */
const steps = [
  { t: 'Book appointment', d: 'Choose the Rajkot or Paddhari OPD, or an online consultation.', icon: CalendarCheck },
  { t: 'Consultation', d: 'A detailed conversation about your health, history, mind and emotions.', icon: Stethoscope },
  { t: 'Personalised treatment', d: 'Remedies tailored to you, with clear guidance on how to take them.', icon: Leaf },
  { t: 'Follow-up', d: 'Regular reviews to track progress and adjust your treatment.', icon: MessageCircle },
]
function HowItWorks() {
  return (
    <section className="py-24 sm:py-32">
      <div className="container-lux">
        <SectionHeading eyebrow="How it works" title={<>Four calm steps to <em className="text-sage">feeling well</em>.</>} align="center" />
        <div className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
          <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.8, ease }}
            className="absolute left-[12%] right-[12%] top-8 hidden h-px origin-left bg-gradient-to-r from-leaf via-sage to-sage/20 md:block" />
          {steps.map((s, i) => (
            <Reveal key={s.t} delay={0.15 + i * 0.15} className="relative text-center">
              <div className="relative mx-auto grid h-16 w-16 place-items-center rounded-full bg-forest text-ivory ring-8 ring-ivory transition hover:scale-110"><s.icon className="h-6 w-6" /></div>
              <div className="mt-6 font-serif text-sm text-sage">Step 0{i + 1}</div>
              <h3 className="mt-1 text-2xl text-forest">{s.t}</h3>
              <p className="mx-auto mt-2 max-w-[240px] text-sm leading-relaxed text-muted">{s.d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- H. Patient stories & testimonials ---------- */
function Stories() {
  const [i, setI] = useState(0)
  const t = testimonials[i]
  const go = (d: number) => setI(v => (v + d + testimonials.length) % testimonials.length)
  const story = successStories[0]
  return (
    <section className="relative overflow-hidden bg-forest-deep py-24 text-ivory sm:py-32">
      <div className="grain absolute inset-0" />
      <div className="container-lux relative">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading light eyebrow="Patient stories" title={<>Real cases. <em className="text-leaf">Real follow-ups.</em></>} text="Success stories and video testimonials shared by VitalCare." />
          <Reveal><Button to="/stories" variant="light" arrow>All success stories</Button></Reveal>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.15fr_1fr]">
          <Reveal className="overflow-hidden rounded-[32px] bg-ivory text-charcoal">
            <div className="grid sm:grid-cols-[1fr_1.1fr]">
              <div className="grid grid-cols-2 gap-1 bg-beige p-1">
                {[story.before, story.after].map((s, k) => (
                  <div key={k} className="relative overflow-hidden rounded-2xl">
                    <img src={s.img} alt={`${story.title} report ${k ? 'after' : 'before'}`} className="h-56 w-full object-cover object-center sm:h-full" />
                    <span className={cx('absolute left-2 top-2 rounded-full px-2.5 py-1 text-[11px]', k ? 'bg-leaf text-white' : 'bg-charcoal/70 text-white')}>{k ? 'After' : 'Before'}</span>
                  </div>
                ))}
              </div>
              <div className="p-7 sm:p-8">
                <div className="text-xs uppercase tracking-[0.2em] text-sage">Featured case</div>
                <h3 className="mt-2 text-3xl text-forest">{story.title}</h3>
                <div className="text-sm text-muted">{story.local}</div>
                <div className="mt-6 space-y-3">
                  {[story.before, story.after].map((s, k) => (
                    <div key={k} className="flex items-center justify-between rounded-2xl bg-white p-3 ring-1 ring-charcoal/5">
                      <div><div className="text-[11px] text-muted">{'date' in s ? s.date : ''}</div><div className={cx('font-serif text-lg', k ? 'text-brand' : 'text-forest')}>{s.label}</div></div>
                      <span className={cx('h-2.5 w-2.5 rounded-full', k ? 'bg-leaf' : 'bg-charcoal/30')} />
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex items-end gap-2"><span className="font-serif text-6xl leading-none text-forest">{story.days}</span><span className="pb-1 text-sm text-muted">days between<br />reports</span></div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col rounded-[32px] bg-ivory/5 p-7 ring-1 ring-ivory/10 sm:p-9">
            <div className="flex items-center justify-between">
              <Quote className="h-8 w-8 text-leaf" />
              <Badge tone="Demo">Demo testimonial</Badge>
            </div>
            <div className="mt-4 flex-1">
              <AnimatePresence mode="wait">
                <motion.blockquote key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.55, ease }}>
                  <p className="font-serif text-2xl leading-snug sm:text-3xl">{t.quote}</p>
                  <footer className="mt-6 text-sm text-ivory/60">{t.name} · {t.city} · {t.condition}</footer>
                </motion.blockquote>
              </AnimatePresence>
            </div>
            <div className="mt-8 flex items-center gap-3">
              <div className="flex flex-1 gap-1.5">{testimonials.map((_, k) => <button key={k} onClick={() => setI(k)} aria-label={`Testimonial ${k + 1}`} aria-current={k === i} className="group flex-1 py-3"><span className={cx('block h-1 rounded-full transition', k === i ? 'bg-leaf' : 'bg-ivory/15 group-hover:bg-ivory/30')} /></button>)}</div>
              <button onClick={() => go(-1)} aria-label="Previous" className="grid h-10 w-10 place-items-center rounded-full ring-1 ring-ivory/25 transition hover:bg-ivory hover:text-forest"><ChevronLeft className="h-4 w-4" /></button>
              <button onClick={() => go(1)} aria-label="Next" className="grid h-10 w-10 place-items-center rounded-full ring-1 ring-ivory/25 transition hover:bg-ivory hover:text-forest"><ChevronRight className="h-4 w-4" /></button>
            </div>
          </Reveal>
        </div>

        <div className="no-scrollbar -mx-5 mt-6 flex gap-4 overflow-x-auto px-5 sm:mx-0 sm:grid sm:grid-cols-4 sm:overflow-visible sm:px-0">
          {videoTestimonials.map((v, k) => (
            <Reveal key={v.poster} delay={k * 0.06} className="w-[62%] shrink-0 sm:w-auto">
              <a href={clinic.instagram} target="_blank" rel="noreferrer" className="group relative block aspect-[9/14] overflow-hidden rounded-[24px]">
                <img src={v.poster} alt={v.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/90 via-transparent" />
                <span className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-ivory/90 text-forest transition group-hover:scale-110"><Play className="h-5 w-5 fill-current" /></span>
                <div className="absolute bottom-0 p-4 text-sm">{v.title}<div className="text-xs text-ivory/60">Video testimonial</div></div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- I. Appointment CTA ---------- */
function BookingCTA() {
  const nav = useNavigate()
  const [loc, setLoc] = useState('rajkot')
  return (
    <section className="py-24 sm:py-32">
      <div className="container-lux">
        <Reveal className="relative overflow-hidden rounded-[40px] bg-beige">
          <img src={IMAGES.botanical} alt="" className="absolute inset-y-0 right-0 hidden h-full w-1/2 object-cover lg:block" />
          <div className="absolute inset-y-0 right-0 hidden w-1/2 bg-gradient-to-r from-beige via-beige/40 to-transparent lg:block" />
          <div className="relative grid gap-10 p-8 sm:p-14 lg:grid-cols-[1fr_1fr] lg:p-16">
            <div>
              <span className="eyebrow">Book your consultation</span>
              <h2 className="mt-6 text-4xl leading-[1.05] text-forest sm:text-6xl">Begin your <em className="text-sage">healing</em> journey.</h2>
              <p className="mt-5 max-w-md text-muted">Visit an OPD or consult online. Choose a location to see its timings, then pick your slot.</p>
              <div className="mt-8 space-y-3">
                {[...opds.map(o => ({ id: o.id, name: o.name, sub: `${o.days} · ${o.hours.join(' · ')}` })), { id: 'online', name: 'Online consultation', sub: 'Consult from home' }].map(o => (
                  <button key={o.id} onClick={() => setLoc(o.id)} className={cx('flex w-full max-w-md items-center gap-4 rounded-2xl p-4 text-left transition', loc === o.id ? 'bg-forest text-ivory shadow-lift' : 'bg-ivory/70 hover:bg-ivory')}>
                    <span className={cx('grid h-10 w-10 shrink-0 place-items-center rounded-full', loc === o.id ? 'bg-ivory/15' : 'bg-sage/15 text-forest')}>{o.id === 'online' ? <Laptop className="h-4 w-4" /> : <MapPin className="h-4 w-4" />}</span>
                    <span><span className={cx('block font-medium', loc !== o.id && 'text-forest')}>{o.name}</span><span className={cx('block text-xs', loc === o.id ? 'text-ivory/65' : 'text-muted')}>{o.sub}</span></span>
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-end lg:justify-end">
              <div className="w-full max-w-sm rounded-3xl bg-ivory/95 p-6 shadow-lift backdrop-blur sm:p-8">
                <div className="font-serif text-2xl text-forest">Ready when you are</div>
                <p className="mt-1 text-sm text-muted">Takes about a minute.</p>
                <Button className="mt-6 w-full" size="lg" arrow onClick={() => nav(`/book?location=${loc}`)}>Choose a time</Button>
                <a href={clinic.phoneHref} className="mt-3 flex w-full items-center justify-center gap-2 rounded-full py-3 text-sm text-forest ring-1 ring-charcoal/10 transition hover:bg-white"><Phone className="h-4 w-4" />Or call {clinic.phone}</a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------- J. Contact ---------- */
function Contact() {
  const [o, setO] = useState(0)
  const opd = opds[o]
  return (
    <section className="pb-24 sm:pb-32">
      <div className="container-lux">
        <div className="grid gap-6 lg:grid-cols-[1fr_1.25fr]">
          <div>
            <SectionHeading eyebrow="Visit or reach us" title={<>We’re here to <em className="text-sage">help</em>.</>} />
            <Reveal delay={0.1} className="mt-8 grid gap-3 sm:grid-cols-2">
              <a href={clinic.phoneHref} className="card group p-5 transition hover:-translate-y-0.5 hover:shadow-lift"><Phone className="h-5 w-5 text-sage" /><div className="mt-4 text-xs text-muted">Call</div><div className="text-forest">{clinic.phone}</div></a>
              <a href={clinic.whatsapp} target="_blank" rel="noreferrer" className="card group p-5 transition hover:-translate-y-0.5 hover:shadow-lift"><MessageCircle className="h-5 w-5 text-[#25D366]" /><div className="mt-4 text-xs text-muted">WhatsApp</div><div className="text-forest">Chat with the clinic</div></a>
            </Reveal>
            <Reveal delay={0.15} className="mt-3 flex gap-1 rounded-full bg-beige/60 p-1">
              {opds.map((x, k) => <button key={x.id} onClick={() => setO(k)} className={cx('flex-1 rounded-full py-2.5 text-sm transition', o === k ? 'bg-forest text-ivory' : 'text-forest/70')}>{x.id === 'rajkot' ? 'Rajkot' : 'Paddhari'}</button>)}
            </Reveal>
            <Reveal delay={0.2} className="card mt-3 p-6">
              <AnimatePresence mode="wait">
                <motion.div key={opd.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                  <div className="flex gap-3"><MapPin className="mt-1 h-5 w-5 shrink-0 text-sage" /><div><div className="font-serif text-xl text-forest">{opd.venue}</div><div className="mt-1 text-sm text-muted">{opd.address}</div></div></div>
                  <div className="mt-5 flex gap-3 border-t border-charcoal/5 pt-5"><Clock className="mt-0.5 h-5 w-5 shrink-0 text-sage" /><div className="text-sm"><div className="text-forest">{opd.days}</div><div className="text-muted">{opd.hours.join('  ·  ')}</div></div></div>
                </motion.div>
              </AnimatePresence>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="relative min-h-[380px] overflow-hidden rounded-[32px] bg-beige ring-1 ring-charcoal/5">
            <iframe key={opd.id} title={`Map — ${opd.name}`} src={mapEmbed(opd.mapQuery)} loading="lazy" className="absolute inset-0 h-full w-full border-0 grayscale-[35%]" referrerPolicy="no-referrer-when-downgrade" />
            <a href={mapLink(opd)} target="_blank" rel="noreferrer" className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-forest px-4 py-2.5 text-sm text-ivory shadow-lift">Open in Google Maps <ArrowRight className="h-4 w-4" /></a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Introduction />
      <Treatments />
      <Doctor />
      <WhyUs />
      <HowItWorks />
      <Stories />
      <BookingCTA />
      <Contact />
    </>
  )
}

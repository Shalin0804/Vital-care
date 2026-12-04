import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, CalendarCheck, ChevronLeft, ChevronRight, Clock, Feather, FlaskConical, HeartHandshake, Leaf, MessageCircle, Play, ShieldCheck, Sparkles, Stethoscope, Users } from 'lucide-react'
import { Blob, Button, Counter, Reveal, SectionHeading, Stars, cx, ease } from '../../components/ui'
import { IMAGES, articles, doctors, testimonials, treatments } from '../../data/mock'

const heroWords = ['Gentle', 'healing,', 'rooted', 'in', 'the', 'whole', 'of', 'you.']

function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1.2])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section ref={ref} className="relative flex min-h-[100svh] flex-col overflow-hidden bg-forest-deep text-ivory">
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <motion.img initial={{ opacity: 0, scale: 1.1 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 2.2, ease }}
          src={IMAGES.hero} alt="Woman meditating in soft morning light" className="h-full w-full object-cover object-[60%_center]" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-forest-deep via-forest-deep/75 to-forest-deep/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-transparent to-forest-deep/40" />
      <div className="grain absolute inset-0" />

      <motion.div style={{ opacity: fade }} className="container-lux relative flex flex-1 flex-col justify-center pb-40 pt-36 sm:pb-44">
        <motion.span initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, duration: 1, ease }} className="eyebrow text-sage-light">
          Classical Homeopathy · Est. 2004
        </motion.span>
        <h1 className="mt-7 max-w-4xl text-[13vw] leading-[0.98] sm:text-7xl lg:text-[96px]">
          {heroWords.map((w, i) => (
            <span key={i} className="inline-block overflow-hidden pb-2 align-bottom">
              <motion.span initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ delay: 0.5 + i * 0.07, duration: 1.1, ease }}
                className={cx('inline-block', (w === 'whole') && 'italic text-sage-light')}>{w}&nbsp;</motion.span>
            </span>
          ))}
        </h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 1, ease }} className="mt-7 max-w-lg text-lg leading-relaxed text-ivory/75">
          Individualised remedies for chronic and everyday concerns — prescribed with patience by doctors who listen to your whole story.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.35, duration: 1, ease }} className="mt-10 flex flex-wrap items-center gap-4">
          <Button to="/book" variant="light" size="lg" arrow>Book a Consultation</Button>
          <Link to="/about" className="group flex items-center gap-3 text-sm text-ivory/85">
            <span className="grid h-12 w-12 place-items-center rounded-full ring-1 ring-ivory/30 transition group-hover:bg-ivory group-hover:text-forest"><Play className="h-4 w-4 fill-current" /></span>
            Our philosophy
          </Link>
        </motion.div>
      </motion.div>

      {/* floating availability card */}
      <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.6, duration: 1.1, ease }}
        className="absolute right-10 top-[34%] hidden w-72 rounded-3xl bg-ivory/10 p-5 ring-1 ring-ivory/20 backdrop-blur-xl xl:block">
        <div className="flex items-center gap-3">
          <img src={doctors[0].photo} alt="" className="h-11 w-11 rounded-full object-cover ring-2 ring-ivory/40" />
          <div><div className="text-sm font-medium">{doctors[0].name}</div><div className="text-xs text-ivory/60">Next available</div></div>
          <span className="ml-auto flex h-2.5 w-2.5"><span className="absolute h-2.5 w-2.5 animate-ping rounded-full bg-sage-light opacity-70" /><span className="h-2.5 w-2.5 rounded-full bg-sage-light" /></span>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
          {['10:15', '11:45', '15:00'].map(t => <Link key={t} to="/book" className="rounded-xl bg-ivory/10 py-2 transition hover:bg-ivory hover:text-forest">{t}</Link>)}
        </div>
        <div className="mt-3 text-[11px] text-ivory/50">Tomorrow · In-clinic or video</div>
      </motion.div>

      {/* stats strip */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8, duration: 1 }} className="absolute inset-x-0 bottom-0">
        <div className="container-lux">
          <div className="grid grid-cols-3 border-t border-ivory/15 py-6 sm:py-8">
            {[[22, '+', 'Years of practice'], [29, 'k+', 'Patients cared for'], [96, '%', 'Report improvement']].map(([n, s, l], i) => (
              <div key={i} className={cx('px-2 sm:px-6', i > 0 && 'border-l border-ivory/15')}>
                <div className="font-serif text-3xl sm:text-5xl"><Counter to={n as number} suffix={s as string} /></div>
                <div className="mt-1 text-[11px] text-ivory/55 sm:text-sm">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}

function Marquee() {
  const items = ['Eczema', 'PCOS', 'Asthma', 'Migraine', 'Anxiety', 'Insomnia', 'Arthritis', 'Thyroid', 'IBS', 'Allergies', 'Psoriasis', 'Hair fall']
  return (
    <div className="overflow-hidden border-b border-charcoal/5 bg-ivory py-6">
      <motion.div className="flex w-max gap-12" animate={{ x: ['0%', '-50%'] }} transition={{ duration: 40, ease: 'linear', repeat: Infinity }}>
        {[...items, ...items].map((t, i) => (
          <span key={i} className="flex items-center gap-12 font-serif text-2xl italic text-forest/70 sm:text-3xl">{t}<Leaf className="h-4 w-4 text-sage" /></span>
        ))}
      </motion.div>
    </div>
  )
}

function About() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y1 = useTransform(scrollYProgress, [0, 1], [60, -60])
  const y2 = useTransform(scrollYProgress, [0, 1], [-30, 50])
  return (
    <section className="relative overflow-hidden py-24 sm:py-36">
      <div ref={ref} className="container-lux grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
        <div className="relative h-[520px] sm:h-[620px]">
          <motion.div style={{ y: y1 }} className="absolute left-0 top-0 h-[78%] w-[72%] overflow-hidden rounded-[48px_48px_200px_48px]">
            <img src={IMAGES.clinic} alt="Our clinic consultation room" className="h-full w-full object-cover" />
          </motion.div>
          <motion.div style={{ y: y2 }} className="absolute bottom-0 right-0 h-[52%] w-[54%] overflow-hidden rounded-[160px_40px_40px_40px] ring-8 ring-ivory">
            <img src={IMAGES.herbs} alt="Herbal remedies preparation" className="h-full w-full object-cover" />
          </motion.div>
          <Reveal delay={0.3} className="absolute bottom-[18%] left-[6%] z-10 rounded-2xl bg-white p-4 shadow-lift">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-sage/15 text-forest"><ShieldCheck className="h-5 w-5" /></span>
              <div><div className="text-sm font-medium text-forest">Govt. registered</div><div className="text-xs text-muted">Ministry of AYUSH certified</div></div>
            </div>
          </Reveal>
          <svg className="absolute -right-6 top-6 h-28 w-28 animate-[spin_30s_linear_infinite] text-sage" viewBox="0 0 100 100" aria-hidden>
            <defs><path id="c" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" /></defs>
            <text className="fill-current text-[10.5px] uppercase tracking-[0.3em]"><textPath href="#c">Like cures like · Since 2004 · </textPath></text>
          </svg>
        </div>
        <div>
          <SectionHeading eyebrow="About the clinic" title={<>A sanctuary for <em className="text-sage">unhurried</em> medicine.</>}
            text="For two decades, Vital Care has offered something rare: time. Our first consultations last up to ninety minutes, because a remedy can only be as precise as our understanding of you." />
          <Reveal delay={0.15} className="mt-10 grid grid-cols-2 gap-8 border-t border-charcoal/10 pt-8">
            <div><div className="font-serif text-5xl text-forest"><Counter to={90} /><span className="text-sage">′</span></div><p className="mt-2 text-sm text-muted">Minute first consultation, every time</p></div>
            <div><div className="font-serif text-5xl text-forest"><Counter to={4} /><span className="text-sage">.9</span></div><p className="mt-2 text-sm text-muted">Average rating from 2,400+ reviews</p></div>
          </Reveal>
          <Reveal delay={0.25} className="mt-10"><Button to="/about" variant="outline" arrow>Discover our story</Button></Reveal>
        </div>
      </div>
    </section>
  )
}

const principles = [
  { n: '01', t: 'Individualised, never generic', d: 'Two people with migraines may receive entirely different remedies. We treat the person, not the label.', icon: Feather },
  { n: '02', t: 'Root cause over suppression', d: 'Symptoms are signals. We work to restore the vital balance that produces them — so relief lasts.', icon: Leaf },
  { n: '03', t: 'Safe for every stage of life', d: 'Gentle, non-toxic remedies suitable for infants, expectant mothers and elders alike.', icon: HeartHandshake },
  { n: '04', t: 'Evidence-informed practice', d: 'Classical principles supported by modern diagnostics, careful records and measurable progress.', icon: FlaskConical },
]

function Philosophy() {
  const [active, setActive] = useState(0)
  return (
    <section className="relative overflow-hidden bg-forest py-24 text-ivory sm:py-36">
      <div className="grain absolute inset-0" />
      <Blob className="-left-40 top-20 h-[500px] w-[500px] bg-sage/25" />
      <div className="container-lux relative grid gap-16 lg:grid-cols-[1fr_1.2fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading light eyebrow="Our philosophy" title={<>Medicine that <em className="text-sage-light">honours</em> the body’s own wisdom.</>}
            text="Homeopathy rests on a simple, elegant principle: stimulate the body’s innate capacity to heal. Our practice is built around four commitments." />
          <Reveal delay={0.2} className="mt-10 hidden overflow-hidden rounded-[32px] lg:block">
            <AnimatePresence mode="wait">
              <motion.img key={active} src={[IMAGES.bottles, IMAGES.leaves, IMAGES.yoga, IMAGES.botanical][active]} alt=""
                initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8, ease }} className="h-64 w-full object-cover" />
            </AnimatePresence>
          </Reveal>
        </div>
        <div>
          {principles.map((p, i) => (
            <Reveal key={p.n} delay={i * 0.08}>
              <button onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)}
                className="group grid w-full grid-cols-[auto_1fr] gap-6 border-t border-ivory/15 py-10 text-left last:border-b sm:gap-10">
                <span className={cx('font-serif text-sm transition-colors', active === i ? 'text-sage-light' : 'text-ivory/40')}>{p.n}</span>
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <h3 className={cx('text-3xl transition-colors duration-500 sm:text-4xl', active === i ? 'text-ivory' : 'text-ivory/55')}>{p.t}</h3>
                    <span className={cx('grid h-12 w-12 shrink-0 place-items-center rounded-full ring-1 transition-all duration-500', active === i ? 'bg-sage-light text-forest ring-sage-light' : 'ring-ivory/20')}><p.icon className="h-5 w-5" /></span>
                  </div>
                  <motion.p initial={false} animate={{ height: active === i ? 'auto' : 0, opacity: active === i ? 1 : 0 }} transition={{ duration: 0.5, ease }} className="max-w-lg overflow-hidden text-ivory/65">
                    <span className="block pt-4 leading-relaxed">{p.d}</span>
                  </motion.p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Treatments() {
  const [open, setOpen] = useState(0)
  const list = treatments.slice(0, 5)
  return (
    <section className="py-24 sm:py-36">
      <div className="container-lux">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading eyebrow="Featured treatments" title={<>Care tailored to <em className="text-sage">every</em> concern.</>} />
          <Reveal><Button to="/treatments" variant="outline" arrow>View all treatments</Button></Reveal>
        </div>
        {/* Expanding panels on desktop */}
        <Reveal className="mt-16 hidden h-[560px] gap-3 lg:flex">
          {list.map((t, i) => (
            <motion.div key={t.slug} onMouseEnter={() => setOpen(i)} animate={{ flex: open === i ? 4 : 1 }} transition={{ duration: 0.8, ease }}
              className="group relative min-w-0 cursor-pointer overflow-hidden rounded-[32px]">
              <Link to={`/treatments/${t.slug}`} className="absolute inset-0 z-10" aria-label={t.name} />
              <img src={t.image} alt="" className={cx('absolute inset-0 h-full w-full object-cover transition-transform duration-[1.5s]', open === i && 'scale-105')} />
              <div className={cx('absolute inset-0 transition-colors duration-700', open === i ? 'bg-gradient-to-t from-forest-deep/95 via-forest-deep/30 to-transparent' : 'bg-forest/70')} />
              <div className="absolute inset-0 flex flex-col justify-end p-8 text-ivory">
                <span className={cx('absolute left-8 top-8 font-serif text-sm transition-opacity', open === i ? 'opacity-70' : 'opacity-50')}>0{i + 1}</span>
                <AnimatePresence mode="wait">
                  {open === i ? (
                    <motion.div key="open" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.6, delay: 0.2, ease }} className="max-w-md">
                      <span className="text-xs uppercase tracking-[0.25em] text-sage-light">{t.category}</span>
                      <h3 className="mt-3 text-4xl">{t.name}</h3>
                      <p className="mt-3 text-ivory/70">{t.description}</p>
                      <div className="mt-5 flex flex-wrap gap-2">{t.conditions.slice(0, 4).map(c => <span key={c} className="rounded-full bg-ivory/10 px-3 py-1 text-xs ring-1 ring-ivory/20 backdrop-blur">{c}</span>)}</div>
                      <span className="mt-6 inline-flex items-center gap-2 text-sm">Explore treatment <ArrowUpRight className="h-4 w-4" /></span>
                    </motion.div>
                  ) : (
                    <motion.h3 key="closed" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="whitespace-nowrap text-2xl [writing-mode:vertical-rl] rotate-180">{t.name}</motion.h3>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </Reveal>
        {/* Swipe rail on mobile/tablet */}
        <div className="no-scrollbar -mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 sm:-mx-8 sm:px-8 lg:hidden">
          {list.map(t => (
            <Link key={t.slug} to={`/treatments/${t.slug}`} className="relative h-[440px] w-[80%] shrink-0 snap-start overflow-hidden rounded-[28px] sm:w-[45%]">
              <img src={t.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/95 via-forest-deep/20" />
              <div className="absolute bottom-0 p-6 text-ivory">
                <span className="text-[11px] uppercase tracking-[0.25em] text-sage-light">{t.category}</span>
                <h3 className="mt-2 text-3xl">{t.name}</h3>
                <p className="mt-2 text-sm text-ivory/70">{t.tagline}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

function Doctors() {
  const [i, setI] = useState(0)
  const d = doctors[i]
  return (
    <section className="relative overflow-hidden bg-beige/50 py-24 sm:py-36">
      <div className="container-lux">
        <SectionHeading eyebrow="Meet our doctors" title={<>Physicians who <em className="text-sage">listen</em> first.</>} align="center" />
        <div className="mt-16 grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md">
            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-t-full rounded-b-[40px] bg-sage/30" />
            <div className="relative h-full overflow-hidden rounded-t-full rounded-b-[40px] bg-sage/20">
              <AnimatePresence mode="wait">
                <motion.img key={d.slug} src={d.photo} alt={d.name} initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7, ease }} className="h-full w-full object-cover" />
              </AnimatePresence>
            </div>
            <motion.div key={d.slug + 'b'} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="absolute -left-4 bottom-10 rounded-2xl bg-white px-4 py-3 shadow-lift sm:-left-10">
              <div className="flex items-center gap-2"><Stars /><span className="text-sm font-medium text-forest">{d.rating}</span></div>
              <div className="mt-1 text-xs text-muted">{d.patients.toLocaleString('en-IN')}+ patients</div>
            </motion.div>
          </div>
          <div>
            <AnimatePresence mode="wait">
              <motion.div key={d.slug} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.5, ease }}>
                <span className="text-xs uppercase tracking-[0.25em] text-sage">{d.title}</span>
                <h3 className="mt-3 text-4xl text-forest sm:text-5xl">{d.name}</h3>
                <p className="mt-2 text-lg italic text-muted">{d.specialty} · {d.experience} years</p>
                <p className="mt-6 max-w-lg leading-relaxed text-muted">{d.bio}</p>
                <div className="mt-6 flex flex-wrap gap-2">{d.focus.map(f => <span key={f} className="rounded-full bg-white px-3 py-1.5 text-xs text-forest ring-1 ring-charcoal/5">{f}</span>)}</div>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button to={`/book?doctor=${d.slug}`} arrow>Book with {d.name.split(' ')[1]}</Button>
                  <Button to={`/doctors/${d.slug}`} variant="ghost">View profile</Button>
                </div>
              </motion.div>
            </AnimatePresence>
            <div className="mt-12 grid grid-cols-4 gap-3 border-t border-charcoal/10 pt-8">
              {doctors.map((doc, k) => (
                <button key={doc.slug} onClick={() => setI(k)} className="group text-left" aria-label={doc.name}>
                  <div className={cx('aspect-square overflow-hidden rounded-2xl transition-all duration-500', k === i ? 'ring-2 ring-forest ring-offset-4 ring-offset-beige' : 'opacity-60 grayscale group-hover:opacity-100 group-hover:grayscale-0')}>
                    <img src={doc.photo} alt="" className="h-full w-full object-cover" />
                  </div>
                  <div className="mt-3 hidden text-xs text-forest sm:block">{doc.name}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function WhyUs() {
  return (
    <section className="py-24 sm:py-36">
      <div className="container-lux">
        <SectionHeading eyebrow="Why Vital Care" title={<>The difference is in the <em className="text-sage">details</em>.</>} />
        <div className="mt-16 grid gap-4 md:grid-cols-6 md:grid-rows-[260px_260px]">
          <Reveal className="group relative overflow-hidden rounded-[32px] md:col-span-3 md:row-span-2">
            <img src={IMAGES.consult} alt="" className="absolute inset-0 h-full w-full object-cover transition duration-[1.5s] group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/30 to-transparent" />
            <div className="relative flex h-full min-h-[380px] flex-col justify-end p-8 text-ivory sm:p-10">
              <Stethoscope className="h-8 w-8 text-sage-light" />
              <h3 className="mt-5 text-4xl">Unhurried consultations</h3>
              <p className="mt-3 max-w-sm text-ivory/70">Ninety minutes for your first visit. Thirty for every follow-up. Never a rushed prescription.</p>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="rounded-[32px] bg-forest p-8 text-ivory md:col-span-3">
            <div className="flex h-full flex-col justify-between gap-6">
              <MessageCircle className="h-7 w-7 text-sage-light" />
              <div><h3 className="text-2xl">WhatsApp care companion</h3><p className="mt-2 text-sm text-ivory/65">Gentle reminders for doses and follow-ups, plus direct access to your care team between visits.</p></div>
            </div>
          </Reveal>
          <Reveal delay={0.15} className="rounded-[32px] bg-beige p-8 md:col-span-2">
            <div className="font-serif text-6xl text-forest"><Counter to={100} />%</div>
            <p className="mt-3 text-sm text-muted">Natural, non-habit-forming remedies</p>
          </Reveal>
          <Reveal delay={0.2} className="flex flex-col justify-between rounded-[32px] bg-white p-8 shadow-soft ring-1 ring-charcoal/5 md:col-span-1">
            <Sparkles className="h-6 w-6 text-sage" />
            <p className="mt-6 text-sm font-medium text-forest">Digital records & progress tracking</p>
          </Reveal>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {[[Users, 'Family-friendly care', 'From newborns to grandparents, under one roof.'], [Clock, 'Flexible scheduling', 'Evenings, Saturdays and video consultations.'], [ShieldCheck, 'Certified & registered', 'AYUSH-registered doctors with postgraduate training.']].map(([I, t, d], k) => {
            const Icon = I as typeof Users
            return (
              <Reveal key={k} delay={k * 0.08} className="flex gap-5 rounded-[28px] border border-charcoal/10 p-7 transition hover:border-sage/50 hover:bg-white">
                <Icon className="h-6 w-6 shrink-0 text-sage" />
                <div><h4 className="font-serif text-xl text-forest">{t as string}</h4><p className="mt-1.5 text-sm text-muted">{d as string}</p></div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

const steps = [
  { t: 'Choose your doctor', d: 'Browse specialists or let us match you based on your concern.', icon: Users },
  { t: 'Pick a time', d: 'In-clinic or video. Instant confirmation on WhatsApp.', icon: CalendarCheck },
  { t: 'Deep consultation', d: 'A detailed conversation about your health, history and temperament.', icon: Stethoscope },
  { t: 'Your remedy & plan', d: 'Personalised remedies, follow-up schedule and progress tracking in your portal.', icon: Leaf },
]

function HowItWorks() {
  return (
    <section className="relative overflow-hidden bg-ivory pb-24 sm:pb-36">
      <div className="container-lux">
        <div className="rounded-[40px] bg-white p-8 shadow-soft ring-1 ring-charcoal/5 sm:p-14">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading eyebrow="How appointments work" title={<>Four calm steps to <em className="text-sage">feeling well</em>.</>} />
            <Reveal><Button to="/book" arrow>Start booking</Button></Reveal>
          </div>
          <div className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
            <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.8, ease }}
              className="absolute left-0 right-0 top-7 hidden h-px origin-left bg-gradient-to-r from-sage via-sage/50 to-transparent md:block" />
            {steps.map((s, i) => (
              <Reveal key={s.t} delay={0.2 + i * 0.15} className="relative">
                <div className="relative grid h-14 w-14 place-items-center rounded-full bg-forest text-ivory ring-8 ring-white"><s.icon className="h-5 w-5" /></div>
                <div className="mt-6 font-serif text-sm text-sage">Step 0{i + 1}</div>
                <h4 className="mt-1 text-2xl text-forest">{s.t}</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  const [i, setI] = useState(0)
  const t = testimonials[i]
  const go = (d: number) => setI(v => (v + d + testimonials.length) % testimonials.length)
  return (
    <section className="relative overflow-hidden bg-forest-deep py-24 text-ivory sm:py-36">
      <div className="grain absolute inset-0" />
      <Blob className="right-0 top-0 h-[600px] w-[600px] bg-sage/20" />
      <div className="container-lux relative">
        <div className="flex items-center justify-between">
          <span className="eyebrow text-sage-light">Patient stories</span>
          <div className="flex gap-2">
            <button onClick={() => go(-1)} aria-label="Previous" className="grid h-12 w-12 place-items-center rounded-full ring-1 ring-ivory/25 transition hover:bg-ivory hover:text-forest"><ChevronLeft className="h-5 w-5" /></button>
            <button onClick={() => go(1)} aria-label="Next" className="grid h-12 w-12 place-items-center rounded-full ring-1 ring-ivory/25 transition hover:bg-ivory hover:text-forest"><ChevronRight className="h-5 w-5" /></button>
          </div>
        </div>
        <div className="mt-12 min-h-[320px] sm:min-h-[280px]">
          <AnimatePresence mode="wait">
            <motion.blockquote key={i} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.7, ease }}>
              <span className="font-serif text-8xl leading-none text-sage-light/50">“</span>
              <p className="-mt-8 max-w-5xl font-serif text-3xl leading-[1.25] sm:text-5xl">{t.quote}</p>
              <footer className="mt-10 flex items-center gap-4">
                <img src={t.photo} alt={t.name} className="h-14 w-14 rounded-full object-cover ring-2 ring-sage-light/50" />
                <div><div className="font-medium">{t.name}</div><div className="text-sm text-ivory/55">{t.role} · Treated for {t.condition}</div></div>
                <Stars className="ml-auto hidden sm:flex" />
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>
        <div className="mt-12 flex gap-2">
          {testimonials.map((_, k) => (
            <button key={k} onClick={() => setI(k)} aria-label={`Story ${k + 1}`} className="h-1 flex-1 overflow-hidden rounded-full bg-ivory/15">
              <motion.span className="block h-full bg-sage-light" initial={false} animate={{ width: k === i ? '100%' : k < i ? '100%' : '0%', opacity: k === i ? 1 : 0.4 }} transition={{ duration: 0.6 }} />
            </button>
          ))}
        </div>
        <div className="mt-10"><Link to="/testimonials" className="inline-flex items-center gap-2 text-sm text-ivory/70 hover:text-ivory">Read all stories <ArrowRight className="h-4 w-4" /></Link></div>
      </div>
    </section>
  )
}

function Articles() {
  const [feat, ...rest] = articles
  return (
    <section className="py-24 sm:py-36">
      <div className="container-lux">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading eyebrow="The Journal" title={<>Notes on <em className="text-sage">living well</em>.</>} />
          <Reveal><Button to="/blog" variant="outline" arrow>All articles</Button></Reveal>
        </div>
        <div className="mt-16 grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <Reveal>
            <Link to={`/blog/${feat.slug}`} className="group block">
              <div className="aspect-[16/11] overflow-hidden rounded-[32px]"><img src={feat.image} alt="" className="h-full w-full object-cover transition duration-[1.2s] group-hover:scale-105" /></div>
              <div className="mt-6 flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-sage"><span>{feat.category}</span><span className="h-px w-6 bg-sage" /><span>{feat.read} min read</span></div>
              <h3 className="mt-3 text-3xl text-forest transition group-hover:text-sage sm:text-4xl">{feat.title}</h3>
              <p className="mt-3 max-w-xl text-muted">{feat.excerpt}</p>
            </Link>
          </Reveal>
          <div className="divide-y divide-charcoal/10">
            {rest.slice(0, 3).map((a, k) => (
              <Reveal key={a.slug} delay={k * 0.1}>
                <Link to={`/blog/${a.slug}`} className="group grid grid-cols-[1fr_110px] gap-5 py-7 first:pt-0 sm:grid-cols-[1fr_140px]">
                  <div>
                    <div className="text-xs uppercase tracking-[0.2em] text-sage">{a.category}</div>
                    <h4 className="mt-2 text-xl leading-snug text-forest transition group-hover:text-sage sm:text-2xl">{a.title}</h4>
                    <div className="mt-3 text-xs text-muted">{a.author} · {a.date}</div>
                  </div>
                  <div className="aspect-square overflow-hidden rounded-2xl"><img src={a.image} alt="" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" /></div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function BookingCTA() {
  const nav = useNavigate()
  return (
    <section className="pb-24 sm:pb-36">
      <div className="container-lux">
        <Reveal className="relative overflow-hidden rounded-[40px] bg-forest">
          <img src={IMAGES.botanical} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-forest via-forest/90 to-forest/40" />
          <div className="relative grid gap-10 p-8 sm:p-14 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:p-20">
            <div className="text-ivory">
              <span className="eyebrow text-sage-light">Your first step</span>
              <h2 className="mt-6 text-4xl leading-[1.05] sm:text-6xl">Ready to feel like <em className="text-sage-light">yourself</em> again?</h2>
              <p className="mt-5 max-w-md text-ivory/70">Book a consultation in under a minute. Confirmation arrives instantly on WhatsApp.</p>
            </div>
            <form onSubmit={e => { e.preventDefault(); nav('/book') }} className="space-y-3 rounded-3xl bg-ivory/95 p-6 backdrop-blur sm:p-8">
              <div className="font-serif text-2xl text-forest">Request a visit</div>
              <input className="input" placeholder="Full name" aria-label="Full name" />
              <input className="input" placeholder="WhatsApp number" aria-label="WhatsApp number" />
              <select className="input" aria-label="Concern" defaultValue="">
                <option value="" disabled>Primary concern</option>
                {treatments.map(t => <option key={t.slug}>{t.name}</option>)}
              </select>
              <Button className="w-full" size="lg" arrow>Continue to booking</Button>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <About />
      <Philosophy />
      <Treatments />
      <Doctors />
      <WhyUs />
      <HowItWorks />
      <Testimonials />
      <Articles />
      <BookingCTA />
    </>
  )
}

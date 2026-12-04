import { motion } from 'framer-motion'
import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, Bookmark, Clock, ExternalLink, Link2, Loader2, Mail, MapPin, MessageCircle, Phone, Play, Quote, Search, Send, Share2, Star } from 'lucide-react'
import BookingFlow from '../../components/BookingFlow'
import { Badge, Button, PageHero, Reveal, cx, ease, useToast } from '../../components/ui'
import { IMAGES, articles, testimonials } from '../../data/mock'
import { clinic, doctor, mapEmbed, moreCases, opds, successStories, videoTestimonials } from '../../data/clinic'

export function BookPage() {
  return (
    <>
      <PageHero eyebrow="Book appointment" image={IMAGES.remedies} title={<>Your path to healing <em className="text-leaf">begins here</em>.</>} text="Choose your concern, an OPD or online consultation, and a time that suits you." />
      <section className="py-16 sm:py-24"><div className="container-lux"><BookingFlow /></div></section>
    </>
  )
}

/* ---------------- Blog ---------------- */
export function BlogPage() {
  const cats = ['All', ...new Set(articles.map(a => a.category))]
  const [cat, setCat] = useState('All')
  const [q, setQ] = useState('')
  const list = articles.filter(a => (cat === 'All' || a.category === cat) && (a.title + a.excerpt).toLowerCase().includes(q.toLowerCase()))
  const [feat, ...rest] = list
  return (
    <>
      <PageHero eyebrow="Health blog" image={IMAGES.herbs} title={<>Notes on <em className="text-leaf">living well</em>.</>} text="Guides for patients and parents from the VitalCare team." />
      <section className="py-16 sm:py-24">
        <div className="container-lux">
          <div className="mb-8 flex items-start gap-3 rounded-2xl bg-gold/10 p-4 text-sm text-[#7a5f2c]"><Badge tone="Demo">Demo</Badge>These sample articles show the blog layout. They will be replaced with the clinic’s own writing.</div>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="no-scrollbar flex gap-2 overflow-x-auto" role="tablist" aria-label="Categories">
              {cats.map(c => <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)} className={cx('whitespace-nowrap rounded-full px-4 py-2 text-sm transition', cat === c ? 'bg-forest text-ivory' : 'bg-white text-forest ring-1 ring-charcoal/10 hover:ring-sage')}>{c}</button>)}
            </div>
            <label className="relative lg:w-72"><Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" /><input value={q} onChange={e => setQ(e.target.value)} placeholder="Search articles" aria-label="Search articles" className="input !rounded-full !pl-11" /></label>
          </div>
          {feat ? (
            <>
              <Reveal className="mt-12">
                <Link to={`/blog/${feat.slug}`} className="group grid overflow-hidden rounded-[32px] bg-white shadow-soft ring-1 ring-charcoal/5 lg:grid-cols-2">
                  <div className="aspect-[4/3] overflow-hidden lg:aspect-auto"><img src={feat.image} alt="" className="h-full w-full object-cover transition duration-1000 group-hover:scale-105" /></div>
                  <div className="flex flex-col justify-center p-8 sm:p-14">
                    <span className="text-xs uppercase tracking-[0.25em] text-sage">Featured · {feat.category}</span>
                    <h2 className="mt-4 text-4xl leading-tight text-forest sm:text-5xl">{feat.title}</h2>
                    <p className="mt-4 text-muted">{feat.excerpt}</p>
                    <div className="mt-8 text-sm text-muted">{feat.author} · {feat.date} · {feat.read} min read</div>
                  </div>
                </Link>
              </Reveal>
              <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
                {rest.map((a, i) => (
                  <motion.div key={a.slug} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06, ease, duration: 0.7 }}>
                    <Link to={`/blog/${a.slug}`} className="group block">
                      <div className="aspect-[4/3] overflow-hidden rounded-[24px]"><img src={a.image} alt="" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" /></div>
                      <div className="mt-5 text-xs uppercase tracking-[0.2em] text-sage">{a.category}</div>
                      <h3 className="mt-2 text-2xl leading-snug text-forest group-hover:text-sage">{a.title}</h3>
                      <p className="mt-2 text-sm text-muted">{a.excerpt}</p>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </>
          ) : <p className="py-20 text-center text-muted">No articles found.</p>}
        </div>
      </section>
    </>
  )
}

export function BlogDetail() {
  const { slug } = useParams()
  const toast = useToast()
  const a = articles.find(x => x.slug === slug)
  if (!a) return <Navigate to="/blog" replace />
  const more = articles.filter(x => x.slug !== a.slug).slice(0, 3)
  return (
    <>
      <section className="bg-forest pb-40 pt-36 text-ivory sm:pt-44">
        <div className="container-lux max-w-4xl text-center">
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-ivory/60 hover:text-ivory"><ArrowLeft className="h-4 w-4" /> Health blog</Link>
          <div className="mt-8 text-xs uppercase tracking-[0.25em] text-leaf">{a.category}</div>
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ ease, duration: 1 }} className="mt-5 text-5xl leading-[1.05] sm:text-6xl">{a.title}</motion.h1>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-ivory/60"><span>{a.author}</span><span>·</span><span>{a.date}</span><span>·</span><span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{a.read} min</span><Badge tone="Demo">Demo article</Badge></div>
        </div>
      </section>
      <div className="container-lux -mt-28 max-w-5xl">
        <motion.img initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease, delay: 0.2 }} src={a.image} alt="" className="aspect-[16/8] w-full rounded-[32px] object-cover shadow-lift" />
      </div>
      <article className="container-lux grid max-w-5xl gap-10 py-16 lg:grid-cols-[60px_1fr]">
        <div className="flex gap-2 lg:sticky lg:top-28 lg:h-fit lg:flex-col">
          {[[Share2, 'Share'], [Link2, 'Copy link'], [Mail, 'Email'], [Bookmark, 'Save']].map(([I, l]) => {
            const Icon = I as typeof Mail
            return <button key={l as string} onClick={() => toast.show(`${l as string} — demo action`)} aria-label={l as string} className="grid h-11 w-11 place-items-center rounded-full ring-1 ring-charcoal/10 transition hover:bg-forest hover:text-ivory"><Icon className="h-4 w-4" /></button>
          })}
        </div>
        <div className="max-w-2xl space-y-6 text-lg leading-[1.8] text-charcoal/80">
          <p className="font-serif text-2xl leading-relaxed text-forest first-letter:float-left first-letter:mr-3 first-letter:text-7xl first-letter:leading-[0.85] first-letter:text-leaf">{a.excerpt} At VitalCare, every treatment begins with understanding the person — not just the complaint.</p>
          <p>Classical homeopathy looks at the whole picture: your physical symptoms, your sleep and appetite, how you respond to stress and weather, and your emotional state. These details help guide the choice of an individualised remedy.</p>
          <h2 className="pt-6 text-3xl text-forest">What to expect</h2>
          <p>At your first consultation, {doctor.name} will take a detailed history. Bring any recent reports and a list of current medicines. Follow-ups are scheduled to review your progress and adjust treatment where needed.</p>
          <h2 className="pt-6 text-3xl text-forest">Clinic or online</h2>
          <p>You can consult at the Rajnagar Chowk OPD in Rajkot (Monday – Saturday), the Paddhari OPD (Sunday), or online from home.</p>
          <div className="mt-12 rounded-[28px] bg-beige/60 p-8">
            <h3 className="text-2xl text-forest">Have questions about your own health?</h3>
            <p className="mt-2 text-base text-muted">Book a consultation with {doctor.name}.</p>
            <Button to="/book" className="mt-6" arrow>Book a consultation</Button>
          </div>
        </div>
      </article>
      <section className="border-t border-charcoal/10 py-20">
        <div className="container-lux">
          <h2 className="text-3xl text-forest">Continue reading</h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-3">
            {more.map(m => (
              <Link key={m.slug} to={`/blog/${m.slug}`} className="group">
                <div className="aspect-[4/3] overflow-hidden rounded-[24px]"><img src={m.image} alt="" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" /></div>
                <h3 className="mt-4 text-xl text-forest group-hover:text-sage">{m.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
      {toast.node}
    </>
  )
}

/* ---------------- Success stories & testimonials ---------------- */
export function StoriesPage() {
  return (
    <>
      <PageHero eyebrow="Patient stories" image={IMAGES.leaves} title={<>Success stories & <em className="text-leaf">testimonials</em>.</>} text="Cases and video testimonials shared by VitalCare Homeopathy Clinic." />
      <section className="py-20 sm:py-28">
        <div className="container-lux">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div><span className="eyebrow">Success stories</span><h2 className="mt-4 text-4xl text-forest sm:text-5xl">Before & after</h2></div>
            <a href={clinic.caseGallery} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm text-forest hover:text-sage">View the full case gallery <ExternalLink className="h-4 w-4" /></a>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {successStories.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.08} className="card overflow-hidden">
                <div className="grid grid-cols-2 gap-1 bg-beige p-1">
                  {[s.before, s.after].map((p, k) => (
                    <figure key={k} className="relative overflow-hidden rounded-2xl">
                      <img src={p.img} alt={`${s.title} — ${k ? 'after' : 'before'}`} className="aspect-[3/4] w-full object-cover object-top" />
                      <figcaption className={cx('absolute left-2 top-2 rounded-full px-2.5 py-1 text-[11px] text-white', k ? 'bg-leaf' : 'bg-charcoal/70')}>{k ? 'After' : 'Before'}</figcaption>
                    </figure>
                  ))}
                </div>
                <div className="p-6">
                  <h3 className="text-2xl text-forest">{s.title}</h3>
                  {'local' in s && s.local && <div className="text-sm text-muted">{s.local}</div>}
                  {'days' in s && s.days && (
                    <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
                      {[s.before, s.after].map((p, k) => <div key={k} className="rounded-xl bg-ivory p-3"><div className="text-[11px] text-muted">{'date' in p ? p.date : ''}</div><div className="font-serif text-forest">{p.label}</div></div>)}
                      <div className="col-span-2 rounded-xl bg-forest p-3 text-ivory"><span className="font-serif text-2xl">{s.days} days</span> <span className="text-xs text-ivory/70">between reports</span></div>
                    </div>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-6 rounded-[28px] bg-beige/60 p-6 sm:p-8">
            <div className="text-sm text-muted">More cases published by the clinic</div>
            <div className="mt-3 flex flex-wrap gap-2">{moreCases.map(c => <a key={c} href={clinic.caseGallery} target="_blank" rel="noreferrer" className="rounded-full bg-white px-4 py-2 text-sm text-forest ring-1 ring-charcoal/5 transition hover:ring-sage">{c}</a>)}</div>
          </Reveal>
          <p className="mt-4 text-xs text-muted">Individual results vary. Cases are shared as published by VitalCare Homeopathy Clinic.</p>
        </div>
      </section>

      <section className="bg-forest-deep py-20 text-ivory sm:py-28">
        <div className="container-lux">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div><span className="eyebrow text-leaf">Video testimonials</span><h2 className="mt-4 text-4xl sm:text-5xl">In their own words</h2></div>
            <a href={clinic.instagram} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm text-ivory/75 hover:text-ivory">Watch on Instagram <ArrowUpRight className="h-4 w-4" /></a>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {videoTestimonials.map((v, i) => (
              <Reveal key={v.poster} delay={i * 0.06}>
                <a href={clinic.instagram} target="_blank" rel="noreferrer" className="group relative block aspect-[9/16] overflow-hidden rounded-[24px]">
                  <img src={v.poster} alt={v.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/90 via-transparent" />
                  <span className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-ivory/90 text-forest transition group-hover:scale-110"><Play className="h-5 w-5 fill-current" /></span>
                  <div className="absolute bottom-0 p-4 text-sm">{v.title}</div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-lux">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div><span className="eyebrow">Patient feedback</span><h2 className="mt-4 text-4xl text-forest sm:text-5xl">What patients say</h2></div>
            <a href={clinic.googleReviews} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm text-forest shadow-soft ring-1 ring-charcoal/5 hover:ring-sage"><Star className="h-4 w-4 fill-gold text-gold" />Read Google reviews</a>
          </div>
          <div className="mt-6 flex items-start gap-3 rounded-2xl bg-gold/10 p-4 text-sm text-[#7a5f2c]"><Badge tone="Demo">Demo</Badge>The written testimonials below are placeholders to show the layout. Replace them with genuine patient feedback, shared with consent.</div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={(i % 2) * 0.08} className={cx('rounded-[28px] p-8', i % 3 === 1 ? 'bg-forest text-ivory' : 'card')}>
                <Quote className={cx('h-8 w-8', i % 3 === 1 ? 'text-leaf' : 'text-sage')} />
                <p className="mt-5 font-serif text-2xl leading-snug">{t.quote}</p>
                <div className={cx('mt-6 text-sm', i % 3 === 1 ? 'text-ivory/60' : 'text-muted')}>{t.name} · {t.city} · {t.condition}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

/* ---------------- Contact ---------------- */
export function ContactPage() {
  const toast = useToast()
  const [sending, setSending] = useState(false)
  const [o, setO] = useState(0)
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); const f = e.currentTarget; setSending(true)
    setTimeout(() => { setSending(false); f.reset(); toast.show('Message sent (demo) — the clinic will be in touch.') }, 900)
  }
  return (
    <>
      <PageHero eyebrow="Contact us" image={IMAGES.plants} title={<>We’re here <em className="text-leaf">to help</em>.</>} text="Call, WhatsApp or visit one of our OPDs. Online consultation is also available." />
      <section className="py-20 sm:py-28">
        <div className="container-lux grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-4">
            {[[Phone, 'Call', clinic.phone, clinic.phoneHref], [MessageCircle, 'WhatsApp', 'Chat with the clinic', clinic.whatsapp], [Mail, 'Email', clinic.email, `mailto:${clinic.email}`]].map(([I, t, v, h], i) => {
              const Icon = I as typeof Mail
              return (
                <Reveal key={t as string} delay={i * 0.06}>
                  <a href={h as string} target={(h as string).startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="group flex items-center gap-5 rounded-[24px] bg-white p-6 shadow-soft ring-1 ring-charcoal/5 transition hover:-translate-y-0.5 hover:shadow-lift">
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-sage/15 text-forest transition group-hover:bg-forest group-hover:text-ivory"><Icon className="h-5 w-5" /></span>
                    <div><div className="text-xs uppercase tracking-[0.2em] text-sage">{t as string}</div><div className="mt-1 text-forest">{v as string}</div></div>
                  </a>
                </Reveal>
              )
            })}
            {opds.map((x, i) => (
              <Reveal key={x.id} delay={0.2 + i * 0.06}>
                <button onClick={() => setO(i)} className={cx('w-full rounded-[24px] p-6 text-left transition', o === i ? 'bg-forest text-ivory shadow-lift' : 'bg-white shadow-soft ring-1 ring-charcoal/5 hover:ring-sage')}>
                  <div className="flex items-start gap-4">
                    <MapPin className={cx('mt-1 h-5 w-5 shrink-0', o === i ? 'text-leaf' : 'text-sage')} />
                    <div><div className="font-serif text-xl">{x.name} OPD</div><div className={cx('mt-1 text-sm', o === i ? 'text-ivory/70' : 'text-muted')}>{x.address}</div><div className={cx('mt-3 text-sm', o === i ? 'text-ivory' : 'text-forest')}>{x.days} · {x.hours.join(' · ')}</div></div>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
          <div className="space-y-6">
            <Reveal className="relative h-80 overflow-hidden rounded-[28px] bg-beige ring-1 ring-charcoal/5">
              <iframe key={o} title={`Map — ${opds[o].name}`} src={mapEmbed(opds[o].mapQuery)} loading="lazy" className="absolute inset-0 h-full w-full border-0 grayscale-[35%]" referrerPolicy="no-referrer-when-downgrade" />
            </Reveal>
            <Reveal className="card p-8 sm:p-10">
              <h2 className="text-3xl text-forest">Send a message</h2>
              <form onSubmit={submit} className="mt-6 grid gap-5 sm:grid-cols-2">
                <div><label className="label" htmlFor="c-name">Name *</label><input id="c-name" required autoComplete="name" className="input" /></div>
                <div><label className="label" htmlFor="c-phone">Phone *</label><input id="c-phone" required inputMode="tel" autoComplete="tel" className="input" /></div>
                <div className="sm:col-span-2"><label className="label" htmlFor="c-topic">Topic</label>
                  <select id="c-topic" className="input"><option>Appointment enquiry</option><option>Online consultation</option><option>Treatment question</option><option>Other</option></select></div>
                <div className="sm:col-span-2"><label className="label" htmlFor="c-msg">Message *</label><textarea id="c-msg" rows={4} required className="input resize-none" /></div>
                <div className="flex flex-wrap items-center justify-between gap-4 sm:col-span-2">
                  <p className="text-xs text-muted">Demo form — no message is sent.</p>
                  <Button disabled={sending}>{sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}{sending ? 'Sending…' : 'Send message'}</Button>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </section>
      {toast.node}
    </>
  )
}

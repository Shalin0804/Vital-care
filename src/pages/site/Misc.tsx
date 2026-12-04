import { motion } from 'framer-motion'
import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, Bookmark, Clock, Link2, Mail, MapPin, MessageCircle, Phone, Quote, Search, Send, Share2 } from 'lucide-react'
import BookingFlow from '../../components/BookingFlow'
import { Button, PageHero, Reveal, Stars, cx, ease, useToast } from '../../components/ui'
import { IMAGES, articles, testimonials } from '../../data/mock'

export function BookPage() {
  return (
    <>
      <PageHero eyebrow="Book an appointment" image={IMAGES.spa} title={<>Your path to balance <em className="text-sage-light">begins here</em>.</>} text="Four simple steps. Instant WhatsApp confirmation." />
      <section className="py-16 sm:py-24"><div className="container-lux"><BookingFlow /></div></section>
    </>
  )
}

export function BlogPage() {
  const cats = ['All', ...new Set(articles.map(a => a.category))]
  const [cat, setCat] = useState('All')
  const [q, setQ] = useState('')
  const list = articles.filter(a => (cat === 'All' || a.category === cat) && a.title.toLowerCase().includes(q.toLowerCase()))
  const [feat, ...rest] = list
  return (
    <>
      <PageHero eyebrow="The Journal" image={IMAGES.herbs} title={<>Notes on <em className="text-sage-light">living well</em>.</>} text="Seasonal guidance, remedy wisdom and gentle science from our doctors." />
      <section className="py-16 sm:py-24">
        <div className="container-lux">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="no-scrollbar flex gap-2 overflow-x-auto">
              {cats.map(c => <button key={c} onClick={() => setCat(c)} className={cx('whitespace-nowrap rounded-full px-4 py-2 text-sm transition', cat === c ? 'bg-forest text-ivory' : 'bg-white text-forest ring-1 ring-charcoal/10 hover:ring-sage')}>{c}</button>)}
            </div>
            <label className="relative lg:w-72"><Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" /><input value={q} onChange={e => setQ(e.target.value)} placeholder="Search articles" className="input !rounded-full !pl-11" /></label>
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
                    <div className="mt-8 text-sm text-muted">{feat.author} · {feat.date} · {feat.read} min</div>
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
  const a = articles.find(x => x.slug === slug)
  if (!a) return <Navigate to="/blog" replace />
  const more = articles.filter(x => x.slug !== a.slug).slice(0, 3)
  return (
    <>
      <section className="bg-forest pb-40 pt-36 text-ivory sm:pt-44">
        <div className="container-lux max-w-4xl text-center">
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-ivory/60 hover:text-ivory"><ArrowLeft className="h-4 w-4" /> The Journal</Link>
          <div className="mt-8 text-xs uppercase tracking-[0.25em] text-sage-light">{a.category}</div>
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ ease, duration: 1 }} className="mt-5 text-5xl leading-[1.05] sm:text-6xl">{a.title}</motion.h1>
          <div className="mt-8 flex items-center justify-center gap-4 text-sm text-ivory/60"><span>{a.author}</span><span>·</span><span>{a.date}</span><span>·</span><span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{a.read} min</span></div>
        </div>
      </section>
      <div className="container-lux -mt-28 max-w-5xl">
        <motion.img initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease, delay: 0.2 }} src={a.image} alt="" className="aspect-[16/8] w-full rounded-[32px] object-cover shadow-lift" />
      </div>
      <article className="container-lux grid max-w-5xl gap-10 py-16 lg:grid-cols-[60px_1fr]">
        <div className="flex gap-2 lg:sticky lg:top-28 lg:h-fit lg:flex-col">
          {[Share2, Link2, Mail, Bookmark].map((I, i) => <button key={i} aria-label="Share" className="grid h-11 w-11 place-items-center rounded-full ring-1 ring-charcoal/10 transition hover:bg-forest hover:text-ivory"><I className="h-4 w-4" /></button>)}
        </div>
        <div className="max-w-2xl space-y-6 text-lg leading-[1.8] text-charcoal/80">
          <p className="font-serif text-2xl leading-relaxed text-forest first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-7xl first-letter:leading-[0.85] first-letter:text-sage">{a.excerpt} In classical homeopathy, the remedy is never chosen for a disease alone — it is chosen for the person experiencing it.</p>
          <p>When we take a case, we listen not only for the main complaint but for the texture of a life: how you sleep, what you crave, how you respond to weather, to stress, to company. These details, which might seem incidental elsewhere, are precisely what lead us to the right remedy.</p>
          <h2 className="pt-6 text-3xl text-forest">The principle of similars</h2>
          <p>Homeopathy rests on the observation that a substance capable of producing symptoms in a healthy person can, in highly diluted form, stimulate healing in someone experiencing similar symptoms. It is a gentle nudge, rather than a forceful override.</p>
          <blockquote className="my-10 border-l-2 border-sage pl-8 font-serif text-2xl italic leading-snug text-forest">“The highest ideal of cure is the rapid, gentle and permanent restoration of health.” <span className="mt-3 block font-sans text-sm not-italic text-muted">— Samuel Hahnemann</span></blockquote>
          <h2 className="pt-6 text-3xl text-forest">What to expect</h2>
          <p>Improvement often begins subtly — better sleep, steadier energy, a lighter mood — before physical symptoms shift. We track these changes carefully at every follow-up, adjusting potency and frequency as you progress.</p>
          <div className="mt-12 rounded-[28px] bg-beige/60 p-8">
            <h3 className="text-2xl text-forest">Have questions about your own health?</h3>
            <p className="mt-2 text-base text-muted">Book a consultation with {a.author} or one of our specialists.</p>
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
    </>
  )
}

export function TestimonialsPage() {
  return (
    <>
      <PageHero eyebrow="Patient stories" image={IMAGES.yoga} title={<>In their <em className="text-sage-light">own words</em>.</>} text="Real journeys from people who found their way back to balance." />
      <section className="py-20 sm:py-28">
        <div className="container-lux">
          <div className="grid gap-8 rounded-[32px] bg-white p-8 shadow-soft ring-1 ring-charcoal/5 sm:grid-cols-3 sm:p-12">
            {[['4.9', 'Average rating'], ['2,400+', 'Verified reviews'], ['96%', 'Would recommend']].map(([n, l]) => (
              <div key={l} className="text-center"><div className="font-serif text-5xl text-forest">{n}</div><div className="mt-2 text-sm text-muted">{l}</div></div>
            ))}
          </div>
          <div className="mt-16 columns-1 gap-6 sm:columns-2 lg:columns-3">
            {[...testimonials, ...testimonials.slice(0, 3)].map((t, i) => (
              <Reveal key={i} delay={(i % 3) * 0.08} className={cx('mb-6 break-inside-avoid rounded-[28px] p-8', i % 4 === 1 ? 'bg-forest text-ivory' : i % 4 === 3 ? 'bg-beige/70' : 'bg-white shadow-soft ring-1 ring-charcoal/5')}>
                <Quote className={cx('h-8 w-8', i % 4 === 1 ? 'text-sage-light' : 'text-sage')} />
                <p className={cx('mt-5 font-serif leading-snug', i % 3 === 0 ? 'text-2xl' : 'text-xl')}>{t.quote}</p>
                <div className="mt-8 flex items-center gap-3">
                  <img src={t.photo} alt="" className="h-11 w-11 rounded-full object-cover" />
                  <div className="flex-1"><div className="text-sm font-medium">{t.name}</div><div className={cx('text-xs', i % 4 === 1 ? 'text-ivory/55' : 'text-muted')}>{t.condition}</div></div>
                  <Stars />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export function ContactPage() {
  const toast = useToast()
  return (
    <>
      <PageHero eyebrow="Contact" image={IMAGES.plants} title={<>We’d love to <em className="text-sage-light">hear from you</em>.</>} text="Questions about treatment, appointments or anything else — our care team replies within a few hours." />
      <section className="py-20 sm:py-28">
        <div className="container-lux grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-4">
            {[[MapPin, 'Visit', '12 Banyan Lane, Koregaon Park, Pune 411001'], [Phone, 'Call', '+91 20 4000 2200'], [MessageCircle, 'WhatsApp', '+91 98200 00000'], [Mail, 'Email', 'care@vitalcare.in']].map(([I, t, v], i) => {
              const Icon = I as typeof Mail
              return (
                <Reveal key={i} delay={i * 0.06} className="group flex items-center gap-5 rounded-[24px] bg-white p-6 shadow-soft ring-1 ring-charcoal/5 transition hover:-translate-y-0.5 hover:shadow-lift">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-sage/15 text-forest transition group-hover:bg-forest group-hover:text-ivory"><Icon className="h-5 w-5" /></span>
                  <div><div className="text-xs uppercase tracking-[0.2em] text-sage">{t as string}</div><div className="mt-1 text-forest">{v as string}</div></div>
                </Reveal>
              )
            })}
            <Reveal className="relative h-64 overflow-hidden rounded-[24px] bg-beige">
              {/* Stylised map placeholder */}
              <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 400 260" aria-hidden>
                <rect width="400" height="260" fill="#E8E1D3" />
                <path d="M0 180 Q120 140 200 170 T400 130" stroke="#FAF9F4" strokeWidth="14" fill="none" />
                <path d="M120 0 L160 260" stroke="#FAF9F4" strokeWidth="10" />
                <path d="M0 70 L400 90" stroke="#FAF9F4" strokeWidth="8" />
                <path d="M280 0 Q260 120 300 260" stroke="#FAF9F4" strokeWidth="8" fill="none" />
                <circle cx="330" cy="40" r="40" fill="#A5B8A6" opacity=".5" />
                <circle cx="60" cy="230" r="50" fill="#A5B8A6" opacity=".4" />
              </svg>
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full">
                <span className="absolute left-1/2 top-full h-6 w-6 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full bg-forest/30" />
                <div className="relative rounded-full bg-forest px-4 py-2 text-xs text-ivory shadow-lift">Vital Care</div>
              </div>
            </Reveal>
          </div>
          <Reveal className="card p-8 sm:p-12">
            <h2 className="text-3xl text-forest">Send us a message</h2>
            <form onSubmit={e => { e.preventDefault(); toast.show('Thank you — we’ll be in touch shortly.'); (e.target as HTMLFormElement).reset() }} className="mt-8 grid gap-5 sm:grid-cols-2">
              <div><label className="label" htmlFor="c-name">Name</label><input id="c-name" required className="input" /></div>
              <div><label className="label" htmlFor="c-phone">Phone</label><input id="c-phone" className="input" /></div>
              <div className="sm:col-span-2"><label className="label" htmlFor="c-email">Email</label><input id="c-email" type="email" required className="input" /></div>
              <div className="sm:col-span-2"><label className="label" htmlFor="c-topic">Topic</label>
                <select id="c-topic" className="input"><option>General enquiry</option><option>Appointments</option><option>Treatment question</option><option>Feedback</option></select></div>
              <div className="sm:col-span-2"><label className="label" htmlFor="c-msg">Message</label><textarea id="c-msg" rows={5} required className="input resize-none" /></div>
              <div className="flex flex-wrap items-center justify-between gap-4 sm:col-span-2">
                <p className="text-xs text-muted">Mon–Sat · 9:30 AM – 7:00 PM</p>
                <Button><Send className="h-4 w-4" />Send message</Button>
              </div>
            </form>
          </Reveal>
        </div>
      </section>
      {toast.node}
    </>
  )
}

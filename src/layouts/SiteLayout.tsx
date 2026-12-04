import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState, type ReactNode } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { ArrowUpRight, BookOpen, CalendarPlus, ChevronDown, Clock, Mail, MapPin, Menu, MessageCircle, Phone, Sparkles, UserRound, X } from 'lucide-react'
import { Button, Logo, cx, ease } from '../components/ui'
import { treatments } from '../data/mock'
import { clinic, opds } from '../data/clinic'

type NavEntry = { to: string; label: string; menu?: 'treatments' | 'resources' }
const nav: NavEntry[] = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/treatments', label: 'Treatments', menu: 'treatments' },
  { to: '/doctor', label: 'Our Doctor' },
  { to: '/stories', label: 'Patient Resources', menu: 'resources' },
  { to: '/contact', label: 'Contact' },
]

const resources = [
  { to: '/stories', label: 'Success Stories', d: 'Cases and video testimonials', icon: Sparkles },
  { to: '/blog', label: 'Health Blog', d: 'Guides for patients and parents', icon: BookOpen },
  { to: '/book', label: 'Book Appointment', d: 'Clinic or online consultation', icon: CalendarPlus },
  { to: '/login', label: 'Patient Portal', d: 'Appointments, prescriptions, reminders', icon: UserRound },
]

function Dropdown({ open, children, width }: { open: boolean; children: ReactNode; width: string }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }} transition={{ duration: 0.3, ease }}
          className={cx('absolute left-1/2 top-full -translate-x-1/2 pt-4', width)}>
          <div className="overflow-hidden rounded-3xl bg-white p-2 shadow-lift ring-1 ring-charcoal/5">{children}</div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [menu, setMenu] = useState<NavEntry['menu'] | null>(null)
  const { pathname } = useLocation()

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => { setOpen(false); setMenu(null) }, [pathname])
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : '' }, [open])

  const solid = scrolled || open
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className={cx('transition-all duration-700 ease-[var(--ease-lux)]', solid ? 'bg-ivory/90 py-3 shadow-[0_1px_0_rgb(37_43_39/0.06)] backdrop-blur-xl' : 'py-5')}>
        <div className="container-lux flex items-center justify-between gap-6">
          <Logo light={!solid} />
          <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Main">
            {nav.map(n => (
              <div key={n.label} className="relative" onMouseEnter={() => n.menu && setMenu(n.menu)} onMouseLeave={() => n.menu && setMenu(null)}>
                <NavLink to={n.to} end={n.to === '/'} className={({ isActive }) => cx('relative flex items-center gap-1 rounded-full px-3.5 py-2 text-sm transition-colors',
                  solid ? 'text-charcoal/75 hover:text-forest' : 'text-ivory/80 hover:text-ivory', isActive && (solid ? 'text-forest' : 'text-ivory'))}>
                  {({ isActive }) => (<>
                    {n.label}{n.menu && <ChevronDown className={cx('h-3.5 w-3.5 transition-transform', menu === n.menu && 'rotate-180')} />}
                    {isActive && <motion.span layoutId="nav-dot" className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-leaf" />}
                  </>)}
                </NavLink>
                {n.menu === 'treatments' && (
                  <Dropdown open={menu === 'treatments'} width="w-[680px]">
                    <div className="grid grid-cols-[1fr_210px] gap-2">
                      <div className="grid grid-cols-2 gap-1 p-2">
                        {treatments.map(t => (
                          <Link key={t.slug} to={`/treatments/${t.slug}`} className="rounded-2xl p-3 transition hover:bg-ivory">
                            <div className="font-serif text-[15px] text-forest">{t.name}</div>
                            <div className="mt-0.5 text-xs text-muted">{t.tagline}</div>
                          </Link>
                        ))}
                      </div>
                      <Link to="/treatments" className="group relative overflow-hidden rounded-2xl">
                        <img src="/clinic/remedies.jpg" alt="" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/30" />
                        <div className="absolute bottom-0 p-4 text-ivory"><div className="font-serif text-lg leading-tight">All treatments</div><div className="mt-1 flex items-center gap-1 text-xs text-ivory/70">We treat… <ArrowUpRight className="h-3 w-3" /></div></div>
                      </Link>
                    </div>
                  </Dropdown>
                )}
                {n.menu === 'resources' && (
                  <Dropdown open={menu === 'resources'} width="w-[360px]">
                    {resources.map(r => (
                      <Link key={r.to} to={r.to} className="flex items-start gap-3 rounded-2xl p-3 transition hover:bg-ivory">
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-sage/15 text-forest"><r.icon className="h-4 w-4" /></span>
                        <span><span className="block text-sm font-medium text-forest">{r.label}</span><span className="block text-xs text-muted">{r.d}</span></span>
                      </Link>
                    ))}
                  </Dropdown>
                )}
              </div>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/login" className={cx('hidden rounded-full px-4 py-2 text-sm transition md:block', solid ? 'text-forest hover:bg-forest/5' : 'text-ivory hover:bg-ivory/10')}>Patient Login</Link>
            <Button to="/book" variant={solid ? 'primary' : 'light'} size="sm" className="hidden !px-5 !py-2.5 sm:inline-flex">Book Appointment</Button>
            <button onClick={() => setOpen(o => !o)} aria-label="Menu" aria-expanded={open}
              className={cx('grid h-10 w-10 place-items-center rounded-full xl:hidden', solid ? 'bg-forest text-ivory' : 'bg-ivory/15 text-ivory ring-1 ring-ivory/25')}>
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }} exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.6, ease }}
            className="fixed inset-x-0 bottom-0 top-[64px] overflow-y-auto bg-ivory xl:hidden">
            <div className="container-lux flex min-h-full flex-col py-6">
              {[...nav.filter(n => n.menu !== 'resources'), { to: '/stories', label: 'Success Stories' }, { to: '/blog', label: 'Health Blog' }].map((n, i) => (
                <motion.div key={n.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 + i * 0.04, ease }}>
                  <NavLink to={n.to} end={n.to === '/'} className={({ isActive }) => cx('flex items-center justify-between border-b border-charcoal/10 py-3.5 font-serif text-[28px]', isActive ? 'text-forest' : 'text-charcoal/70')}>
                    {n.label}<ArrowUpRight className="h-5 w-5 text-sage" />
                  </NavLink>
                </motion.div>
              ))}
              <div className="mt-auto grid gap-3 pt-8">
                <Button to="/book" size="lg" arrow>Book Appointment</Button>
                <div className="grid grid-cols-2 gap-3">
                  <Button to="/login" variant="outline">Patient Login</Button>
                  <a href={clinic.phoneHref} className="inline-flex items-center justify-center gap-2 rounded-full border border-forest/20 px-6 py-3 text-sm text-forest"><Phone className="h-4 w-4" />Call</a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

function Footer() {
  return (
    <footer className="relative overflow-hidden bg-forest-deep text-ivory">
      <div className="grain absolute inset-0" />
      <div className="container-lux relative">
        <div className="grid gap-10 border-b border-ivory/10 py-20 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <span className="eyebrow text-sage-light">Online consultation available</span>
            <h2 className="mt-6 max-w-xl text-5xl leading-[1.05] sm:text-6xl">Restore health naturally — <em className="text-leaf">gently, deeply</em>, effectively.</h2>
          </div>
          <div className="flex flex-col justify-end gap-4 lg:items-end">
            <Button to="/book" variant="light" size="lg" arrow>Book your consultation</Button>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <a href={clinic.phoneHref} className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm ring-1 ring-ivory/20 transition hover:bg-ivory hover:text-forest"><Phone className="h-4 w-4" />{clinic.phone}</a>
              <a href={clinic.whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm ring-1 ring-ivory/20 transition hover:bg-ivory hover:text-forest"><MessageCircle className="h-4 w-4" />WhatsApp</a>
            </div>
          </div>
        </div>
        <div className="grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1fr_1.3fr]">
          <div>
            <Logo light />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-ivory/55">VitalCare Homeopathy Clinic by Dr. Jay Sarvaiya — classical and personalised homeopathy in Rajkot and Paddhari.</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {[['Instagram', clinic.instagram], ['Facebook', clinic.facebook], ['Google Reviews', clinic.googleReviews]].map(([l, h]) => (
                <a key={l} href={h} target="_blank" rel="noreferrer" className="rounded-full px-4 py-2 text-xs ring-1 ring-ivory/15 transition hover:bg-ivory hover:text-forest">{l}</a>
              ))}
            </div>
          </div>
          <FooterCol title="Clinic" links={[['Home', '/'], ['About', '/about'], ['Our Doctor', '/doctor'], ['Success Stories', '/stories'], ['Health Blog', '/blog'], ['Contact', '/contact']]} />
          <FooterCol title="We treat" links={treatments.map(t => [t.name, `/treatments/${t.slug}`])} />
          <div>
            <h4 className="font-sans text-xs uppercase tracking-[0.2em] text-sage-light">Our OPDs</h4>
            <ul className="mt-5 space-y-5 text-sm text-ivory/70">
              {opds.map(o => (
                <li key={o.id}>
                  <div className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-leaf" /><span>{o.address}</span></div>
                  <div className="mt-1.5 flex gap-3 text-xs text-ivory/50"><Clock className="mt-0.5 h-3.5 w-3.5 shrink-0" />{o.days} · {o.hours.join(' · ')}</div>
                </li>
              ))}
              <li className="flex gap-3"><Mail className="h-4 w-4 shrink-0 text-leaf" /><a href={`mailto:${clinic.email}`} className="hover:text-ivory">{clinic.email}</a></li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col gap-4 border-t border-ivory/10 py-8 text-xs text-ivory/45 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 VitalCare Homeopathy Clinic. All rights reserved.</span>
          <div className="flex gap-6"><Link to="/admin/login" className="hover:text-ivory">Staff login</Link><Link to="/contact" className="hover:text-ivory">Privacy</Link><Link to="/contact" className="hover:text-ivory">Terms</Link></div>
        </div>
      </div>
      <div aria-hidden className="pointer-events-none select-none overflow-hidden whitespace-nowrap text-center font-serif text-[20vw] leading-[0.75] text-ivory/[0.04]">VitalCare</div>
    </footer>
  )
}

function FooterCol({ title, links }: { title: string; links: string[][] }) {
  return (
    <div>
      <h4 className="font-sans text-xs uppercase tracking-[0.2em] text-sage-light">{title}</h4>
      <ul className="mt-5 space-y-3 text-sm">
        {links.map(([l, to]) => <li key={to}><Link to={to} className="text-ivory/70 transition hover:text-ivory">{l}</Link></li>)}
      </ul>
    </div>
  )
}

/** Floating quick-contact, as on the clinic's current site. */
function QuickContact() {
  const [open, setOpen] = useState(false)
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2">
      <AnimatePresence>
        {open && [
          { href: clinic.whatsapp, label: 'WhatsApp', icon: MessageCircle, cls: 'bg-[#25D366] text-white' },
          { href: clinic.phoneHref, label: 'Call clinic', icon: Phone, cls: 'bg-white text-forest' },
        ].map((a, i) => (
          <motion.a key={a.label} href={a.href} target={a.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"
            initial={{ opacity: 0, y: 10, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10 }} transition={{ delay: i * 0.05 }}
            className={cx('flex items-center gap-2 rounded-full px-4 py-2.5 text-sm shadow-lift', a.cls)}><a.icon className="h-4 w-4" />{a.label}</motion.a>
        ))}
      </AnimatePresence>
      <button onClick={() => setOpen(o => !o)} aria-label={open ? 'Close quick contact' : 'Contact the clinic'} aria-expanded={open}
        className="grid h-14 w-14 place-items-center rounded-full bg-forest text-ivory shadow-lift transition hover:scale-105">
        {open ? <X className="h-5 w-5" /> : <MessageCircle className="h-5 w-5" />}
      </button>
    </div>
  )
}

export default function SiteLayout() {
  const { pathname } = useLocation()
  return (
    <>
      <Navbar />
      <motion.main key={pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
        <Outlet />
      </motion.main>
      <Footer />
      <QuickContact />
    </>
  )
}

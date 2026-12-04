import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { ArrowUpRight, ChevronDown, Mail, MapPin, Menu, Phone, X } from 'lucide-react'
import { Button, Logo, cx, ease } from '../components/ui'
import { treatments } from '../data/mock'

const nav = [
  { to: '/about', label: 'About' },
  { to: '/treatments', label: 'Treatments', mega: true },
  { to: '/doctors', label: 'Doctors' },
  { to: '/testimonials', label: 'Stories' },
  { to: '/blog', label: 'Journal' },
  { to: '/contact', label: 'Contact' },
]

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [mega, setMega] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => { setOpen(false); setMega(false) }, [pathname])
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : '' }, [open])

  const solid = scrolled || open
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className={cx('transition-all duration-700 ease-[var(--ease-lux)]', solid ? 'bg-ivory/85 py-3 shadow-[0_1px_0_rgb(37_43_39/0.06)] backdrop-blur-xl' : 'py-6')}>
        <div className="container-lux flex items-center justify-between gap-6">
          <Logo light={!solid} />
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {nav.map(n => (
              <div key={n.to} className="relative" onMouseEnter={() => n.mega && setMega(true)} onMouseLeave={() => n.mega && setMega(false)}>
                <NavLink to={n.to} className={({ isActive }) => cx('relative flex items-center gap-1 rounded-full px-4 py-2 text-sm transition-colors',
                  solid ? 'text-charcoal/75 hover:text-forest' : 'text-ivory/80 hover:text-ivory', isActive && (solid ? 'text-forest' : 'text-ivory'))}>
                  {({ isActive }) => (<>
                    {n.label}{n.mega && <ChevronDown className={cx('h-3.5 w-3.5 transition-transform', mega && 'rotate-180')} />}
                    {isActive && <motion.span layoutId="nav-dot" className={cx('absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full', solid ? 'bg-forest' : 'bg-ivory')} />}
                  </>)}
                </NavLink>
                <AnimatePresence>
                  {n.mega && mega && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }} transition={{ duration: 0.35, ease }}
                      className="absolute left-1/2 top-full w-[640px] -translate-x-1/2 pt-4">
                      <div className="grid grid-cols-[1fr_200px] gap-2 overflow-hidden rounded-3xl bg-white p-2 shadow-lift ring-1 ring-charcoal/5">
                        <div className="grid grid-cols-2 gap-1 p-2">
                          {treatments.map(t => (
                            <Link key={t.slug} to={`/treatments/${t.slug}`} className="group rounded-2xl p-3 transition hover:bg-ivory">
                              <div className="font-serif text-[15px] text-forest">{t.name}</div>
                              <div className="mt-0.5 text-xs text-muted">{t.tagline}</div>
                            </Link>
                          ))}
                        </div>
                        <Link to="/treatments" className="group relative overflow-hidden rounded-2xl">
                          <img src={treatments[3].image} alt="" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                          <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/30" />
                          <div className="absolute bottom-0 p-4 text-ivory"><div className="font-serif text-lg leading-tight">All treatments</div><div className="mt-1 flex items-center gap-1 text-xs text-ivory/70">Explore <ArrowUpRight className="h-3 w-3" /></div></div>
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/login" className={cx('hidden rounded-full px-4 py-2 text-sm transition sm:block', solid ? 'text-forest hover:bg-forest/5' : 'text-ivory hover:bg-ivory/10')}>Patient Login</Link>
            <Button to="/book" variant={solid ? 'primary' : 'light'} size="sm" className="hidden !px-5 !py-2.5 sm:inline-flex">Book Visit</Button>
            <button onClick={() => setOpen(o => !o)} aria-label="Menu" aria-expanded={open}
              className={cx('grid h-10 w-10 place-items-center rounded-full lg:hidden', solid ? 'bg-forest text-ivory' : 'bg-ivory/15 text-ivory ring-1 ring-ivory/25')}>
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }} exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.6, ease }}
            className="fixed inset-x-0 bottom-0 top-[64px] overflow-y-auto bg-ivory lg:hidden">
            <div className="container-lux flex min-h-full flex-col py-8">
              {[{ to: '/', label: 'Home' }, ...nav].map((n, i) => (
                <motion.div key={n.to} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.05, ease }}>
                  <NavLink to={n.to} end className={({ isActive }) => cx('flex items-center justify-between border-b border-charcoal/10 py-4 font-serif text-3xl', isActive ? 'text-forest' : 'text-charcoal/70')}>
                    {n.label}<ArrowUpRight className="h-5 w-5 text-sage" />
                  </NavLink>
                </motion.div>
              ))}
              <div className="mt-auto grid gap-3 pt-10">
                <Button to="/book" size="lg" arrow>Book an Appointment</Button>
                <div className="grid grid-cols-2 gap-3">
                  <Button to="/login" variant="outline">Patient Portal</Button>
                  <Button to="/admin/login" variant="outline">Admin</Button>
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
            <span className="eyebrow text-sage-light">Begin gently</span>
            <h2 className="mt-6 max-w-xl text-5xl leading-[1.05] sm:text-6xl">Healing that listens <em className="text-sage-light">to the whole</em> of you.</h2>
          </div>
          <div className="flex flex-col justify-end gap-6 lg:items-end">
            <p className="max-w-sm text-ivory/60 lg:text-right">Receive seasonal wellness notes and remedies from our doctors. Once a month, never more.</p>
            <form onSubmit={e => e.preventDefault()} className="flex w-full max-w-md gap-2 rounded-full bg-ivory/5 p-1.5 ring-1 ring-ivory/15 focus-within:ring-sage-light">
              <input type="email" required placeholder="Your email address" aria-label="Email" className="min-w-0 flex-1 bg-transparent px-4 text-sm outline-none placeholder:text-ivory/40" />
              <Button variant="light" size="sm" className="!py-2.5">Subscribe</Button>
            </form>
          </div>
        </div>
        <div className="grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo light />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-ivory/55">A sanctuary for classical homeopathy since 2004 — gentle, individualised care for chronic and everyday concerns.</p>
            <div className="mt-6 flex gap-2">
              {['Ig', 'Fb', 'Yt', 'In'].map((s, i) => (
                <a key={i} href="#" aria-label="Social link" className="grid h-10 w-10 place-items-center rounded-full text-xs ring-1 ring-ivory/15 transition hover:bg-ivory hover:text-forest">{s}</a>
              ))}
            </div>
          </div>
          <FooterCol title="Clinic" links={[['About us', '/about'], ['Our doctors', '/doctors'], ['Patient stories', '/testimonials'], ['Journal', '/blog'], ['Contact', '/contact']]} />
          <FooterCol title="Treatments" links={treatments.slice(0, 5).map(t => [t.name, `/treatments/${t.slug}`])} />
          <div>
            <h4 className="font-sans text-xs uppercase tracking-[0.2em] text-sage-light">Visit</h4>
            <ul className="mt-5 space-y-4 text-sm text-ivory/70">
              <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sage-light" />12 Banyan Lane, Koregaon Park,<br />Pune 411001</li>
              <li className="flex gap-3"><Phone className="h-4 w-4 shrink-0 text-sage-light" />+91 20 4000 2200</li>
              <li className="flex gap-3"><Mail className="h-4 w-4 shrink-0 text-sage-light" />care@vitalcare.in</li>
            </ul>
            <p className="mt-5 text-xs text-ivory/45">Mon–Sat · 9:30 AM – 7:00 PM</p>
          </div>
        </div>
        <div className="flex flex-col gap-4 border-t border-ivory/10 py-8 text-xs text-ivory/45 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Vital Care Homeopathy. All rights reserved.</span>
          <div className="flex gap-6"><Link to="/admin/login" className="hover:text-ivory">Staff login</Link><a href="#" className="hover:text-ivory">Privacy</a><a href="#" className="hover:text-ivory">Terms</a></div>
        </div>
      </div>
      <div aria-hidden className="pointer-events-none select-none overflow-hidden whitespace-nowrap text-center font-serif text-[22vw] leading-[0.75] text-ivory/[0.04]">Vital Care</div>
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

export default function SiteLayout() {
  const { pathname } = useLocation()
  return (
    <>
      <Navbar />
      <motion.main key={pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
        <Outlet />
      </motion.main>
      <Footer />
    </>
  )
}

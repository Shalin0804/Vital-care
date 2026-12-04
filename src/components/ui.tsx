import { AnimatePresence, motion, useInView, useMotionValue, animate, type HTMLMotionProps } from 'framer-motion'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Star, X } from 'lucide-react'

export const cx = (...c: (string | false | null | undefined | 0)[]) => c.filter(Boolean).join(' ')

export const ease = [0.22, 1, 0.36, 1] as const

/* ---------- Brand ---------- */
export function Logo({ light = false, className = '' }: { light?: boolean; className?: string }) {
  return (
    <Link to="/" className={cx('group inline-flex items-center gap-2.5', className)} aria-label="Vital Care home">
      <span className={cx('grid h-9 w-9 place-items-center rounded-full transition-transform duration-500 group-hover:rotate-[20deg]', light ? 'bg-ivory/10 ring-1 ring-ivory/30' : 'bg-forest')}>
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <path d="M12 3c-4.2 3.4-5 8.4-2.5 12.6.9 1.5 1.7 2.4 2.5 2.4s1.6-.9 2.5-2.4C17 11.4 16.2 6.4 12 3z" fill={light ? '#FAF9F4' : '#E8E1D3'} />
          <path d="M12 7.5V21" stroke={light ? '#254C3A' : '#254C3A'} strokeWidth="1.2" />
        </svg>
      </span>
      <span className={cx('leading-none', light ? 'text-ivory' : 'text-forest')}>
        <span className="block font-serif text-xl tracking-tight">Vital Care</span>
        <span className={cx('block text-[9px] uppercase tracking-[0.32em]', light ? 'text-ivory/60' : 'text-sage')}>Homeopathy</span>
      </span>
    </Link>
  )
}

/* ---------- Buttons ---------- */
type BtnVariant = 'primary' | 'ghost' | 'light' | 'outline' | 'sage'
const btnBase = 'group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full text-sm font-medium transition-all duration-500 ease-[var(--ease-lux)] active:scale-[0.98] disabled:opacity-50'
const btnVariants: Record<BtnVariant, string> = {
  primary: 'bg-forest text-ivory hover:bg-forest-deep hover:shadow-lift',
  sage: 'bg-sage text-white hover:bg-forest',
  light: 'bg-ivory text-forest hover:bg-white hover:shadow-lift',
  outline: 'border border-forest/20 text-forest hover:border-forest hover:bg-forest hover:text-ivory',
  ghost: 'text-forest hover:bg-forest/5',
}
const btnSizes = { sm: 'px-4 py-2 text-xs', md: 'px-6 py-3', lg: 'px-8 py-4 text-[15px]' }

type BtnProps = { variant?: BtnVariant; size?: keyof typeof btnSizes; to?: string; arrow?: boolean; className?: string; children: ReactNode } & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'className'>

export function Button({ variant = 'primary', size = 'md', to, arrow, className, children, ...rest }: BtnProps) {
  const cls = cx(btnBase, btnVariants[variant], btnSizes[size], className)
  const inner = (
    <>
      <span className="inline-flex items-center gap-2 whitespace-nowrap">{children}</span>
      {arrow && <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />}
    </>
  )
  return to ? <Link to={to} className={cls}>{inner}</Link> : <button className={cls} {...rest}>{inner}</button>
}

/* ---------- Motion helpers ---------- */
export function Reveal({ children, delay = 0, y = 28, className, ...rest }: { children: ReactNode; delay?: number; y?: number; className?: string } & HTMLMotionProps<'div'>) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, delay, ease }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

export function Counter({ to, suffix = '', prefix = '', decimals = 0 }: { to: number; suffix?: string; prefix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const mv = useMotionValue(0)
  const [val, setVal] = useState('0')
  useEffect(() => {
    if (!inView) return
    const c = animate(mv, to, { duration: 2, ease })
    const unsub = mv.on('change', v => setVal(v.toLocaleString('en-IN', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })))
    return () => { c.stop(); unsub() }
  }, [inView, to, mv, decimals])
  return <span ref={ref}>{prefix}{val}{suffix}</span>
}

/* ---------- Typography ---------- */
export function SectionHeading({ eyebrow, title, text, align = 'left', light, className }: { eyebrow?: string; title: ReactNode; text?: ReactNode; align?: 'left' | 'center'; light?: boolean; className?: string }) {
  return (
    <Reveal className={cx(align === 'center' && 'mx-auto text-center', 'max-w-2xl', className)}>
      {eyebrow && <span className={cx('eyebrow', light && 'text-sage-light', align === 'center' && 'justify-center')}>{eyebrow}</span>}
      <h2 className={cx('mt-5 text-4xl leading-[1.08] sm:text-5xl', light ? 'text-ivory' : 'text-forest')}>{title}</h2>
      {text && <p className={cx('mt-5 text-base leading-relaxed sm:text-lg', light ? 'text-ivory/70' : 'text-muted')}>{text}</p>}
    </Reveal>
  )
}

export function PageHero({ eyebrow, title, text, image, children }: { eyebrow: string; title: ReactNode; text?: string; image?: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-forest pb-20 pt-36 text-ivory sm:pb-28 sm:pt-44">
      {image && (
        <motion.img initial={{ scale: 1.15, opacity: 0 }} animate={{ scale: 1, opacity: 0.28 }} transition={{ duration: 1.8, ease }} src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-forest/40 via-forest/70 to-forest" />
      <div className="grain absolute inset-0" />
      <Blob className="-right-40 -top-40 h-[480px] w-[480px] bg-sage/30" />
      <div className="container-lux relative">
        <motion.span initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }} className="eyebrow text-sage-light">{eyebrow}</motion.span>
        <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.1, ease }} className="mt-6 max-w-4xl text-5xl leading-[1.04] sm:text-6xl lg:text-7xl">{title}</motion.h1>
        {text && <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2, ease }} className="mt-6 max-w-xl text-lg text-ivory/70">{text}</motion.p>}
        {children && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35, duration: 1 }}>{children}</motion.div>}
      </div>
    </section>
  )
}

export function Blob({ className }: { className?: string }) {
  return <div aria-hidden className={cx('pointer-events-none absolute rounded-full blur-3xl', className)} />
}

/* ---------- Small atoms ---------- */
export function Stars({ n = 5, className }: { n?: number; className?: string }) {
  return (
    <div className={cx('flex gap-0.5', className)} aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => <Star key={i} className={cx('h-3.5 w-3.5', i < n ? 'fill-gold text-gold' : 'text-beige-dark')} />)}
    </div>
  )
}

const badgeTones: Record<string, string> = {
  Confirmed: 'bg-sage/15 text-forest', Completed: 'bg-forest text-ivory', Pending: 'bg-gold/15 text-[#8a6d35]',
  Cancelled: 'bg-red-50 text-red-700', 'In Progress': 'bg-sky-50 text-sky-700', Active: 'bg-sage/15 text-forest',
  'Follow-up due': 'bg-gold/15 text-[#8a6d35]', Read: 'bg-sage/15 text-forest', Delivered: 'bg-sky-50 text-sky-700', Failed: 'bg-red-50 text-red-700',
}
export function Badge({ children, tone }: { children: ReactNode; tone?: string }) {
  const key = tone ?? String(children)
  return <span className={cx('inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-medium', badgeTones[key] ?? 'bg-beige text-forest')}><span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />{children}</span>
}

export function Toggle({ on, onChange, label, size = 'md' }: { on: boolean; onChange: (v: boolean) => void; label: string; size?: 'sm' | 'md' }) {
  const w = size === 'sm' ? 'h-5 w-9' : 'h-7 w-12'
  const k = size === 'sm' ? 'h-4 w-4' : 'h-6 w-6'
  return (
    <button role="switch" aria-checked={on} aria-label={label} onClick={() => onChange(!on)}
      className={cx('relative inline-flex shrink-0 items-center rounded-full p-0.5 transition-colors duration-300', w, on ? 'bg-sage' : 'bg-charcoal/15')}>
      <motion.span layout transition={{ type: 'spring', stiffness: 500, damping: 32 }} className={cx('rounded-full bg-white shadow', k, on && 'ml-auto')} />
    </button>
  )
}

export function Tabs<T extends string>({ tabs, value, onChange, className }: { tabs: readonly T[]; value: T; onChange: (t: T) => void; className?: string }) {
  return (
    <div className={cx('no-scrollbar inline-flex max-w-full gap-1 overflow-x-auto rounded-full bg-beige/60 p-1', className)} role="tablist">
      {tabs.map(t => (
        <button key={t} role="tab" aria-selected={value === t} onClick={() => onChange(t)}
          className={cx('relative whitespace-nowrap rounded-full px-4 py-2 text-sm transition-colors', value === t ? 'text-ivory' : 'text-forest/70 hover:text-forest')}>
          {value === t && <motion.span layoutId={`tab-${tabs.join()}`} className="absolute inset-0 rounded-full bg-forest" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
          <span className="relative">{t}</span>
        </button>
      ))}
    </div>
  )
}

export function Modal({ open, onClose, title, children, wide }: { open: boolean; onClose: () => void; title: string; children: ReactNode; wide?: boolean }) {
  useEffect(() => {
    if (!open) return
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [open, onClose])
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[80] grid place-items-end p-0 sm:place-items-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-charcoal/40 backdrop-blur-sm" onClick={onClose} />
          <motion.div role="dialog" aria-modal aria-label={title}
            initial={{ y: 40, opacity: 0, scale: 0.98 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: 30, opacity: 0 }} transition={{ duration: 0.45, ease }}
            className={cx('relative max-h-[90vh] w-full overflow-y-auto rounded-t-3xl bg-ivory p-6 shadow-lift sm:rounded-3xl sm:p-8', wide ? 'max-w-2xl' : 'max-w-lg')}>
            <div className="mb-6 flex items-start justify-between gap-4">
              <h3 className="text-2xl text-forest">{title}</h3>
              <button onClick={onClose} aria-label="Close" className="grid h-9 w-9 place-items-center rounded-full bg-beige/70 text-forest transition hover:rotate-90 hover:bg-beige"><X className="h-4 w-4" /></button>
            </div>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function Toast({ show, children }: { show: boolean; children: ReactNode }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 30, opacity: 0 }} transition={{ ease }}
          className="fixed bottom-6 left-1/2 z-[90] -translate-x-1/2 rounded-full bg-forest px-5 py-3 text-sm text-ivory shadow-lift">{children}</motion.div>
      )}
    </AnimatePresence>
  )
}

export function useToast() {
  const [msg, setMsg] = useState<string | null>(null)
  const show = (m: string) => { setMsg(m); setTimeout(() => setMsg(null), 2600) }
  return { node: <Toast show={!!msg}>{msg}</Toast>, show }
}

export function Avatar({ name, src, size = 40 }: { name: string; src?: string; size?: number }) {
  const initials = name.replace('Dr. ', '').split(' ').map(s => s[0]).slice(0, 2).join('')
  return src
    ? <img src={src} alt={name} style={{ width: size, height: size }} className="shrink-0 rounded-full object-cover ring-2 ring-white" />
    : <span style={{ width: size, height: size }} className="grid shrink-0 place-items-center rounded-full bg-beige font-serif text-sm text-forest ring-2 ring-white">{initials}</span>
}

export const fmtDate = (d: string) => new Date(d + 'T00:00').toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })

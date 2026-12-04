import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, useState, type ComponentType, type ReactNode } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Bell, ChevronDown, LogOut, Menu, Search, Settings, User, X } from 'lucide-react'
import { Avatar, Logo, cx, ease } from '../components/ui'

export type NavItem = { to: string; label: string; icon: ComponentType<{ className?: string }>; end?: boolean; badge?: string }
export type NavGroup = { title?: string; items: NavItem[] }

function useClickOutside(cb: () => void) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const h = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && cb()
    document.addEventListener('mousedown', h)
    return () => document.removeEventListener('mousedown', h)
  }, [cb])
  return ref
}

function Dropdown({ trigger, children, width = 'w-72' }: { trigger: ReactNode; children: ReactNode; width?: string }) {
  const [open, setOpen] = useState(false)
  const ref = useClickOutside(() => setOpen(false))
  return (
    <div ref={ref} className="relative">
      <div onClick={() => setOpen(o => !o)}>{trigger}</div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: 8, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 4 }} transition={{ duration: 0.25, ease }}
            onClick={() => setOpen(false)} className={cx('absolute right-0 top-full z-50 mt-2 origin-top-right rounded-2xl bg-white p-2 shadow-lift ring-1 ring-charcoal/5', width)}>
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

type Props = { groups: NavGroup[]; label: string; user: { name: string; role: string; photo?: string }; notifications: { title: string; text: string; time: string }[]; base: string; logoutTo: string; sidebarFooter?: ReactNode; dark?: boolean }

export default function DashboardShell({ groups, label, user, notifications, base, logoutTo, sidebarFooter, dark }: Props) {
  const [mobile, setMobile] = useState(false)
  const { pathname } = useLocation()
  const nav = useNavigate()
  useEffect(() => { setMobile(false) }, [pathname])
  const all = groups.flatMap(g => g.items)
  const current = [...all].sort((a, b) => b.to.length - a.to.length).find(i => pathname.startsWith(i.to))

  const sidebar = (
    <div className={cx('flex h-full flex-col', dark ? 'bg-forest-deep text-ivory' : 'bg-white')}>
      <div className="flex items-center justify-between px-6 pb-4 pt-6">
        <Logo light={dark} />
        <button className="lg:hidden" onClick={() => setMobile(false)} aria-label="Close menu"><X className="h-5 w-5" /></button>
      </div>
      <div className={cx('mx-6 mb-4 rounded-full px-3 py-1 text-center text-[10px] uppercase tracking-[0.25em]', dark ? 'bg-ivory/10 text-sage-light' : 'bg-sage/10 text-sage')}>{label}</div>
      <nav className="no-scrollbar flex-1 space-y-6 overflow-y-auto px-3 pb-6">
        {groups.map((g, gi) => (
          <div key={gi}>
            {g.title && <div className={cx('px-3 pb-2 text-[10px] uppercase tracking-[0.2em]', dark ? 'text-ivory/35' : 'text-charcoal/35')}>{g.title}</div>}
            <div className="space-y-0.5">
              {g.items.map(it => (
                <NavLink key={it.to} to={it.to} end={it.end} className={({ isActive }) => cx('group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition',
                  isActive ? (dark ? 'text-forest' : 'text-ivory') : dark ? 'text-ivory/65 hover:bg-ivory/5 hover:text-ivory' : 'text-charcoal/65 hover:bg-ivory hover:text-forest')}>
                  {({ isActive }) => (<>
                    {isActive && <motion.span layoutId={`side-${base}`} className={cx('absolute inset-0 rounded-xl', dark ? 'bg-ivory' : 'bg-forest')} transition={{ type: 'spring', stiffness: 400, damping: 36 }} />}
                    <it.icon className="relative h-[18px] w-[18px]" />
                    <span className="relative flex-1">{it.label}</span>
                    {it.badge && <span className={cx('relative rounded-full px-1.5 py-0.5 text-[10px]', isActive ? 'bg-sage text-white' : 'bg-sage/15 text-sage')}>{it.badge}</span>}
                  </>)}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </nav>
      {sidebarFooter && <div className="p-4">{sidebarFooter}</div>}
    </div>
  )

  return (
    <div className="min-h-svh bg-ivory">
      <aside className={cx('fixed inset-y-0 left-0 z-40 hidden w-64 lg:block', !dark && 'border-r border-charcoal/5')}>{sidebar}</aside>
      <AnimatePresence>
        {mobile && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMobile(false)} className="fixed inset-0 z-40 bg-charcoal/40 backdrop-blur-sm lg:hidden" />
            <motion.aside initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={{ duration: 0.45, ease }} className="fixed inset-y-0 left-0 z-50 w-72 shadow-lift lg:hidden">{sidebar}</motion.aside>
          </>
        )}
      </AnimatePresence>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 border-b border-charcoal/5 bg-ivory/85 backdrop-blur-xl">
          <div className="flex h-16 items-center gap-3 px-4 sm:px-8">
            <button onClick={() => setMobile(true)} className="grid h-10 w-10 place-items-center rounded-xl bg-white ring-1 ring-charcoal/5 lg:hidden" aria-label="Open menu"><Menu className="h-4 w-4" /></button>
            <div className="hidden min-w-0 sm:block">
              <div className="flex items-center gap-2 text-[11px] text-muted">{label}<span className="rounded-full bg-gold/15 px-2 py-0.5 text-[10px] text-[#8a6d35]">Demo data</span></div>
              <div className="truncate font-serif text-lg leading-tight text-forest">{current?.label ?? 'Overview'}</div>
            </div>
            <label className="relative ml-auto hidden md:block">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input placeholder="Search…" className="w-64 rounded-full border border-charcoal/10 bg-white py-2 pl-10 pr-12 text-sm outline-none transition focus:w-80 focus:border-sage" />
              <kbd className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md bg-beige/70 px-1.5 text-[10px] text-muted">⌘K</kbd>
            </label>
            <div className="ml-auto flex items-center gap-2 md:ml-0">
              <Dropdown width="w-80" trigger={
                <button className="relative grid h-10 w-10 place-items-center rounded-full bg-white ring-1 ring-charcoal/5 transition hover:ring-sage" aria-label="Notifications">
                  <Bell className="h-4 w-4 text-forest" /><span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-gold ring-2 ring-white" />
                </button>}>
                <div className="flex items-center justify-between px-3 py-2"><span className="font-serif text-lg text-forest">Notifications</span><span className="text-xs text-sage">{notifications.length} new</span></div>
                {notifications.map((n, i) => (
                  <div key={i} className="rounded-xl px-3 py-2.5 hover:bg-ivory">
                    <div className="flex justify-between gap-2 text-sm font-medium text-forest"><span>{n.title}</span><span className="shrink-0 text-[11px] font-normal text-muted">{n.time}</span></div>
                    <p className="mt-0.5 text-xs text-muted">{n.text}</p>
                  </div>
                ))}
              </Dropdown>
              <Dropdown width="w-56" trigger={
                <button className="flex items-center gap-2 rounded-full bg-white py-1 pl-1 pr-3 ring-1 ring-charcoal/5 transition hover:ring-sage">
                  <Avatar name={user.name} src={user.photo} size={32} />
                  <span className="hidden text-left sm:block"><span className="block text-sm leading-tight text-forest">{user.name}</span><span className="block text-[11px] leading-tight text-muted">{user.role}</span></span>
                  <ChevronDown className="h-3.5 w-3.5 text-muted" />
                </button>}>
                <Link to={`${base}/${base === '/portal' ? 'profile' : 'settings'}`} className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-forest hover:bg-ivory"><User className="h-4 w-4" />My profile</Link>
                <Link to={`${base}/${base === '/portal' ? 'reminders' : 'settings'}`} className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-forest hover:bg-ivory"><Settings className="h-4 w-4" />Preferences</Link>
                <div className="my-1 h-px bg-charcoal/5" />
                <button onClick={() => nav(logoutTo)} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-red-700 hover:bg-red-50"><LogOut className="h-4 w-4" />Sign out</button>
              </Dropdown>
            </div>
          </div>
        </header>
        <motion.main key={pathname} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease }} className="px-4 py-6 sm:px-8 sm:py-8">
          <Outlet />
        </motion.main>
      </div>
    </div>
  )
}

/** Shared page header used inside dashboards. */
export function DashHeader({ title, text, actions }: { title: ReactNode; text?: string; actions?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div><h1 className="text-3xl text-forest sm:text-4xl">{title}</h1>{text && <p className="mt-1.5 text-sm text-muted">{text}</p>}</div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  )
}

import { motion } from 'framer-motion'
import { useState, type ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Eye, EyeOff, LayoutDashboard, Loader2, ShieldCheck } from 'lucide-react'
import { Button, Logo, cx, ease } from '../../components/ui'
import { IMAGES } from '../../data/mock'
import { doctor } from '../../data/clinic'

function AuthShell({ image, quote, children }: { image: string; quote?: boolean; children: ReactNode }) {
  return (
    <div className="grid min-h-svh lg:grid-cols-[1.05fr_1fr]">
      <div className="relative hidden overflow-hidden bg-forest lg:block">
        <motion.img initial={{ scale: 1.1 }} animate={{ scale: 1 }} transition={{ duration: 2, ease }} src={image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/40 to-forest-deep/20" />
        <div className="relative flex h-full flex-col justify-between p-12 text-ivory">
          <Logo light />
          {quote && (
            <motion.blockquote initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 1, ease }} className="max-w-md">
              <p className="font-serif text-3xl leading-snug">“{doctor.mission}”</p>
              <footer className="mt-6 flex items-center gap-3 text-sm"><img src={doctor.photo} alt="" className="h-10 w-10 rounded-full object-cover object-[58%_47%]" />{doctor.name}<span className="text-ivory/50">· {doctor.qualification}, {doctor.role}</span></footer>
            </motion.blockquote>
          )}
        </div>
      </div>
      <div className="flex flex-col bg-ivory px-5 py-8 sm:px-12">
        <div className="flex items-center justify-between">
          <div className="lg:hidden"><Logo /></div>
          <Link to="/" className="ml-auto inline-flex items-center gap-2 text-sm text-muted hover:text-forest"><ArrowLeft className="h-4 w-4" />Back to site</Link>
        </div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }} className="m-auto w-full max-w-md py-12">{children}</motion.div>
      </div>
    </div>
  )
}

function Password({ id }: { id: string }) {
  const [show, setShow] = useState(false)
  return (
    <div className="relative">
      <input id={id} type={show ? 'text' : 'password'} defaultValue="demo1234" className="input pr-12" />
      <button type="button" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'} className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-muted">{show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</button>
    </div>
  )
}

/** Demo login — no real auth; just a short delay and redirect. */
function useDemoLogin(to: string) {
  const nav = useNavigate()
  const [loading, setLoading] = useState(false)
  return { loading, submit: (e: React.FormEvent) => { e.preventDefault(); setLoading(true); setTimeout(() => nav(to), 900) } }
}

export function PatientLogin() {
  const { loading, submit } = useDemoLogin('/portal')
  const [method, setMethod] = useState<'email' | 'otp'>('email')
  return (
    <AuthShell image={IMAGES.remedies} quote>
      <span className="eyebrow">Patient portal</span>
      <h1 className="mt-4 text-4xl text-forest sm:text-5xl">Welcome back.</h1>
      <p className="mt-3 text-muted">Sign in to view appointments, prescriptions and your treatment journey.</p>
      <div className="mt-8 grid grid-cols-2 gap-1 rounded-full bg-beige/60 p-1 text-sm">
        {(['email', 'otp'] as const).map(m => <button key={m} onClick={() => setMethod(m)} className={cx('rounded-full py-2 transition', method === m ? 'bg-white text-forest shadow-soft' : 'text-muted')}>{m === 'email' ? 'Email & password' : 'WhatsApp OTP'}</button>)}
      </div>
      <form onSubmit={submit} className="mt-6 space-y-4">
        {method === 'email' ? (
          <>
            <div><label className="label" htmlFor="l-email">Email</label><input id="l-email" type="email" defaultValue="riya.patel@example.com" className="input" /></div>
            <div><div className="flex justify-between"><label className="label" htmlFor="l-pw">Password</label><Link to="/forgot-password" className="text-xs text-sage hover:text-forest">Forgot password?</Link></div><Password id="l-pw" /></div>
          </>
        ) : (
          <>
            <div><label className="label" htmlFor="l-ph">WhatsApp number</label><input id="l-ph" defaultValue="+91 98250 11223" className="input" /></div>
            <div><label className="label">One-time code</label><div className="grid grid-cols-6 gap-2">{'482915'.split('').map((d, i) => <input key={i} defaultValue={d} maxLength={1} aria-label={`Digit ${i + 1}`} className="input !px-0 text-center font-serif text-xl" />)}</div></div>
          </>
        )}
        <Button className="w-full" size="lg" disabled={loading}>{loading ? <><Loader2 className="h-4 w-4 animate-spin" />Signing in…</> : 'Sign in'}</Button>
      </form>
      <p className="mt-6 text-center text-sm text-muted">New to VitalCare? <Link to="/register" className="text-forest underline-offset-4 hover:underline">Create an account</Link></p>
      <p className="mt-8 rounded-2xl bg-beige/50 p-4 text-center text-xs text-muted">Demo mode — any credentials will sign you in.</p>
    </AuthShell>
  )
}

export function PatientRegister() {
  const { loading, submit } = useDemoLogin('/portal')
  return (
    <AuthShell image={IMAGES.botanical} quote>
      <span className="eyebrow">Join VitalCare</span>
      <h1 className="mt-4 text-4xl text-forest sm:text-5xl">Create your account.</h1>
      <p className="mt-3 text-muted">Manage appointments, reminders and records in one calm place.</p>
      <form onSubmit={submit} className="mt-8 grid gap-4 sm:grid-cols-2">
        <div><label className="label" htmlFor="r-f">First name</label><input id="r-f" className="input" required /></div>
        <div><label className="label" htmlFor="r-l">Last name</label><input id="r-l" className="input" required /></div>
        <div><label className="label" htmlFor="r-dob">Date of birth</label><input id="r-dob" type="date" className="input" /></div>
        <div><label className="label" htmlFor="r-g">Gender</label><select id="r-g" className="input"><option>Female</option><option>Male</option><option>Other</option><option>Prefer not to say</option></select></div>
        <div className="sm:col-span-2"><label className="label" htmlFor="r-ph">WhatsApp number</label><input id="r-ph" className="input" required placeholder="+91" /></div>
        <div className="sm:col-span-2"><label className="label" htmlFor="r-e">Email</label><input id="r-e" type="email" className="input" required /></div>
        <div className="sm:col-span-2"><label className="label" htmlFor="r-pw">Password</label><Password id="r-pw" /></div>
        <label className="flex items-start gap-3 text-xs text-muted sm:col-span-2"><input type="checkbox" required className="mt-0.5 h-4 w-4 accent-[#254C3A]" />I agree to the terms and consent to receive appointment updates on WhatsApp.</label>
        <Button className="w-full sm:col-span-2" size="lg" disabled={loading}>{loading ? <><Loader2 className="h-4 w-4 animate-spin" />Creating account…</> : 'Create account'}</Button>
      </form>
      <p className="mt-6 text-center text-sm text-muted">Already registered? <Link to="/login" className="text-forest underline-offset-4 hover:underline">Sign in</Link></p>
    </AuthShell>
  )
}

export function AdminLogin() {
  const { loading, submit } = useDemoLogin('/admin')
  return (
    <div className="relative grid min-h-svh place-items-center overflow-hidden bg-forest-deep px-5">
      <div className="grain absolute inset-0" />
      <div className="absolute -left-40 top-0 h-[600px] w-[600px] rounded-full bg-sage/25 blur-3xl" />
      <div className="absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-gold/15 blur-3xl" />
      <motion.div initial={{ opacity: 0, y: 30, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.9, ease }} className="relative w-full max-w-md rounded-[32px] bg-ivory p-8 shadow-lift sm:p-10">
        <Logo />
        <div className="mt-8 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-sage"><LayoutDashboard className="h-4 w-4" />Clinic administration</div>
        <h1 className="mt-3 text-4xl text-forest">Staff sign in</h1>
        <form onSubmit={submit} className="mt-8 space-y-4">
          <div><label className="label" htmlFor="a-e">Work email</label><input id="a-e" type="email" defaultValue="admin@vitalcare.demo" className="input" /></div>
          <div><label className="label" htmlFor="a-pw">Password</label><Password id="a-pw" /></div>
          <div className="flex items-center justify-between text-sm"><label className="flex items-center gap-2 text-muted"><input type="checkbox" defaultChecked className="accent-[#254C3A]" />Remember device</label><Link to="/forgot-password" className="text-sage">Reset</Link></div>
          <Button className="w-full" size="lg" disabled={loading}>{loading ? <><Loader2 className="h-4 w-4 animate-spin" />Verifying…</> : 'Sign in to dashboard'}</Button>
        </form>
        <p className="mt-6 flex items-center justify-center gap-2 text-xs text-muted"><ShieldCheck className="h-4 w-4 text-sage" />Demo mode · no real authentication</p>
      </motion.div>
    </div>
  )
}

export function ForgotPassword() {
  const [stage, setStage] = useState<'request' | 'sending' | 'sent'>('request')
  return (
    <AuthShell image={IMAGES.leaves} quote>
      <span className="eyebrow">Account recovery</span>
      {stage !== 'sent' ? (
        <>
          <h1 className="mt-4 text-4xl text-forest sm:text-5xl">Forgot your password?</h1>
          <p className="mt-3 text-muted">Enter your registered email or WhatsApp number and we’ll send a reset link.</p>
          <form onSubmit={e => { e.preventDefault(); setStage('sending'); setTimeout(() => setStage('sent'), 1000) }} className="mt-8 space-y-4">
            <div><label className="label" htmlFor="fp">Email or WhatsApp number</label><input id="fp" required className="input" placeholder="you@example.com or +91…" /></div>
            <Button className="w-full" size="lg" disabled={stage === 'sending'}>{stage === 'sending' ? <><Loader2 className="h-4 w-4 animate-spin" />Sending…</> : 'Send reset link'}</Button>
          </form>
        </>
      ) : (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="mt-4 text-4xl text-forest sm:text-5xl">Check your messages.</h1>
          <p className="mt-3 text-muted">If an account exists, a reset link has been sent. (Demo — nothing was actually sent.)</p>
          <Button to="/login" className="mt-8 w-full" size="lg">Back to sign in</Button>
        </motion.div>
      )}
      <p className="mt-6 text-center text-sm text-muted">Remembered it? <Link to="/login" className="text-forest underline-offset-4 hover:underline">Sign in</Link></p>
    </AuthShell>
  )
}

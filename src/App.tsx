import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import SiteLayout from './layouts/SiteLayout'
import Home from './pages/site/Home'
import About from './pages/site/About'
import DoctorPage from './pages/site/Doctor'
import { TreatmentDetail, TreatmentsPage } from './pages/site/Treatments'
import { BlogDetail, BlogPage, BookPage, ContactPage, StoriesPage } from './pages/site/Misc'
import { AdminLogin, ForgotPassword, PatientLogin, PatientRegister } from './pages/site/Auth'
import * as P from './pages/portal/Portal'
import { AdminAppointments, AdminCalendar, AdminDashboard, AdminLayout, AdminPatientDetail, AdminPatients } from './pages/admin/AdminCore'
import { AdminContent, AdminDoctors, AdminPrescriptions, AdminReports, AdminSettings, AdminTreatments, AdminWhatsApp } from './pages/admin/AdminManage'
import { ease } from './components/ui'

function ScrollTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

function Preloader() {
  // Brand reveal only when landing on the homepage; deep links open instantly.
  const [show, setShow] = useState(() => window.location.pathname === '/')
  useEffect(() => { const t = setTimeout(() => setShow(false), 1600); return () => clearTimeout(t) }, [])
  return (
    <AnimatePresence>
      {show && (
        <motion.div exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.9, ease }} className="fixed inset-0 z-[100] grid place-items-center bg-forest-deep text-ivory">
          <div className="text-center">
            <motion.svg viewBox="0 0 24 24" className="mx-auto h-14 w-14" fill="none">
              <motion.path d="M12 3c-4.2 3.4-5 8.4-2.5 12.6.9 1.5 1.7 2.4 2.5 2.4s1.6-.9 2.5-2.4C17 11.4 16.2 6.4 12 3z" stroke="#A5B8A6" strokeWidth="0.8"
                initial={{ pathLength: 0, fill: 'rgba(232,225,211,0)' }} animate={{ pathLength: 1, fill: 'rgba(232,225,211,1)' }} transition={{ pathLength: { duration: 1, ease }, fill: { delay: 0.8, duration: 0.5 } }} />
              <motion.path d="M12 7.5V21" stroke="#254C3A" strokeWidth="1" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1, duration: 0.4 }} />
            </motion.svg>
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.8, ease }} className="mt-5 font-serif text-3xl tracking-tight">VitalCare</motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="mt-1 text-[10px] uppercase tracking-[0.4em] text-sage-light">Homeopathy</motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Preloader />
      <ScrollTop />
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="doctor" element={<DoctorPage />} />
          <Route path="doctors/*" element={<Navigate to="/doctor" replace />} />
          <Route path="treatments" element={<TreatmentsPage />} />
          <Route path="treatments/:slug" element={<TreatmentDetail />} />
          <Route path="book" element={<BookPage />} />
          <Route path="blog" element={<BlogPage />} />
          <Route path="blog/:slug" element={<BlogDetail />} />
          <Route path="stories" element={<StoriesPage />} />
          <Route path="testimonials" element={<Navigate to="/stories" replace />} />
          <Route path="contact" element={<ContactPage />} />
        </Route>
        <Route path="login" element={<PatientLogin />} />
        <Route path="register" element={<PatientRegister />} />
        <Route path="forgot-password" element={<ForgotPassword />} />
        <Route path="admin/login" element={<AdminLogin />} />

        <Route path="portal" element={<P.PortalLayout />}>
          <Route index element={<P.PortalOverview />} />
          <Route path="book" element={<P.PortalBook />} />
          <Route path="upcoming" element={<P.PortalUpcoming />} />
          <Route path="history" element={<P.PortalHistory />} />
          <Route path="prescriptions" element={<P.PortalPrescriptions />} />
          <Route path="medical-history" element={<P.PortalMedical />} />
          <Route path="timeline" element={<P.PortalTimeline />} />
          <Route path="notifications" element={<P.PortalNotifications />} />
          <Route path="reminders" element={<P.PortalReminders />} />
          <Route path="profile" element={<P.PortalProfile />} />
        </Route>

        <Route path="admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="patients" element={<AdminPatients />} />
          <Route path="patients/:id" element={<AdminPatientDetail />} />
          <Route path="appointments" element={<AdminAppointments />} />
          <Route path="calendar" element={<AdminCalendar />} />
          <Route path="doctors" element={<AdminDoctors />} />
          <Route path="prescriptions" element={<AdminPrescriptions />} />
          <Route path="treatments" element={<AdminTreatments />} />
          <Route path="whatsapp" element={<AdminWhatsApp />} />
          <Route path="reports" element={<AdminReports />} />
          <Route path="content" element={<AdminContent />} />
          <Route path="settings" element={<AdminSettings />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

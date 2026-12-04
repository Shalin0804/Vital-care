/**
 * Treatment categories mirror the clinic's real "We treat…" list.
 * Everything else here (patients, appointments, testimonials, articles, metrics) is
 * FICTIONAL DEMO DATA for the prototype and is labelled as such in the UI.
 */
import { doctor } from './clinic'

export const img = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

export const IMAGES = {
  remedies: '/clinic/remedies.jpg',
  herbs: img('1466781783364-36c955e42a7f'), // eucalyptus sprig
  bottles: '/clinic/remedies.jpg', // homeopathic globules (clinic photo)
  spa: img('1600334089648-b0d9d3028eb2'),
  yoga: img('1544367567-0f2fcb009e0b'),
  meditate: img('1506126613408-eca07ce68773', 1800),
  botanical: img('1501004318641-b39e6451bec6'), // single plant, white backdrop
  leaves: img('1501004318641-b39e6451bec6'),
  plants: img('1466781783364-36c955e42a7f'),
  flowers: img('1515377905703-c4788e51af15'), // dropper, natural remedy
  food: img('1490645935967-10de6ba17061'),
  calm: img('1545205597-3d9d02c29597'),
  greens: img('1466781783364-36c955e42a7f'),
  hands: img('1584515933487-779824d29309'),
}

export type Treatment = { slug: string; name: string; short: string; tagline: string; image: string; icon: string; description: string; conditions: string[]; approach: string[] }

const approach = ['Detailed case-taking — physical, mental and emotional', 'Individualised classical homeopathic remedy', 'Regular follow-ups to track your progress', 'Lifestyle guidance alongside treatment']

export const treatments: Treatment[] = [
  { slug: 'pediatric', name: 'Pediatric Conditions', short: 'Pediatric', tagline: 'Gentle care for growing bodies.', icon: 'Baby', image: IMAGES.greens,
    description: 'Homeopathy suits children well — remedies are gentle and easy to take. VitalCare treats recurring childhood complaints as well as developmental and behavioural concerns, always with the parents closely involved.',
    conditions: ['Recurrent Cold & Cough', 'Tonsillitis', 'Allergies', 'Poor Immunity', 'Autism Spectrum Disorders', 'ADHD', 'Bedwetting', 'Growth & Appetite Issues'], approach },
  { slug: 'womens-health', name: 'Women’s Health', short: 'Women’s Health', tagline: 'Support through every phase of life.', icon: 'Flower2', image: IMAGES.flowers,
    description: 'From menstrual and hormonal concerns to fertility and menopause, care is shaped around each woman’s individual constitution and history.',
    conditions: ['PCOS / PCOD', 'Irregular Periods', 'Menstrual Cramps', 'Hormonal Imbalance', 'Fibroids', 'Infertility', 'Menopause-related Issues', 'Thyroid Disorders'], approach },
  { slug: 'lifestyle-chronic', name: 'Lifestyle & Chronic Diseases', short: 'Lifestyle & Chronic', tagline: 'Long-term care for long-term concerns.', icon: 'HeartPulse', image: IMAGES.food,
    description: 'Chronic and lifestyle disorders are a core focus of Dr. Jay Sarvaiya’s practice. Treatment is personalised and, where relevant, supportive alongside your existing medical care.',
    conditions: ['Diabetes (Supportive Care)', 'Hypertension', 'High Cholesterol', 'Obesity', 'Migraine', 'Hair Fall & Dandruff', 'Skin Disorders (Psoriasis, Eczema, Acne)', 'Allergic Rhinitis'], approach },
  { slug: 'bone-joint', name: 'Bone & Joint Disorders', short: 'Bone & Joint', tagline: 'Care for stiffness, pain and mobility.', icon: 'Bone', image: IMAGES.yoga,
    description: 'Joint conditions are approached holistically — looking at the whole person, not just the affected joint — with individualised remedies and regular review.',
    conditions: ['Osteoarthritis', 'Rheumatoid Arthritis', 'Cervical & Lumbar Spondylosis', 'Gout', 'Joint Pain & Stiffness'], approach },
  { slug: 'mental-emotional', name: 'Mental & Emotional Health', short: 'Mind & Emotions', tagline: 'Treating mind, body and emotions.', icon: 'Brain', image: IMAGES.meditate,
    description: 'Homeopathy considers emotional wellbeing an essential part of health. VitalCare offers compassionate, confidential care for adults and children.',
    conditions: ['Anxiety', 'Depression', 'Low Mood', 'Insomnia', 'Stress', 'Mood Swings', 'Behavioral Issues in Children'], approach },
  { slug: 'autoimmune-chronic', name: 'Autoimmune & Other Chronic Conditions', short: 'Autoimmune', tagline: 'Patient, personalised long-term care.', icon: 'ShieldPlus', image: IMAGES.leaves,
    description: 'Recurring and long-standing conditions are treated with classical, personalised homeopathy and careful follow-up.',
    conditions: ['Thyroid Disorders', 'IBS & Acidity', 'Asthma', 'Recurrent Infections', 'Alopecia', 'Urinary Tract Infections'], approach },
]

export type Article = { slug: string; title: string; excerpt: string; category: string; image: string; author: string; date: string; read: number }

/** Demo articles — to be replaced with the clinic's own writing. */
export const articles: Article[] = [
  { slug: 'what-is-classical-homeopathy', title: 'What Is Classical Homeopathy?', excerpt: 'An introduction to the individualised approach behind every VitalCare consultation.', category: 'Homeopathy Basics', image: IMAGES.bottles, author: 'VitalCare Team', date: 'Nov 28, 2026', read: 6 },
  { slug: 'preparing-for-your-first-consultation', title: 'Preparing for Your First Consultation', excerpt: 'What to bring, what we will ask, and how to get the most from your visit.', category: 'Patient Guide', image: IMAGES.hands, author: 'VitalCare Team', date: 'Nov 19, 2026', read: 4 },
  { slug: 'children-and-homeopathy', title: 'Children and Homeopathy: A Parent’s Guide', excerpt: 'How paediatric consultations work and what parents can expect.', category: 'Children', image: IMAGES.greens, author: 'VitalCare Team', date: 'Nov 08, 2026', read: 5 },
  { slug: 'lifestyle-and-chronic-care', title: 'Lifestyle Habits That Support Chronic Care', excerpt: 'Simple daily routines that work alongside your treatment plan.', category: 'Lifestyle', image: IMAGES.food, author: 'VitalCare Team', date: 'Oct 30, 2026', read: 5 },
  { slug: 'online-consultations', title: 'How Online Consultations Work', excerpt: 'Consult from home — a step-by-step look at VitalCare’s digital consultations.', category: 'Patient Guide', image: IMAGES.meditate, author: 'VitalCare Team', date: 'Oct 21, 2026', read: 3 },
  { slug: 'taking-your-remedies', title: 'Taking Your Remedies Correctly', excerpt: 'Practical tips on storing and taking homeopathic medicines.', category: 'Homeopathy Basics', image: IMAGES.leaves, author: 'VitalCare Team', date: 'Oct 12, 2026', read: 4 },
]

export type Testimonial = { name: string; city: string; quote: string; condition: string }

/** Demo testimonials — clearly labelled in the UI. Real feedback lives in the clinic's video testimonials and Google reviews. */
export const testimonials: Testimonial[] = [
  { name: 'Demo Patient A', city: 'Rajkot', quote: 'The consultation was unhurried and thorough. Dr. Sarvaiya asked about things no one had asked me before, and explained every step of the treatment.', condition: 'Skin care' },
  { name: 'Demo Patient B', city: 'Paddhari', quote: 'Having the Sunday OPD close to home made regular follow-ups easy for our family.', condition: 'Paediatric care' },
  { name: 'Demo Patient C', city: 'Rajkot', quote: 'The online consultation was simple to book and felt just as personal as visiting the clinic.', condition: 'Online consultation' },
  { name: 'Demo Patient D', city: 'Rajkot', quote: 'Calm clinic, clear guidance and gentle remedies. I always knew when my next follow-up was due.', condition: 'Women’s health' },
]

/** 30-minute slots inside the clinic's OPD hours (10:00–13:30, 16:00–20:30). */
export const timeSlots = ['10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '13:00', '16:00', '16:30', '17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00']

// ---------- Portal / Admin demo data (fictional) ----------

export type Status = 'Confirmed' | 'Pending' | 'Completed' | 'Cancelled' | 'In Progress'
export type Location = 'Rajkot OPD' | 'Paddhari OPD' | 'Online'

export type Appointment = { id: string; patient: string; patientId: string; doctor: string; date: string; time: string; type: string; status: Status; location: Location }

const D = doctor.name
export const appointments: Appointment[] = [
  { id: 'APT-2041', patient: 'Riya Patel', patientId: 'P-1001', doctor: D, date: '2026-12-04', time: '10:00', type: 'Follow-up', status: 'Completed', location: 'Rajkot OPD' },
  { id: 'APT-2042', patient: 'Harsh Mehta', patientId: 'P-1002', doctor: D, date: '2026-12-04', time: '10:30', type: 'New consultation', status: 'In Progress', location: 'Rajkot OPD' },
  { id: 'APT-2043', patient: 'Krupa Shah', patientId: 'P-1003', doctor: D, date: '2026-12-04', time: '11:30', type: 'Follow-up', status: 'Confirmed', location: 'Online' },
  { id: 'APT-2044', patient: 'Nirav Joshi', patientId: 'P-1004', doctor: D, date: '2026-12-04', time: '12:30', type: 'Follow-up', status: 'Confirmed', location: 'Rajkot OPD' },
  { id: 'APT-2045', patient: 'Pooja Rathod', patientId: 'P-1005', doctor: D, date: '2026-12-04', time: '16:30', type: 'New consultation', status: 'Pending', location: 'Rajkot OPD' },
  { id: 'APT-2046', patient: 'Vivaan Desai', patientId: 'P-1006', doctor: D, date: '2026-12-04', time: '18:00', type: 'Follow-up', status: 'Pending', location: 'Online' },
  { id: 'APT-2047', patient: 'Hetal Parmar', patientId: 'P-1007', doctor: D, date: '2026-12-05', time: '11:00', type: 'Follow-up', status: 'Confirmed', location: 'Rajkot OPD' },
  { id: 'APT-2048', patient: 'Aarav Vaghela', patientId: 'P-1008', doctor: D, date: '2026-12-06', time: '10:30', type: 'New consultation', status: 'Pending', location: 'Paddhari OPD' },
  { id: 'APT-2049', patient: 'Bhavna Chauhan', patientId: 'P-1009', doctor: D, date: '2026-12-06', time: '16:00', type: 'Follow-up', status: 'Confirmed', location: 'Paddhari OPD' },
  { id: 'APT-2050', patient: 'Jignesh Solanki', patientId: 'P-1010', doctor: D, date: '2026-12-07', time: '17:30', type: 'Follow-up', status: 'Cancelled', location: 'Rajkot OPD' },
  { id: 'APT-2051', patient: 'Riya Patel', patientId: 'P-1001', doctor: D, date: '2026-12-09', time: '11:00', type: 'Follow-up', status: 'Confirmed', location: 'Rajkot OPD' },
  { id: 'APT-2052', patient: 'Krupa Shah', patientId: 'P-1003', doctor: D, date: '2026-12-11', time: '19:00', type: 'Follow-up', status: 'Pending', location: 'Online' },
]

export type Patient = { id: string; name: string; age: number; gender: 'F' | 'M'; phone: string; email: string; city: string; condition: string; category: string; lastVisit: string; status: 'Active' | 'Follow-up due' | 'Completed'; visits: number }

export const patients: Patient[] = [
  { id: 'P-1001', name: 'Riya Patel', age: 29, gender: 'F', phone: '+91 98250 11223', email: 'riya.patel@example.com', city: 'Rajkot', condition: 'Hypothyroidism', category: 'Women’s Health', lastVisit: '2026-12-04', status: 'Active', visits: 6 },
  { id: 'P-1002', name: 'Harsh Mehta', age: 41, gender: 'M', phone: '+91 98790 33441', email: 'harsh.m@example.com', city: 'Rajkot', condition: 'Migraine', category: 'Lifestyle & Chronic', lastVisit: '2026-12-04', status: 'Active', visits: 1 },
  { id: 'P-1003', name: 'Krupa Shah', age: 33, gender: 'F', phone: '+91 99090 55662', email: 'krupa.s@example.com', city: 'Ahmedabad', condition: 'PCOS', category: 'Women’s Health', lastVisit: '2026-11-21', status: 'Follow-up due', visits: 5 },
  { id: 'P-1004', name: 'Nirav Joshi', age: 38, gender: 'M', phone: '+91 98240 77881', email: 'nirav.j@example.com', city: 'Rajkot', condition: 'Insomnia', category: 'Mental & Emotional', lastVisit: '2026-11-18', status: 'Active', visits: 4 },
  { id: 'P-1005', name: 'Pooja Rathod', age: 45, gender: 'F', phone: '+91 94260 22113', email: 'pooja.r@example.com', city: 'Rajkot', condition: 'Osteoarthritis', category: 'Bone & Joint', lastVisit: '2026-11-02', status: 'Follow-up due', visits: 3 },
  { id: 'P-1006', name: 'Vivaan Desai', age: 7, gender: 'M', phone: '+91 98980 44551', email: 'desai.family@example.com', city: 'Morbi', condition: 'Recurrent cold & cough', category: 'Pediatric', lastVisit: '2026-10-28', status: 'Active', visits: 7 },
  { id: 'P-1007', name: 'Hetal Parmar', age: 31, gender: 'F', phone: '+91 94270 66772', email: 'hetal.p@example.com', city: 'Rajkot', condition: 'Acne', category: 'Lifestyle & Chronic', lastVisit: '2026-10-15', status: 'Completed', visits: 6 },
  { id: 'P-1008', name: 'Aarav Vaghela', age: 9, gender: 'M', phone: '+91 98790 11009', email: 'vaghela.family@example.com', city: 'Paddhari', condition: 'Tonsillitis', category: 'Pediatric', lastVisit: '2026-10-09', status: 'Active', visits: 2 },
  { id: 'P-1009', name: 'Bhavna Chauhan', age: 56, gender: 'F', phone: '+91 98250 88220', email: 'bhavna.c@example.com', city: 'Paddhari', condition: 'Menopause-related issues', category: 'Women’s Health', lastVisit: '2026-09-30', status: 'Completed', visits: 8 },
  { id: 'P-1010', name: 'Jignesh Solanki', age: 27, gender: 'M', phone: '+91 97250 33114', email: 'jignesh.s@example.com', city: 'Rajkot', condition: 'Allergic rhinitis', category: 'Lifestyle & Chronic', lastVisit: '2026-09-22', status: 'Follow-up due', visits: 2 },
]

export type Medicine = { remedy: string; potency: string; dosage: string; duration: string }
export type Prescription = { id: string; date: string; doctor: string; patient: string; patientId: string; medicines: Medicine[]; notes: string; status: 'Active' | 'Completed' }

export const prescriptions: Prescription[] = [
  { id: 'RX-3310', date: '2026-12-04', doctor: D, patient: 'Riya Patel', patientId: 'P-1001', medicines: [{ remedy: 'Calcarea Carbonica', potency: '200C', dosage: '4 pills, once weekly', duration: '4 weeks' }, { remedy: 'Placebo (SL)', potency: '—', dosage: '4 pills, twice daily', duration: '4 weeks' }], notes: 'Avoid coffee, mint and strong flavours 30 minutes before and after medicine.', status: 'Active' },
  { id: 'RX-3288', date: '2026-11-06', doctor: D, patient: 'Riya Patel', patientId: 'P-1001', medicines: [{ remedy: 'Calcarea Carbonica', potency: '30C', dosage: '4 pills, twice daily', duration: '3 weeks' }], notes: 'Repeat thyroid profile before next visit.', status: 'Completed' },
  { id: 'RX-3251', date: '2026-10-09', doctor: D, patient: 'Riya Patel', patientId: 'P-1001', medicines: [{ remedy: 'Sepia', potency: '30C', dosage: '4 pills, once daily', duration: '2 weeks' }], notes: 'Report any changes on WhatsApp.', status: 'Completed' },
  { id: 'RX-3204', date: '2026-09-11', doctor: D, patient: 'Riya Patel', patientId: 'P-1001', medicines: [{ remedy: 'Natrum Muriaticum', potency: '200C', dosage: 'Single dose', duration: '1 day' }], notes: 'Constitutional intake dose.', status: 'Completed' },
  { id: 'RX-3312', date: '2026-12-04', doctor: D, patient: 'Harsh Mehta', patientId: 'P-1002', medicines: [{ remedy: 'Belladonna', potency: '30C', dosage: '4 pills, thrice daily', duration: '7 days' }], notes: 'Maintain a headache diary.', status: 'Active' },
  { id: 'RX-3305', date: '2026-11-21', doctor: D, patient: 'Krupa Shah', patientId: 'P-1003', medicines: [{ remedy: 'Pulsatilla', potency: '200C', dosage: '4 pills, weekly', duration: '6 weeks' }], notes: 'Track cycle dates.', status: 'Active' },
  { id: 'RX-3299', date: '2026-11-18', doctor: D, patient: 'Nirav Joshi', patientId: 'P-1004', medicines: [{ remedy: 'Coffea Cruda', potency: '30C', dosage: '4 pills at bedtime', duration: '3 weeks' }], notes: 'No screens after 10 PM.', status: 'Active' },
]

export const timeline = [
  { date: 'Sep 11, 2026', title: 'First consultation', text: 'Detailed case-taking at Rajnagar Chowk OPD. Constitutional remedy prescribed.', tag: 'Intake', done: true },
  { date: 'Oct 09, 2026', title: 'First follow-up', text: 'Energy and sleep improving. Remedy continued.', tag: 'Progress', done: true },
  { date: 'Nov 06, 2026', title: 'Second follow-up', text: 'Thyroid profile reviewed. Potency adjusted.', tag: 'Progress', done: true },
  { date: 'Dec 04, 2026', title: 'Third follow-up', text: 'Steady progress reported. Weekly dosing started.', tag: 'Milestone', done: true },
  { date: 'Dec 09, 2026', title: 'Review consultation', text: 'Scheduled with Dr. Jay Sarvaiya, 11:00 AM.', tag: 'Upcoming', done: false },
  { date: 'Jan 2027', title: 'Maintenance phase', text: 'Monthly check-ins.', tag: 'Planned', done: false },
]

export const notifications = [
  { id: 1, type: 'reminder', title: 'Appointment reminder', text: 'Review with Dr. Jay Sarvaiya on Dec 09 at 11:00 AM, Rajnagar Chowk OPD.', time: '2h ago', read: false },
  { id: 2, type: 'prescription', title: 'New prescription added', text: 'Calcarea Carbonica 200C — 4 pills, once weekly for 4 weeks.', time: '6h ago', read: false },
  { id: 3, type: 'whatsapp', title: 'WhatsApp reminder delivered', text: 'Your follow-up reminder was delivered to +91 98250 •••23.', time: 'Yesterday', read: true },
  { id: 4, type: 'article', title: 'New article', text: 'Preparing for Your First Consultation.', time: '2 days ago', read: true },
  { id: 5, type: 'reminder', title: 'Follow-up completed', text: 'Thank you for visiting. Your records have been updated.', time: 'Dec 04', read: true },
]

export const activities = [
  { who: D, what: 'completed consultation with Riya Patel', time: '10 min ago', kind: 'done' },
  { who: 'Reception', what: 'booked a Sunday appointment for Aarav Vaghela (Paddhari)', time: '32 min ago', kind: 'book' },
  { who: 'System', what: 'sent 24 WhatsApp appointment reminders', time: '1h ago', kind: 'wa' },
  { who: D, what: 'issued prescription RX-3312 for Harsh Mehta', time: '2h ago', kind: 'rx' },
  { who: 'Pooja Rathod', what: 'registered through the patient portal', time: '3h ago', kind: 'user' },
  { who: 'Jignesh Solanki', what: 'cancelled appointment APT-2050', time: '5h ago', kind: 'cancel' },
]

export const revenueByMonth = [
  { m: 'Jan', v: 1.2 }, { m: 'Feb', v: 1.3 }, { m: 'Mar', v: 1.25 }, { m: 'Apr', v: 1.45 }, { m: 'May', v: 1.5 }, { m: 'Jun', v: 1.48 },
  { m: 'Jul', v: 1.62 }, { m: 'Aug', v: 1.7 }, { m: 'Sep', v: 1.66 }, { m: 'Oct', v: 1.84 }, { m: 'Nov', v: 1.92 }, { m: 'Dec', v: 2.05 },
]

export const patientGrowth = [
  { m: 'Jan', v: 610 }, { m: 'Feb', v: 648 }, { m: 'Mar', v: 690 }, { m: 'Apr', v: 735 }, { m: 'May', v: 779 }, { m: 'Jun', v: 820 },
  { m: 'Jul', v: 866 }, { m: 'Aug', v: 914 }, { m: 'Sep', v: 958 }, { m: 'Oct', v: 1006 }, { m: 'Nov', v: 1052 }, { m: 'Dec', v: 1098 },
]

export const waTemplates = [
  { id: 'confirm', name: 'Appointment Confirmation', trigger: 'Immediately after booking', enabled: true, sent: 412,
    body: 'Hello {{patient_name}}!\n\nYour appointment at VitalCare Homeopathy Clinic is confirmed.\n\nDate: {{appointment_date}}\nTime: {{appointment_time}}\nLocation: {{location}}\n\nThank you!' },
  { id: 'reminder', name: 'Appointment Reminder', trigger: 'Before appointment', enabled: true, sent: 1284,
    body: 'Hello {{patient_name}}!\n\nThis is a friendly reminder from VitalCare Homeopathy Clinic.\n\nYour appointment is scheduled for:\n\nDate: {{appointment_date}}\nTime: {{appointment_time}}\n\nWe look forward to seeing you.\n\nThank you!' },
  { id: 'followup', name: 'Follow-up Reminder', trigger: '3 days before follow-up is due', enabled: true, sent: 836,
    body: 'Hello {{patient_name}}!\n\nYour follow-up with Dr. Jay Sarvaiya is due on {{appointment_date}}.\n\nReply to this message or call +91 92653 98097 to book.\n\nThank you!' },
  { id: 'reschedule', name: 'Appointment Rescheduled', trigger: 'When an appointment is moved', enabled: true, sent: 96,
    body: 'Hello {{patient_name}}!\n\nYour appointment has been rescheduled to:\n\nDate: {{appointment_date}}\nTime: {{appointment_time}}\n\nThank you!' },
  { id: 'cancel', name: 'Appointment Cancellation', trigger: 'When an appointment is cancelled', enabled: true, sent: 41,
    body: 'Hello {{patient_name}},\n\nYour appointment on {{appointment_date}} at {{appointment_time}} has been cancelled.\n\nTo book again, call +91 92653 98097.' },
  { id: 'prescription', name: 'Prescription Notification', trigger: 'When a prescription is issued', enabled: false, sent: 228,
    body: 'Hello {{patient_name}}!\n\nYour new prescription from Dr. Jay Sarvaiya is ready in your VitalCare patient portal.\n\nThank you!' },
]

export const waLogs = [
  { to: 'Riya Patel', phone: '+91 98250 •••23', type: 'Appointment Reminder', date: '04 Dec 2026, 09:00', status: 'Delivered' },
  { to: 'Nirav Joshi', phone: '+91 98240 •••81', type: 'Appointment Reminder', date: '04 Dec 2026, 09:00', status: 'Delivered' },
  { to: 'Krupa Shah', phone: '+91 99090 •••62', type: 'Follow-up Reminder', date: '04 Dec 2026, 08:30', status: 'Delivered' },
  { to: 'Pooja Rathod', phone: '+91 94260 •••13', type: 'Appointment Confirmation', date: '04 Dec 2026, 08:12', status: 'Pending' },
  { to: 'Jignesh Solanki', phone: '+91 97250 •••14', type: 'Appointment Cancellation', date: '03 Dec 2026, 18:10', status: 'Failed' },
  { to: 'Aarav Vaghela', phone: '+91 98790 •••09', type: 'Appointment Confirmation', date: '03 Dec 2026, 17:45', status: 'Delivered' },
  { to: 'Harsh Mehta', phone: '+91 98790 •••41', type: 'Prescription Notification', date: '03 Dec 2026, 13:20', status: 'Pending' },
  { to: 'Hetal Parmar', phone: '+91 94270 •••72', type: 'Appointment Rescheduled', date: '02 Dec 2026, 11:05', status: 'Delivered' },
]

export const currentPatient = patients[0]

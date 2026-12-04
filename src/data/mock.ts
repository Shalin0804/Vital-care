export const img = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

export const IMAGES = {
  hero: img('1506126613408-eca07ce68773', 2000),
  herbs: img('1471193945509-9ad0617afabf'),
  bottles: img('1471864190281-a93a3070b6de'),
  spa: img('1600334089648-b0d9d3028eb2'),
  clinic: img('1631217868264-e5b90bb7e133'),
  consult: img('1576091160550-2173dba999ef'),
  yoga: img('1544367567-0f2fcb009e0b'),
  botanical: img('1512290923902-8a9f81dc236c'),
  leaves: img('1501004318641-b39e6451bec6'),
  plants: img('1416879595882-3373a0480b5b'),
  flowers: img('1515377905703-c4788e51af15'),
  food: img('1490645935967-10de6ba17061'),
  calm: img('1545205597-3d9d02c29597'),
}

export type Doctor = {
  slug: string; name: string; title: string; specialty: string; experience: number
  photo: string; bio: string; education: string[]; languages: string[]; rating: number
  patients: number; days: string[]; focus: string[]
}

export const doctors: Doctor[] = [
  {
    slug: 'ananya-mehra', name: 'Dr. Ananya Mehra', title: 'Founder & Chief Homeopath',
    specialty: 'Chronic & Constitutional Care', experience: 22, photo: img('1594824476967-48c8b964273f', 900),
    bio: 'Dr. Mehra founded Vital Care with a single conviction: that every symptom tells a story. Trained in classical Hahnemannian homeopathy in Kolkata and London, she has guided over twelve thousand patients toward lasting balance.',
    education: ['BHMS — Calcutta Homoeopathic Medical College', 'MD (Hom.) — National Institute of Homoeopathy', 'Fellowship — Faculty of Homeopathy, London'],
    languages: ['English', 'Hindi', 'Bengali'], rating: 4.9, patients: 12400, days: ['Mon', 'Tue', 'Thu', 'Sat'],
    focus: ['Autoimmune conditions', 'Hormonal balance', 'Chronic fatigue'],
  },
  {
    slug: 'rohan-kapoor', name: 'Dr. Rohan Kapoor', title: 'Senior Consultant',
    specialty: 'Dermatology & Allergies', experience: 15, photo: img('1622253692010-333f2da6031d', 900),
    bio: 'Dr. Kapoor specialises in skin and allergic conditions, pairing classical remedies with modern diagnostic insight. His patients know him for patient listening and meticulous follow-up.',
    education: ['BHMS — Nehru Homoeopathic Medical College', 'MD (Hom.) Dermatology — Mumbai'],
    languages: ['English', 'Hindi', 'Punjabi'], rating: 4.8, patients: 7800, days: ['Mon', 'Wed', 'Fri'],
    focus: ['Eczema & psoriasis', 'Acne', 'Seasonal allergies'],
  },
  {
    slug: 'meera-iyer', name: 'Dr. Meera Iyer', title: 'Consultant',
    specialty: "Women's Health & Fertility", experience: 12, photo: img('1612349317150-e413f6a5b16d', 900),
    bio: "Dr. Iyer brings a deeply compassionate approach to women's health — from adolescent cycles to menopause — supporting each phase of life with individualised remedies.",
    education: ['BHMS — Government Homoeopathic Medical College, Bengaluru', 'PG Diploma — Gynaecology & Obstetrics'],
    languages: ['English', 'Tamil', 'Hindi'], rating: 4.9, patients: 5200, days: ['Tue', 'Thu', 'Sat'],
    focus: ['PCOS & PCOD', 'Fertility support', 'Menopause'],
  },
  {
    slug: 'arjun-sethi', name: 'Dr. Arjun Sethi', title: 'Consultant',
    specialty: 'Paediatrics & Respiratory', experience: 10, photo: img('1537368910025-700350fe46c7', 900),
    bio: 'Gentle with children and thorough with parents, Dr. Sethi treats recurring colds, asthma and childhood behavioural concerns with safe, sweet-tasting remedies.',
    education: ['BHMS — Dr. D.Y. Patil Homoeopathic College', 'MD (Hom.) Paediatrics'],
    languages: ['English', 'Hindi', 'Marathi'], rating: 4.7, patients: 4300, days: ['Mon', 'Wed', 'Fri', 'Sat'],
    focus: ['Childhood asthma', 'Recurrent infections', 'ADHD support'],
  },
]

export type Treatment = {
  slug: string; name: string; tagline: string; category: string; image: string
  duration: string; sessions: string; description: string; conditions: string[]; approach: string[]
}

export const treatments: Treatment[] = [
  { slug: 'skin-care', name: 'Skin & Hair Renewal', tagline: 'Clear, calm skin — from within.', category: 'Dermatology', image: IMAGES.spa, duration: '3–6 months', sessions: 'Monthly', description: 'Skin is the mirror of internal balance. We address eczema, psoriasis, acne and hair fall by treating the constitutional root rather than suppressing the surface.', conditions: ['Eczema', 'Psoriasis', 'Acne', 'Hair fall', 'Vitiligo'], approach: ['Detailed case-taking', 'Constitutional remedy', 'Diet & lifestyle guidance', 'Monthly progress photography'] },
  { slug: 'womens-health', name: "Women's Wellness", tagline: 'Every phase, gently supported.', category: "Women's Health", image: IMAGES.flowers, duration: '4–9 months', sessions: 'Every 4–6 weeks', description: 'From irregular cycles and PCOS to fertility and menopause, our protocols restore hormonal rhythm without side effects.', conditions: ['PCOS / PCOD', 'Thyroid', 'Fertility', 'Menopause', 'Endometriosis'], approach: ['Cycle mapping', 'Individualised remedy', 'Nutrition plan', 'Emotional wellbeing check-ins'] },
  { slug: 'allergy-respiratory', name: 'Allergy & Respiratory', tagline: 'Breathe freely, season after season.', category: 'Respiratory', image: IMAGES.leaves, duration: '3–6 months', sessions: 'Monthly', description: 'Reduce dependence on inhalers and antihistamines by strengthening immune response to seasonal and chronic triggers.', conditions: ['Asthma', 'Sinusitis', 'Allergic rhinitis', 'Bronchitis'], approach: ['Trigger mapping', 'Acute & constitutional remedies', 'Breathing practice', 'Seasonal prevention'] },
  { slug: 'stress-sleep', name: 'Stress, Anxiety & Sleep', tagline: 'Restore a quieter mind.', category: 'Mind & Emotions', image: IMAGES.calm, duration: '2–6 months', sessions: 'Every 3–4 weeks', description: 'Homeopathy addresses the emotional layer of illness. We support anxiety, insomnia and burnout with remedies matched to your temperament.', conditions: ['Anxiety', 'Insomnia', 'Burnout', 'Low mood', 'Panic'], approach: ['Mind-body case analysis', 'Constitutional remedy', 'Sleep hygiene plan', 'Guided relaxation'] },
  { slug: 'digestive', name: 'Digestive Harmony', tagline: 'Balance begins in the gut.', category: 'Gastro', image: IMAGES.food, duration: '3–5 months', sessions: 'Monthly', description: 'IBS, acidity, bloating and chronic constipation respond beautifully to individualised remedies paired with mindful nutrition.', conditions: ['IBS', 'Acidity / GERD', 'Bloating', 'Constipation'], approach: ['Food & symptom diary', 'Remedy selection', 'Personalised diet', 'Gut-brain support'] },
  { slug: 'joint-pain', name: 'Joint & Musculoskeletal', tagline: 'Move with ease again.', category: 'Orthopaedic', image: IMAGES.yoga, duration: '4–8 months', sessions: 'Monthly', description: 'Arthritis, back pain and frozen shoulder are approached holistically, easing inflammation and improving mobility over time.', conditions: ['Arthritis', 'Back pain', 'Frozen shoulder', 'Gout', 'Sciatica'], approach: ['Pain & mobility assessment', 'Remedy protocol', 'Gentle movement plan', 'Anti-inflammatory nutrition'] },
]

export type Article = { slug: string; title: string; excerpt: string; category: string; image: string; author: string; date: string; read: number }

export const articles: Article[] = [
  { slug: 'understanding-constitutional-remedies', title: 'Understanding Constitutional Remedies', excerpt: 'Why two people with the same diagnosis may receive entirely different remedies — and why that matters.', category: 'Philosophy', image: IMAGES.bottles, author: 'Dr. Ananya Mehra', date: 'Nov 28, 2026', read: 7 },
  { slug: 'winter-immunity-guide', title: 'A Gentle Guide to Winter Immunity', excerpt: 'Simple daily rituals and remedies to keep your family resilient through the colder months.', category: 'Seasonal', image: IMAGES.herbs, author: 'Dr. Arjun Sethi', date: 'Nov 19, 2026', read: 5 },
  { slug: 'pcos-holistic-approach', title: 'PCOS: A Holistic Path to Balance', excerpt: 'How homeopathy, nutrition and stress care work together to restore hormonal rhythm.', category: "Women's Health", image: IMAGES.flowers, author: 'Dr. Meera Iyer', date: 'Nov 08, 2026', read: 9 },
  { slug: 'skin-mirror-of-health', title: 'Your Skin Is a Mirror of Inner Health', excerpt: 'Eczema and acne rarely begin on the surface. Here is what your skin may be telling you.', category: 'Dermatology', image: IMAGES.spa, author: 'Dr. Rohan Kapoor', date: 'Oct 30, 2026', read: 6 },
  { slug: 'sleep-and-the-nervous-system', title: 'Sleep, Stress and the Nervous System', excerpt: 'Restoring deep rest without dependency — a classical perspective on insomnia.', category: 'Mind & Emotions', image: IMAGES.calm, author: 'Dr. Ananya Mehra', date: 'Oct 21, 2026', read: 8 },
  { slug: 'gut-brain-connection', title: 'The Gut–Brain Connection, Explained', excerpt: 'Why digestive complaints and anxiety so often travel together.', category: 'Gastro', image: IMAGES.food, author: 'Dr. Meera Iyer', date: 'Oct 12, 2026', read: 6 },
]

export type Testimonial = { name: string; role: string; quote: string; photo: string; rating: number; condition: string }

export const testimonials: Testimonial[] = [
  { name: 'Priya Sharma', role: 'Architect, Mumbai', quote: 'After eight years of steroid creams, my eczema has finally settled. Dr. Kapoor listened to things no doctor had ever asked me about.', photo: img('1494790108377-be9c29b29330', 300), rating: 5, condition: 'Eczema' },
  { name: 'Vikram Desai', role: 'Entrepreneur, Pune', quote: 'My son’s asthma attacks went from monthly to almost none in a year. The care and follow-up here is extraordinary.', photo: img('1507003211169-0a1dd7228f2d', 300), rating: 5, condition: 'Childhood asthma' },
  { name: 'Aisha Khan', role: 'Designer, Bengaluru', quote: 'I came in for PCOS and left with a completely different relationship with my body. Calm, thoughtful, genuinely premium care.', photo: img('1438761681033-6461ffad8d80', 300), rating: 5, condition: 'PCOS' },
  { name: 'Rahul Menon', role: 'Banker, Delhi', quote: 'Sleep came back gently, without tablets. The WhatsApp reminders kept me consistent with every follow-up.', photo: img('1500648767791-00dcc994a43e', 300), rating: 5, condition: 'Insomnia' },
  { name: 'Neha Gupta', role: 'Teacher, Jaipur', quote: 'The clinic feels like a sanctuary. My migraines reduced within three months and I finally feel like myself.', photo: img('1534528741775-53994a69daeb', 300), rating: 5, condition: 'Migraine' },
  { name: 'Sara Thomas', role: 'Yoga instructor, Kochi', quote: 'An honest, unhurried approach to healing. I recommend Vital Care to every student who asks.', photo: img('1517841905240-472988babdf9', 300), rating: 5, condition: 'Digestive health' },
]

export const timeSlots = ['09:30', '10:15', '11:00', '11:45', '12:30', '15:00', '15:45', '16:30', '17:15', '18:00']

// ---------- Portal / Admin mock ----------

export type Status = 'Confirmed' | 'Pending' | 'Completed' | 'Cancelled' | 'In Progress'

export type Appointment = { id: string; patient: string; patientId: string; doctor: string; date: string; time: string; type: string; status: Status; mode: 'In-clinic' | 'Video' }

export const appointments: Appointment[] = [
  { id: 'APT-2041', patient: 'Priya Sharma', patientId: 'P-1001', doctor: 'Dr. Ananya Mehra', date: '2026-12-04', time: '09:30', type: 'Follow-up', status: 'Completed', mode: 'In-clinic' },
  { id: 'APT-2042', patient: 'Vikram Desai', patientId: 'P-1002', doctor: 'Dr. Arjun Sethi', date: '2026-12-04', time: '10:15', type: 'New consultation', status: 'In Progress', mode: 'In-clinic' },
  { id: 'APT-2043', patient: 'Aisha Khan', patientId: 'P-1003', doctor: 'Dr. Meera Iyer', date: '2026-12-04', time: '11:00', type: 'Follow-up', status: 'Confirmed', mode: 'Video' },
  { id: 'APT-2044', patient: 'Rahul Menon', patientId: 'P-1004', doctor: 'Dr. Ananya Mehra', date: '2026-12-04', time: '12:30', type: 'Follow-up', status: 'Confirmed', mode: 'In-clinic' },
  { id: 'APT-2045', patient: 'Neha Gupta', patientId: 'P-1005', doctor: 'Dr. Rohan Kapoor', date: '2026-12-04', time: '15:00', type: 'New consultation', status: 'Pending', mode: 'In-clinic' },
  { id: 'APT-2046', patient: 'Kabir Malhotra', patientId: 'P-1006', doctor: 'Dr. Rohan Kapoor', date: '2026-12-04', time: '16:30', type: 'Follow-up', status: 'Confirmed', mode: 'Video' },
  { id: 'APT-2047', patient: 'Sara Thomas', patientId: 'P-1007', doctor: 'Dr. Meera Iyer', date: '2026-12-05', time: '10:15', type: 'Follow-up', status: 'Confirmed', mode: 'In-clinic' },
  { id: 'APT-2048', patient: 'Ishaan Verma', patientId: 'P-1008', doctor: 'Dr. Arjun Sethi', date: '2026-12-05', time: '11:45', type: 'New consultation', status: 'Pending', mode: 'In-clinic' },
  { id: 'APT-2049', patient: 'Tara Nair', patientId: 'P-1009', doctor: 'Dr. Ananya Mehra', date: '2026-12-06', time: '15:45', type: 'Follow-up', status: 'Confirmed', mode: 'Video' },
  { id: 'APT-2050', patient: 'Dev Patel', patientId: 'P-1010', doctor: 'Dr. Rohan Kapoor', date: '2026-12-07', time: '17:15', type: 'Follow-up', status: 'Cancelled', mode: 'In-clinic' },
  { id: 'APT-2051', patient: 'Priya Sharma', patientId: 'P-1001', doctor: 'Dr. Ananya Mehra', date: '2026-12-09', time: '11:00', type: 'Follow-up', status: 'Confirmed', mode: 'In-clinic' },
  { id: 'APT-2052', patient: 'Aisha Khan', patientId: 'P-1003', doctor: 'Dr. Meera Iyer', date: '2026-12-11', time: '16:30', type: 'Follow-up', status: 'Pending', mode: 'In-clinic' },
]

export type Patient = { id: string; name: string; age: number; gender: 'F' | 'M'; phone: string; email: string; condition: string; doctor: string; lastVisit: string; status: 'Active' | 'Follow-up due' | 'Completed'; photo?: string; visits: number }

export const patients: Patient[] = [
  { id: 'P-1001', name: 'Priya Sharma', age: 34, gender: 'F', phone: '+91 98200 11223', email: 'priya.s@mail.com', condition: 'Eczema', doctor: 'Dr. Ananya Mehra', lastVisit: '2026-12-04', status: 'Active', photo: testimonials[0].photo, visits: 9 },
  { id: 'P-1002', name: 'Vikram Desai', age: 41, gender: 'M', phone: '+91 98220 33441', email: 'vikram.d@mail.com', condition: 'Childhood asthma (son)', doctor: 'Dr. Arjun Sethi', lastVisit: '2026-12-04', status: 'Active', photo: testimonials[1].photo, visits: 12 },
  { id: 'P-1003', name: 'Aisha Khan', age: 29, gender: 'F', phone: '+91 99000 55662', email: 'aisha.k@mail.com', condition: 'PCOS', doctor: 'Dr. Meera Iyer', lastVisit: '2026-11-21', status: 'Follow-up due', photo: testimonials[2].photo, visits: 6 },
  { id: 'P-1004', name: 'Rahul Menon', age: 38, gender: 'M', phone: '+91 98110 77881', email: 'rahul.m@mail.com', condition: 'Insomnia', doctor: 'Dr. Ananya Mehra', lastVisit: '2026-11-18', status: 'Active', photo: testimonials[3].photo, visits: 5 },
  { id: 'P-1005', name: 'Neha Gupta', age: 45, gender: 'F', phone: '+91 94140 22113', email: 'neha.g@mail.com', condition: 'Migraine', doctor: 'Dr. Rohan Kapoor', lastVisit: '2026-11-02', status: 'Follow-up due', photo: testimonials[4].photo, visits: 4 },
  { id: 'P-1006', name: 'Kabir Malhotra', age: 52, gender: 'M', phone: '+91 98730 44551', email: 'kabir.m@mail.com', condition: 'Psoriasis', doctor: 'Dr. Rohan Kapoor', lastVisit: '2026-10-28', status: 'Active', visits: 7 },
  { id: 'P-1007', name: 'Sara Thomas', age: 31, gender: 'F', phone: '+91 94470 66772', email: 'sara.t@mail.com', condition: 'IBS', doctor: 'Dr. Meera Iyer', lastVisit: '2026-10-15', status: 'Completed', photo: testimonials[5].photo, visits: 8 },
  { id: 'P-1008', name: 'Ishaan Verma', age: 8, gender: 'M', phone: '+91 98990 11009', email: 'verma.family@mail.com', condition: 'Recurrent tonsillitis', doctor: 'Dr. Arjun Sethi', lastVisit: '2026-10-09', status: 'Active', visits: 3 },
  { id: 'P-1009', name: 'Tara Nair', age: 56, gender: 'F', phone: '+91 98450 88220', email: 'tara.n@mail.com', condition: 'Menopause', doctor: 'Dr. Ananya Mehra', lastVisit: '2026-09-30', status: 'Completed', visits: 10 },
  { id: 'P-1010', name: 'Dev Patel', age: 27, gender: 'M', phone: '+91 97250 33114', email: 'dev.p@mail.com', condition: 'Acne', doctor: 'Dr. Rohan Kapoor', lastVisit: '2026-09-22', status: 'Follow-up due', visits: 2 },
]

export type Prescription = { id: string; date: string; doctor: string; patient: string; remedy: string; potency: string; dosage: string; duration: string; notes: string; status: 'Active' | 'Completed' }

export const prescriptions: Prescription[] = [
  { id: 'RX-3310', date: '2026-12-04', doctor: 'Dr. Ananya Mehra', patient: 'Priya Sharma', remedy: 'Sulphur', potency: '200C', dosage: '4 pills, once weekly', duration: '4 weeks', notes: 'Avoid strong coffee and mint 30 minutes around dose.', status: 'Active' },
  { id: 'RX-3288', date: '2026-11-06', doctor: 'Dr. Ananya Mehra', patient: 'Priya Sharma', remedy: 'Graphites', potency: '30C', dosage: '4 pills, twice daily', duration: '3 weeks', notes: 'Apply calendula cream on dry patches at night.', status: 'Completed' },
  { id: 'RX-3251', date: '2026-10-09', doctor: 'Dr. Rohan Kapoor', patient: 'Priya Sharma', remedy: 'Arsenicum Album', potency: '30C', dosage: '4 pills, once daily', duration: '2 weeks', notes: 'Report any flare-up via WhatsApp.', status: 'Completed' },
  { id: 'RX-3204', date: '2026-09-11', doctor: 'Dr. Ananya Mehra', patient: 'Priya Sharma', remedy: 'Natrum Muriaticum', potency: '200C', dosage: 'Single dose', duration: '1 day', notes: 'Constitutional intake dose.', status: 'Completed' },
  { id: 'RX-3312', date: '2026-12-04', doctor: 'Dr. Arjun Sethi', patient: 'Vikram Desai', remedy: 'Antimonium Tart', potency: '30C', dosage: '3 pills, thrice daily', duration: '10 days', notes: 'Steam inhalation at bedtime.', status: 'Active' },
  { id: 'RX-3305', date: '2026-11-21', doctor: 'Dr. Meera Iyer', patient: 'Aisha Khan', remedy: 'Pulsatilla', potency: '200C', dosage: '4 pills, weekly', duration: '6 weeks', notes: 'Track cycle in app diary.', status: 'Active' },
  { id: 'RX-3299', date: '2026-11-18', doctor: 'Dr. Ananya Mehra', patient: 'Rahul Menon', remedy: 'Coffea Cruda', potency: '30C', dosage: '4 pills at bedtime', duration: '3 weeks', notes: 'No screens after 10pm.', status: 'Active' },
]

export const timeline = [
  { date: 'Sep 11, 2026', title: 'Initial consultation', text: 'Detailed 90-minute case-taking. Constitutional remedy prescribed.', tag: 'Intake', done: true },
  { date: 'Oct 09, 2026', title: 'First follow-up', text: 'Itching reduced ~30%. Sleep improved. Acute support added.', tag: 'Progress', done: true },
  { date: 'Nov 06, 2026', title: 'Second follow-up', text: 'Patches fading on forearms. Potency adjusted.', tag: 'Progress', done: true },
  { date: 'Dec 04, 2026', title: 'Third follow-up', text: '70% improvement reported. Moving to weekly dosing.', tag: 'Milestone', done: true },
  { date: 'Dec 09, 2026', title: 'Review consultation', text: 'Scheduled with Dr. Ananya Mehra, 11:00 AM.', tag: 'Upcoming', done: false },
  { date: 'Jan 2027', title: 'Maintenance phase', text: 'Monthly check-ins, tapering remedy frequency.', tag: 'Planned', done: false },
]

export const notifications = [
  { id: 1, type: 'reminder', title: 'Appointment tomorrow', text: 'Review with Dr. Ananya Mehra on Dec 09 at 11:00 AM.', time: '2h ago', read: false },
  { id: 2, type: 'prescription', title: 'New prescription added', text: 'Sulphur 200C — 4 pills, once weekly for 4 weeks.', time: '6h ago', read: false },
  { id: 3, type: 'whatsapp', title: 'WhatsApp reminder sent', text: 'Your dose reminder was delivered to +91 98200 •••23.', time: 'Yesterday', read: true },
  { id: 4, type: 'article', title: 'New article for you', text: 'A Gentle Guide to Winter Immunity by Dr. Arjun Sethi.', time: '2 days ago', read: true },
  { id: 5, type: 'reminder', title: 'Follow-up completed', text: 'Thank you for visiting. Your notes have been updated.', time: 'Dec 04', read: true },
]

export const activities = [
  { who: 'Dr. Ananya Mehra', what: 'completed consultation with Priya Sharma', time: '10 min ago', kind: 'done' },
  { who: 'Reception', what: 'booked a new appointment for Ishaan Verma', time: '32 min ago', kind: 'book' },
  { who: 'System', what: 'sent 48 WhatsApp follow-up reminders', time: '1h ago', kind: 'wa' },
  { who: 'Dr. Meera Iyer', what: 'added prescription RX-3305 for Aisha Khan', time: '2h ago', kind: 'rx' },
  { who: 'Neha Gupta', what: 'registered through the patient portal', time: '3h ago', kind: 'user' },
  { who: 'Dev Patel', what: 'cancelled appointment APT-2050', time: '5h ago', kind: 'cancel' },
]

export const revenueByMonth = [
  { m: 'Jan', v: 3.2 }, { m: 'Feb', v: 3.6 }, { m: 'Mar', v: 3.4 }, { m: 'Apr', v: 4.1 }, { m: 'May', v: 4.4 }, { m: 'Jun', v: 4.2 },
  { m: 'Jul', v: 4.9 }, { m: 'Aug', v: 5.3 }, { m: 'Sep', v: 5.1 }, { m: 'Oct', v: 5.8 }, { m: 'Nov', v: 6.2 }, { m: 'Dec', v: 6.7 },
]

export const patientGrowth = [
  { m: 'Jan', v: 1820 }, { m: 'Feb', v: 1904 }, { m: 'Mar', v: 1988 }, { m: 'Apr', v: 2090 }, { m: 'May', v: 2210 }, { m: 'Jun', v: 2296 },
  { m: 'Jul', v: 2410 }, { m: 'Aug', v: 2552 }, { m: 'Sep', v: 2648 }, { m: 'Oct', v: 2790 }, { m: 'Nov', v: 2935 }, { m: 'Dec', v: 3084 },
]

export const waTemplates = [
  { id: 'appt_reminder', name: 'Appointment Reminder', trigger: '24h before appointment', enabled: true, sent: 1284, body: 'Hello {{name}} 🌿\nThis is a gentle reminder of your appointment with {{doctor}} tomorrow at {{time}}.\n\nReply 1 to confirm or 2 to reschedule.\n— Vital Care Homeopathy' },
  { id: 'followup', name: 'Follow-up Reminder', trigger: '3 days before follow-up due', enabled: true, sent: 836, body: 'Hi {{name}}, it has been 4 weeks since your last visit. Your follow-up with {{doctor}} is due on {{date}}.\n\nBook in one tap: vitalcare.in/book' },
  { id: 'dose', name: 'Medicine Dose Reminder', trigger: 'Per prescription schedule', enabled: false, sent: 2410, body: 'Hi {{name}}, time for your remedy: {{remedy}} {{potency}}.\nPlease avoid strong flavours 30 minutes before and after.' },
  { id: 'feedback', name: 'Post-visit Feedback', trigger: '2h after consultation', enabled: true, sent: 512, body: 'Thank you for visiting Vital Care today, {{name}}. How was your experience? Rate us 1–5 🌱' },
]

export const waLogs = [
  { to: 'Priya Sharma', phone: '+91 98200 •••23', template: 'Appointment Reminder', time: 'Today, 09:00', status: 'Read' },
  { to: 'Rahul Menon', phone: '+91 98110 •••81', template: 'Appointment Reminder', time: 'Today, 09:00', status: 'Delivered' },
  { to: 'Aisha Khan', phone: '+91 99000 •••62', template: 'Follow-up Reminder', time: 'Today, 08:30', status: 'Read' },
  { to: 'Neha Gupta', phone: '+91 94140 •••13', template: 'Follow-up Reminder', time: 'Today, 08:30', status: 'Failed' },
  { to: 'Kabir Malhotra', phone: '+91 98730 •••51', template: 'Post-visit Feedback', time: 'Yesterday, 18:10', status: 'Delivered' },
  { to: 'Dev Patel', phone: '+91 97250 •••14', template: 'Follow-up Reminder', time: 'Yesterday, 08:30', status: 'Read' },
]

export const currentPatient = patients[0]

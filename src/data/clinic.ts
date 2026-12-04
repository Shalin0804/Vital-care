/**
 * Verified clinic facts — sourced from the existing site
 * (vitalcarehomeopathy.my.canva.site). Do not add claims that are not there.
 */
export const clinic = {
  name: 'VitalCare Homeopathy Clinic',
  short: 'VitalCare',
  tagline: 'Rajkot’s Trusted Homeopathic Expert',
  headline: 'Experience gentle, natural & effective healing',
  mission: 'restore health naturally — gently, deeply, and effectively.',
  phone: '+91 92653 98097',
  phoneHref: 'tel:+919265398097',
  whatsapp: 'https://wa.me/message/JOYKOPLKM57QI1',
  email: 'vitalcarehc@gmail.com',
  instagram: 'https://www.instagram.com/vitalcare_homeopathy',
  facebook: 'https://www.facebook.com/profile.php?id=61561325427939',
  googleReviews: 'https://www.google.com/search?q=VitalCare+Homeopathy+Clinic+by+Dr.+Jay+Sarvaiya+Reviews',
  maps: 'https://g.co/kgs/mRuDyhz',
  bookingCalendar: 'https://calendar.app.google/v5msSVUDsch1n3Sc6',
  caseGallery: 'https://drive.google.com/file/d/18hamlcg6yXzULp1Rdw8SsmPFHnxENgQZ/view?usp=sharing',
  onlineConsultation: true,
  logo: '/clinic/logo.png',
  logoLight: '/clinic/logo-light.png',
}

export const doctor = {
  slug: 'dr-jay-sarvaiya',
  name: 'Dr. Jay Sarvaiya',
  fullName: 'Dr. Jay D. Sarvaiya',
  qualification: 'BHMS',
  role: 'Consulting Homeopath',
  photo: '/clinic/dr-jay-sarvaiya.jpg',
  bio: 'Dr. Jay Sarvaiya is a Consulting Homeopath with experience in treating chronic and lifestyle disorders through classical and personalized homeopathy. Known for his compassionate approach and sharp clinical insight, he blends traditional healing wisdom with modern patient care.',
  mission: 'At VitalCare Homeopathy Clinic, his mission is to restore health naturally — gently, deeply, and effectively.',
  focus: ['Chronic disorders', 'Lifestyle disorders', 'Classical homeopathy', 'Personalised remedies'],
}

export type Opd = { id: string; name: string; venue: string; address: string; days: string; hours: string[]; dayNums: number[]; mapQuery: string }

export const opds: Opd[] = [
  {
    id: 'rajkot', name: 'Rajnagar Chowk, Rajkot', venue: 'Krishna Complex-1, First Floor',
    address: 'Krishna Complex-1, First Floor, Rajnagar Chowk, Nana Mauva Road, Rajkot-360005',
    days: 'Monday – Saturday', hours: ['10:00 AM – 1:30 PM', '4:00 PM – 8:30 PM'], dayNums: [1, 2, 3, 4, 5, 6],
    mapQuery: 'Krishna Complex-1, Rajnagar Chowk, Nana Mauva Road, Rajkot 360005',
  },
  {
    id: 'paddhari', name: 'Paddhari', venue: 'Manavta Hospital, Mega Mall Complex',
    address: 'Manavta Hospital, Mega Mall Complex, Near Movaiya Circle, Paddhari-360110',
    days: 'Sunday', hours: ['10:00 AM – 1:30 PM', '4:00 PM – 8:30 PM'], dayNums: [0],
    mapQuery: 'Manavta Hospital, Mega Mall Complex, Movaiya Circle, Paddhari 360110',
  },
]

/** Rajkot uses the clinic's verified Google listing; other OPDs fall back to an address search. */
export const mapLink = (o: Opd) => o.id === 'rajkot' ? clinic.maps : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.mapQuery)}`

export const mapEmbed = (q: string) => `https://maps.google.com/maps?q=${encodeURIComponent(q)}&z=15&output=embed`

/** "Why choose" points exactly as the clinic states them. */
export const whyUs = [
  { t: 'Safe', d: 'Natural, side-effect-free treatments' },
  { t: 'Personalized', d: 'Remedies tailored to individual needs' },
  { t: 'Holistic', d: 'Treating mind, body, and emotions' },
  { t: 'Modern', d: 'Digital consultations and easy accessibility' },
  { t: 'Family-Friendly', d: 'Suitable for all ages, from infants to elderly' },
]

/** Success stories published by the clinic. Images only where the pairing is confirmed. */
export const successStories = [
  {
    title: 'Hypothyroidism', local: 'લીલો થાઈરોઈડ', days: 18,
    before: { img: '/clinic/case-thyroid-before.jpg', label: 'TSH 14.84 µIU/ml', date: 'Consultation · 10-02-2025' },
    after: { img: '/clinic/case-thyroid-after.jpg', label: 'TSH 0.1834 µIU/ml', date: 'Follow-up · 28-02-2025' },
  },
  { title: 'Corneal Dryness', before: { img: '/clinic/case-eye-before.jpg', label: 'Before' }, after: { img: '/clinic/case-eye-after.jpg', label: 'After' } },
  { title: 'Corns', local: 'કપાસી', before: { img: '/clinic/case-corn-before.jpg', label: 'Before' }, after: { img: '/clinic/case-corn-after.jpg', label: 'After' } },
]
/** Further cases listed on the clinic site; photos live in the clinic's case gallery. */
export const moreCases = ['Hyperpigmentation (ડાઘ)', 'Sebaceous Cyst', 'Acne (ખીલ)', 'Comedonal Acne']

/** Video testimonials published by the clinic (poster frames only). */
export const videoTestimonials = [
  { poster: '/clinic/video-1.jpg', title: 'Paediatric care — a parent’s story' },
  { poster: '/clinic/video-2.jpg', title: 'Allergic rhinitis since childhood' },
  { poster: '/clinic/video-3.jpg', title: 'Allergic rhinitis' },
  { poster: '/clinic/video-4.jpg', title: 'Patient report review' },
]

// Clinic identity. Branch addresses, phones and hours live in ./branches.js.
export const clinicInfo = {
  name: 'Bhardwaj Eye Care',
  shortName: 'Bhardwaj',
  tagline: 'Clear sight, cared for by people who know your name.',
  mission:
    'Eye exams, medical eye care and optical services led by an optometry doctor — at our Jaipur and Chomu branches.',
  region: 'Rajasthan, India',
  emergencyNumber: '112', // India's national emergency number
}

export const heroHighlights = [
  { value: '2 branches', label: 'Jaipur and Chomu, Rajasthan' },
  { value: 'All ages', label: 'Eye care for children and adults' },
  { value: 'Optometry', label: 'Led by an optometry doctor' },
]

export const journeySteps = [
  {
    key: 'check-in',
    label: 'Check-in',
    title: 'A calm welcome',
    iconKey: 'clipboard',
    minutes: '5 min',
    body: 'Arrive to a quiet waiting area. Forms are already done if you used the Patient Center, so you spend your time on your eyes — not paperwork.',
    points: ['Pre-filled intake from saved drafts', 'Your details confirmed before you sit down', 'Child-friendly corner'],
  },
  {
    key: 'diagnostics',
    label: 'Diagnostics',
    title: 'Precise pre-testing',
    iconKey: 'scan',
    minutes: '15 min',
    body: 'Our technicians capture retinal images, eye pressure and corneal maps with gentle, modern instruments — often without dilation.',
    points: ['Widefield retinal imaging', 'Auto-refraction and corneal topography', 'Results ready before the doctor walks in'],
  },
  {
    key: 'specialist-review',
    label: 'Specialist Review',
    title: 'Time with your doctor',
    iconKey: 'medical',
    minutes: '20–30 min',
    body: 'Your optometrist reviews every scan with you on screen, explains what it means, and agrees a plan you actually understand.',
    points: ['Images explained on screen', 'Medical and vision concerns in one visit', 'Referrals handled by us, not left to you'],
  },
  {
    key: 'custom-optics',
    label: 'Custom Optics',
    title: 'Optics made for you',
    iconKey: 'glasses',
    minutes: '20 min',
    body: 'Opticians translate the prescription into frames and lenses for how you really live — screens, driving, sport or reading in bed.',
    points: ['Digital measurements for lens fit', 'Contact lens trial pairs', 'Free adjustments, always'],
  },
]

export const featureHighlights = [
  { key: 'doctors', iconKey: 'doctor', title: 'Experienced Doctors', body: 'Care led by an optometry doctor who takes time to explain.' },
  { key: 'technology', iconKey: 'shield', title: 'Advanced Technology', body: 'Modern diagnostic equipment to assess your eye health.' },
  { key: 'appointments', iconKey: 'clock', title: 'Convenient Appointments', body: 'Two branches, in Jaipur and Chomu, to fit your schedule.' },
  { key: 'care', iconKey: 'heart', title: 'Patient Focused Care', body: 'Personalised care for you and your family.' },
]

// PLACEHOLDER — replace with the verified Google/clinic rating once available.
export const ratingAvatars = ['avatar-1', 'avatar-2', 'avatar-3']
export const ratingBadge = { stars: 5, label: 'Patient rating to be confirmed', isPlaceholder: true }

export const aboutContent = {
  eyebrow: 'About us',
  title: 'Trusted Eye Care in Your Community',
  body: 'At Bhardwaj Eye Care, our mission is to provide exceptional eye care in a warm, welcoming environment. We combine compassion with careful diagnostics to deliver the best outcomes for our patients — in Jaipur and in Chomu.',
  points: [
    'Comprehensive eye care for all ages',
    'Careful, accurate diagnosis',
    'Care led by an optometry doctor',
    'Friendly and professional team',
  ],
}

// Illustrative sample feedback — NOT real patient reviews. Replace before launch.
export const reviews = [
  { id: 'r1', avatarKey: 'avatar-1', rating: 5, quote: 'The team took the time to explain everything and made me feel so comfortable.', author: 'Sample patient', context: 'Jaipur branch' },
  { id: 'r2', avatarKey: 'avatar-2', rating: 5, quote: 'The most thorough eye exam I’ve ever had. The staff is friendly and the clinic is clean.', author: 'Sample patient', context: 'Chomu branch' },
  { id: 'r3', avatarKey: 'avatar-3', rating: 5, quote: 'My son used to dread appointments. He left asking when he could come back.', author: 'Sample parent', context: 'Pediatric exam' },
  { id: 'r4', avatarKey: 'avatar-4', rating: 5, quote: 'Finally someone explained why my eyes burn — and gave me a plan that worked.', author: 'Sample patient', context: 'Dry eye treatment' },
  { id: 'r5', avatarKey: 'avatar-5', rating: 5, quote: 'Clear advice about my glasses and no pressure to buy anything I didn’t need.', author: 'Sample patient', context: 'Glasses' },
  { id: 'r6', avatarKey: 'avatar-6', rating: 5, quote: 'Quick, kind and professional. I was seen promptly and my eye felt better the same day.', author: 'Sample patient', context: 'Eye irritation' },
]
export const reviewsAreSamples = true

// PLACEHOLDER — replace with the insurers / TPAs / schemes the clinic actually accepts.
export const insurancePlans = [
  { name: 'Insurance / TPA name (to be added)', status: 'verify', note: 'Accepted plans will be listed here once confirmed.' },
  { name: 'Corporate / employer cover (to be added)', status: 'verify', note: 'Please call your branch to check whether your cover applies.' },
]

export const insuranceStatusLabels = {
  accepted: { label: 'Accepted', tone: 'ok' },
  medical: { label: 'Medical only', tone: 'accent' },
  verify: { label: 'Call to verify', tone: 'clay' },
}

// PLACEHOLDER — confirm the payment methods each branch accepts.
export const paymentOptions = [
  'UPI and digital payments (to be confirmed)',
  'Debit and credit cards (to be confirmed)',
  'Cash',
]

// Sample text — have the clinic / a legal advisor replace this with the real policy.
export const privacyNotice = {
  title: 'Patient Privacy Notice',
  updated: 'Sample notice — to be replaced with the clinic’s own privacy policy.',
  sections: [
    {
      heading: 'How we use your information',
      body: 'We use your personal and health information to provide eye care, to keep your records, to arrange follow-ups and, where you ask us to, to share reports with your other doctors.',
    },
    {
      heading: 'Your choices',
      body: 'You may ask to see your records, correct mistakes, or ask us to limit how your information is shared. Speak to the clinic team at either branch.',
    },
    {
      heading: 'How we protect it',
      body: 'We share information only with people involved in your care or where the law requires it, and we keep records secure.',
    },
    {
      heading: 'On this website',
      body: 'Forms and drafts on this site are saved only in your own browser on this device. Nothing you enter here is transmitted or stored on a server. Call your branch to share information directly.',
    },
  ],
}

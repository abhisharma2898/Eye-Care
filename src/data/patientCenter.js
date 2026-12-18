// Tabs, form schemas and copy for the Patient Center. Add a tab or form by adding an object.

export const patientCenterTabs = [
  { key: 'forms', label: 'Patient Forms', iconKey: 'clipboard', blurb: 'Fill out forms ahead of your visit and track their status.' },
  { key: 'lens', label: 'Contact Lens Reorder', iconKey: 'lens', blurb: 'Draft a reorder from your last prescription.' },
  { key: 'insurance', label: 'Insurance & Payment', iconKey: 'card', blurb: 'Look up accepted plans and payment options.' },
  { key: 'requests', label: 'My Requests', iconKey: 'calendar', blurb: 'Appointment requests saved on this device.' },
  { key: 'privacy', label: 'Privacy Notice', iconKey: 'shield', blurb: 'How we protect and use your information.' },
  { key: 'reviews', label: 'Reviews', iconKey: 'star', blurb: 'What patients say about their visits.' },
]

export const DEFAULT_PATIENT_TAB = 'forms'

/**
 * Field types: text | tel | date | number | textarea | select
 * `half` places two fields side-by-side on wide screens.
 */
export const patientForms = [
  {
    key: 'intake',
    title: 'New Patient Intake',
    summary: 'Contact details, reason for visit and what brought you in.',
    estimate: '5 min',
    fields: [
      { name: 'fullName', label: 'Full name', type: 'text', required: true, half: true },
      { name: 'dob', label: 'Date of birth', type: 'date', required: true, half: true },
      { name: 'phone', label: 'Phone', type: 'tel', required: true, half: true },
      { name: 'email', label: 'Email', type: 'text', half: true },
      {
        name: 'reason', label: 'Reason for visit', type: 'select', required: true,
        options: ['Routine exam', 'Blurry or changing vision', 'Eye pain or redness', 'Contact lenses', 'Child’s first exam', 'Other'],
      },
      { name: 'concerns', label: 'Anything you’d like the doctor to know', type: 'textarea' },
    ],
  },
  {
    key: 'history',
    title: 'Medical & Eye History',
    summary: 'Medications, allergies and family eye history.',
    estimate: '4 min',
    fields: [
      { name: 'medications', label: 'Current medications', type: 'textarea' },
      { name: 'allergies', label: 'Allergies', type: 'text', half: true },
      { name: 'conditions', label: 'Health conditions (e.g. diabetes, high blood pressure)', type: 'text', half: true },
      { name: 'familyHistory', label: 'Family eye history (glaucoma, macular degeneration…)', type: 'textarea' },
      { name: 'lastExam', label: 'Date of last eye exam', type: 'date' },
    ],
  },
  {
    key: 'insurance-info',
    title: 'Insurance / TPA Details',
    summary: 'Plan and member ID so we can verify benefits in advance.',
    estimate: '2 min',
    fields: [
      { name: 'plan', label: 'Insurance / TPA name', type: 'text', required: true, half: true },
      { name: 'memberId', label: 'Policy / member ID', type: 'text', required: true, half: true },
      { name: 'holder', label: 'Policy holder name', type: 'text', half: true },
      { name: 'holderDob', label: 'Policy holder date of birth', type: 'date', half: true },
    ],
  },
]

export const lensReorderForm = {
  key: 'lens-reorder',
  title: 'Contact Lens Reorder Draft',
  summary: 'Save a reorder draft. Our team will confirm the prescription and call you.',
  fields: [
    { name: 'brand', label: 'Lens brand & type', type: 'text', required: true, placeholder: 'e.g. Daily soft toric' },
    { name: 'odPower', label: 'Right eye (OD) power', type: 'text', required: true, half: true, placeholder: '-2.25 / -0.75 x 180' },
    { name: 'osPower', label: 'Left eye (OS) power', type: 'text', required: true, half: true, placeholder: '-2.00 / -0.50 x 170' },
    { name: 'boxes', label: 'Boxes per eye', type: 'number', required: true, half: true, min: 1, max: 12 },
    { name: 'fulfilment', label: 'Pickup or ship', type: 'select', required: true, half: true, options: ['Pick up at clinic', 'Ship to my address'] },
    { name: 'notes', label: 'Notes', type: 'textarea' },
  ],
}

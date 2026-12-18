// Service / facility catalogue. Descriptions are generic placeholder copy — replace with the clinic's exact list.
// To add a service or facility, append one object to `serviceSeeds` (pick an existing `category`, or add one below).
// Optional `branchSlugs: ['jaipur']` limits a service to specific branches; omit it to offer it at every branch.

export const serviceCategories = {
  exams: { label: 'Eye Exams', blurb: 'Routine and specialized exams for every age.' },
  medical: { label: 'Medical Eye Care', blurb: 'Diagnosis and ongoing management of eye conditions.' },
  optical: { label: 'Optical', blurb: 'Frames, lenses and contact lenses fitted to your life.' },
  specialty: { label: 'Specialty Care', blurb: 'Targeted therapies beyond the standard visit.' },
}

export const serviceSeeds = [
  {
    title: 'Comprehensive Eye Exams',
    category: 'exams',
    order: 1,
    featured: true,
    iconKey: 'eye',
    duration: '45–60 min',
    shortSummary: 'A full head-to-toe check of your vision and eye health, with digital imaging.',
    clinicalDetails: {
      overview:
        'Your annual exam looks well beyond 20/20. We measure visual acuity and prescription, test eye teaming and focusing, screen for glaucoma, cataract and retinal disease, and review how your eyes reflect your general health.',
      whatToExpect: [
        'History review and visual acuity',
        'Refraction to determine your prescription',
        'Pressure, pupil and eye-movement testing',
        'Retinal imaging and dilated or non-dilated health evaluation',
        'Time with the doctor to talk through results and options',
      ],
      idealFor: ['Annual vision and eye health checks', 'New glasses or contact lens prescriptions', 'Headaches, strain or changes in vision'],
      preparation: ['Bring current glasses and contact lenses', 'List your medications', 'Bring insurance details, if applicable'],
    },
  },
  {
    title: 'Pediatric Eye Exams',
    category: 'exams',
    order: 10,
    iconKey: 'child',
    duration: '30–45 min',
    shortSummary: 'Gentle, play-based exams that catch vision problems before they affect learning.',
    clinicalDetails: {
      overview:
        'Good vision underpins reading, sports and confidence at school. We use age-appropriate tests — pictures, shapes and lights — so children stay comfortable while we check focus, alignment and eye health.',
      whatToExpect: [
        'Picture and shape-based acuity tests',
        'Eye teaming, tracking and focusing assessment',
        'Dilation only when truly needed',
        'Clear, parent-friendly explanations',
      ],
      idealFor: ['First eye exam from 6 months', 'School screenings that flagged a concern', 'Squinting, eye rubbing or frequent headaches', 'Family history of lazy eye or strong prescriptions'],
      preparation: ['Schedule around nap and meal times', 'Bring a favorite toy for comfort', 'Note any concerns from teachers'],
    },
  },
  {
    title: 'Dry Eye Treatment',
    category: 'medical',
    order: 6,
    featured: true,
    iconKey: 'drop',
    duration: '45 min',
    shortSummary: 'Find the cause of burning, watering or gritty eyes and treat it at the source.',
    clinicalDetails: {
      overview:
        'Dry eye is rarely just “not enough tears.” We assess tear quality, gland function and the surface of the eye, then build a layered plan — from lid care and in-office therapies to prescription options.',
      whatToExpect: [
        'Tear film and meibomian gland evaluation',
        'Surface staining and imaging',
        'A personalized treatment plan with follow-up',
      ],
      idealFor: ['Burning, grittiness or fluctuating vision', 'Contact lens discomfort', 'Long screen days and watery eyes'],
      preparation: ['Bring the drops you currently use', 'Skip eye makeup on the day of your visit'],
    },
  },
  {
    title: 'Diabetic Eye Exams',
    category: 'medical',
    order: 11,
    iconKey: 'pulse',
    duration: '45–60 min',
    shortSummary: 'Dilated retinal evaluation to protect sight and coordinate with your care team.',
    clinicalDetails: {
      overview:
        'Diabetes can affect the small blood vessels in the retina long before symptoms appear. Regular exams with retinal imaging catch changes early, and we share reports with your primary care provider or endocrinologist.',
      whatToExpect: [
        'Dilated retinal examination and widefield imaging',
        'Macular scans when indicated',
        'Written report sent to your care team',
      ],
      idealFor: ['Type 1, type 2 and gestational diabetes', 'Fluctuating vision or new floaters', 'Annual diabetic eye health monitoring'],
      preparation: ['Bring your latest A1C if you have it', 'Bring sunglasses for after dilation'],
    },
  },
  {
    title: 'Medical Eye Exams',
    category: 'medical',
    order: 12,
    iconKey: 'medical',
    duration: '30–45 min',
    shortSummary: 'Diagnosis and long-term management of glaucoma, cataract, macular and other conditions.',
    clinicalDetails: {
      overview:
        'When a concern goes beyond glasses, a medical eye exam focuses on a specific problem or ongoing condition. We diagnose, treat what we can in-house and coordinate with surgeons or specialists when needed.',
      whatToExpect: [
        'Focused evaluation of the presenting concern',
        'Advanced imaging and visual field testing',
        'Treatment or monitoring plan, with referrals when necessary',
      ],
      idealFor: ['Glaucoma, cataract or macular disease monitoring', 'Red eye, irritation or infections', 'Floaters and flashes'],
      preparation: ['Bring a list of medications and past eye history', 'Bring referral paperwork if you have it'],
    },
  },
  {
    title: 'Minor Eye Emergencies',
    category: 'medical',
    order: 13,
    iconKey: 'alert',
    duration: 'Call ahead',
    shortSummary: 'Prompt advice and care for scratches, foreign objects, red eyes and sudden changes.',
    clinicalDetails: {
      overview:
        'Eye problems don’t keep a schedule. Call your nearest branch and we will advise on the quickest way to be seen. For severe injury, chemical exposure or sudden loss of vision, call 112 or go to the nearest hospital emergency department first.',
      whatToExpect: [
        'Prompt advice by phone',
        'Evaluation and treatment as soon as possible',
        'Follow-up scheduled before you leave',
      ],
      idealFor: ['Something in the eye', 'Scratched or irritated cornea', 'Pink eye symptoms', 'Lost or broken glasses and contacts'],
      preparation: ['Call ahead so we can prepare', 'Do not rub the eye', 'Bring the contact lens case or product you used'],
    },
  },
  {
    title: 'Glasses & Sunglasses',
    category: 'optical',
    order: 2,
    featured: true,
    iconKey: 'glasses',
    duration: '30 min',
    shortSummary: 'Curated frames and precision lenses, fitted and adjusted by certified opticians.',
    clinicalDetails: {
      overview:
        'Our in-house optical pairs your prescription with frames that suit your face, work and budget. We take precise measurements so progressives, blue-light and high-index lenses perform the way they should.',
      whatToExpect: [
        'Style and fit consultation',
        'Digital measurements for lens centration',
        'Lens, coating and material guidance',
        'Free adjustments after purchase',
      ],
      idealFor: ['New prescriptions', 'Progressive and computer lenses', 'Prescription sunglasses'],
      preparation: ['Bring your current glasses', 'Know your vision-benefit details'],
    },
  },
  {
    title: 'Contact Lens Fittings',
    category: 'optical',
    order: 3,
    featured: true,
    iconKey: 'lens',
    duration: '45 min',
    shortSummary: 'Fittings for soft, toric, multifocal and specialty lenses, with trial pairs and training.',
    clinicalDetails: {
      overview:
        'A contact lens exam adds measurements of the corneal surface and tear film to your standard exam so lenses stay comfortable all day. We handle new fittings, renewals and troubleshooting.',
      whatToExpect: [
        'Corneal mapping and lens selection',
        'Trial lenses to try before you commit',
        'Insertion and removal training',
        'Follow-up to fine-tune fit',
      ],
      idealFor: ['First-time wearers', 'Astigmatism or presbyopia', 'Lens discomfort or dryness'],
      preparation: ['Wear your lenses to the visit if you can', 'Bring your lens boxes or prescription'],
    },
  },
  {
    title: 'OptiLift Specialty Care',
    category: 'specialty',
    order: 14,
    iconKey: 'lift',
    duration: '30–45 min',
    shortSummary: 'A targeted, doctor-led specialty service for eyelid and comfort concerns.',
    clinicalDetails: {
      overview:
        'Some concerns sit between the exam room and the operating room. This specialty visit evaluates eyelid position, comfort and function, and — if you’re a candidate — outlines in-office options. Eligibility is determined by the doctor.',
      whatToExpect: [
        'Evaluation of lid position and surface health',
        'Candidacy discussion with realistic expectations',
        'Written plan and follow-up schedule',
      ],
      idealFor: ['Heavy-feeling or drooping lids', 'Lid-related irritation', 'Patients seeking non-surgical options'],
      preparation: ['Bring recent photos if you have noticed changes', 'List any prior lid or eye procedures'],
    },
  },
  {
    title: 'Cataract Evaluation',
    category: 'medical',
    order: 4,
    featured: true,
    iconKey: 'ring',
    duration: '30–45 min',
    shortSummary: 'Assessment of the eye’s natural lens and clear guidance on treatment options.',
    clinicalDetails: {
      overview:
        'A cataract is a clouding of the eye’s natural lens. An evaluation measures how it affects your vision, checks the rest of the eye and explains whether monitoring, new glasses or a surgical referral makes sense.',
      whatToExpect: ['Vision and glare testing', 'Detailed examination of the lens and retina', 'A clear explanation of next steps, including referral if surgery is advisable'],
      idealFor: ['Cloudy, dim or glare-prone vision', 'Frequent changes to your glasses prescription', 'Difficulty driving at night'],
      preparation: ['Bring your current glasses', 'List your medications', 'Arrange a companion if you expect dilation'],
    },
  },
  {
    title: 'Vision Correction',
    category: 'optical',
    order: 5,
    featured: true,
    iconKey: 'scan',
    duration: '45 min',
    shortSummary: 'Personalised options to correct nearsightedness, farsightedness and astigmatism.',
    clinicalDetails: {
      overview:
        'We assess your prescription and eye health, then walk through every suitable way to see clearly — glasses, contact lenses and, where appropriate, referral for surgical vision correction.',
      whatToExpect: ['Detailed refraction and corneal measurements', 'Discussion of lifestyle and visual goals', 'Honest guidance on what suits you, including referrals'],
      idealFor: ['Wanting less dependence on glasses', 'Stable prescriptions looking for options', 'Questions about surgical correction'],
      preparation: ['Bring your latest prescription', 'Note any previous eye procedures'],
    },
  },
]

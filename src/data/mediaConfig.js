// Free-to-use stock photography (Pexels licence — no attribution required, commercial use allowed).
// These are STAND-INS: swap in photos of the real clinic by changing `photoId` (or add a new provider
// branch in core/models/MediaAsset.js). Components reference photos only by `key`.
// `focal` = CSS object-position so the subject stays framed; `fallbackArt` = illustration if the CDN is unreachable.

export const mediaSeeds = [
  // Hero
  { key: 'hero-consultation', photoId: 6749697, focal: '50% 35%', fallbackArt: 'room', alt: 'Optometrist examining a patient’s eyes at a slit lamp' },
  { key: 'hero-eyewear', photoId: 5201992, focal: '50% 45%', fallbackArt: 'frame', alt: 'Hands holding a pair of black-framed glasses' },

  // Services (key = `service-${service.slug}`)
  { key: 'service-comprehensive-eye-exams', photoId: 6749757, focal: '60% 30%', fallbackArt: 'eye', alt: 'Doctor examining a patient’s eye' },
  { key: 'service-glasses-sunglasses', photoId: 5201987, focal: '50% 50%', fallbackArt: 'frame', alt: 'Choosing glasses frames from a display wall' },
  { key: 'service-contact-lens-fittings', photoId: 5843338, focal: '50% 55%', fallbackArt: 'lens', alt: 'Hand holding a contact lens case' },
  { key: 'service-cataract-evaluation', photoId: 5766072, focal: '55% 40%', fallbackArt: 'room', alt: 'Patient being examined at a slit lamp' },
  { key: 'service-vision-correction', photoId: 6749734, focal: '50% 35%', fallbackArt: 'eye', alt: 'Person looking through an optometrist’s trial frame' },
  { key: 'service-dry-eye-treatment', photoId: 6660871, focal: '50% 35%', fallbackArt: 'eye', alt: 'Woman applying eye drops' },

  // Banner + About
  { key: 'banner-interior', photoId: 38922618, focal: '50% 50%', fallbackArt: 'interior', alt: 'Modern optical store interior with eyewear display' },
  { key: 'about-diagnostic-room', photoId: 5996597, focal: '50% 40%', fallbackArt: 'room', alt: 'Optometrist smiling in an examination room' },

  // Portrait avatars (used with the sample testimonials and the hero badge)
  { key: 'avatar-1', photoId: 30004320, focal: '50% 30%', fallbackArt: 'eye', alt: 'Portrait of a smiling woman' },
  { key: 'avatar-2', photoId: 12437056, focal: '50% 30%', fallbackArt: 'eye', alt: 'Portrait of a smiling man' },
  { key: 'avatar-3', photoId: 30004315, focal: '50% 30%', fallbackArt: 'eye', alt: 'Portrait of a smiling man' },
  { key: 'avatar-4', photoId: 38677835, focal: '50% 30%', fallbackArt: 'eye', alt: 'Portrait of a smiling man with a beard' },
  { key: 'avatar-5', photoId: 30767572, focal: '50% 30%', fallbackArt: 'eye', alt: 'Portrait of a smiling man' },
  { key: 'avatar-6', photoId: 29856511, focal: '50% 30%', fallbackArt: 'eye', alt: 'Portrait of a smiling man' },
]

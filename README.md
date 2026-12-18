# Bhardwaj Eye Care — frontend-only clinic site (Jaipur & Chomu)

Vite + React + JavaScript (`.js` / `.jsx` only), Tailwind CSS v4 with CSS-variable tokens,
`react-router-dom`, GSAP (`gsap` + `@gsap/react`, ScrollTrigger) and Lenis.
No backend: appointments and form drafts live in `localStorage`.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
```

Real details: clinic name, both branch addresses and phone numbers (`src/data/branches.js`).
**Still placeholder** (clearly marked in the UI or in `src/data/`): branch hours, the optometry doctor's name / degrees / photo,
insurance & payment lists, the privacy notice text, service descriptions and the sample reviews.

### Where to plug things in
- **Branches / hours:** `src/data/branches.js` → fill `hours` and set `hoursConfirmed: true` per branch (`ClinicBranch` model, `BranchRegistry`).
- **Doctor:** `src/data/doctors.js` → name, `honorific`, `credentials`, `bio`, `portraitUrl` (put images in `public/doctors/`).
- **Services / facilities:** `src/data/services.js` (optional `branchSlugs` restricts a service to certain branches).

## Folder structure

```
src/
├── core/
│   ├── models/              BaseEntity · ClinicBranch · ClinicService · Doctor · Appointment · PageDefinition
│   ├── registry/            Registry (base) · ServiceRegistry · BranchRegistry · DoctorRegistry · RouteRegistry · MotionPreset
│   └── repositories/        StorageRepository · AppointmentRepository · PatientDraftRepository
├── data/                    branches.js · services.js · doctors.js · clinic.js · patientCenter.js · pages.js · bootstrap.js
├── hooks/                   useClinicData (incl. useBranches) · useAppointments · usePatientDraft · useAppointmentModal
│                            usePageMotion · usePageMeta
├── lib/                     gsap.js (plugin registration, reduced-motion helpers) · lenis.js · format.js
├── components/              Navbar · MobileDrawer · Footer · Hero · PatientJourney · AppointmentModal
│   │                        PatientCenter · SchemaForm · ServiceCard · DoctorCard · Reviews · ScrollManager · …
│   └── ui/                  Modal · Icon · Art · MaskedText · SectionHeading · HoursTable
├── pages/                   Home · Services · ServiceDetail · Doctors · PatientCenterPage · Contact · NotFound
├── App.jsx                  <Routes> generated from RouteRegistry
└── main.jsx                 StrictMode + BrowserRouter
```

## How it fits together

- `data/bootstrap.js` fills the registries once. `App` renders a `<Route>` for every routable
  `PageDefinition`; `Navbar`, `MobileDrawer` and `Footer` read the same registry through `useNavigation()`.
- Components never hold content arrays — they call hooks (`useServices`, `useDoctors`, …) that read registries / `data/`.
- Services dropdown + footer links are **derived** from `ServiceRegistry` (link-only `PageDefinition`s),
  so a new service shows up in nav automatically and is served by the dynamic `/services/:slug` route.
- Motion lives in `MotionPreset` (hero entrance, masked headlines, batch reveals, parallax, magnetic hover,
  pinned steps, modal entrance). Everything runs inside `useGSAP(..., { scope })`, uses `once: true` reveals,
  only touches transform/opacity, and is skipped under `prefers-reduced-motion` (the `<h1>` is never hidden).
  Lenis is driven by `gsap.ticker` with `lagSmoothing(0)` and synced via `ScrollTrigger.update`;
  `ScrollManager` refreshes ScrollTrigger on every route change.
- The Patient Journey pins only at ≥ 900px with motion allowed; otherwise it renders as a stacked list.

## How to add a new page or service in 2 steps

### A new service (e.g. "Myopia Control")

1. **Add one object to `src/data/services.js`** → `serviceSeeds`:
   ```js
   { title: 'Myopia Control', category: 'exams', order: 10, iconKey: 'eye', duration: '45 min',
     shortSummary: 'Slow nearsightedness progression in children.',
     clinicalDetails: { overview: '…', whatToExpect: ['…'], idealFor: ['…'], preparation: ['…'] } }
   ```
2. **Save.** It now has its own `/services/myopia-control` page, a card on `/services`, an entry in the header
   dropdown, mobile drawer and footer, and an option in the appointment form.

(A new category only needs a label added to `serviceCategories` in the same file.)

### A new page (e.g. "Eyewear Gallery")

1. **Create `src/pages/Eyewear.jsx`** (default-export a component; call `usePageMotion()` for the standard animations).
2. **Add one entry to `pageSeeds` in `src/data/pages.js`:**
   ```js
   { path: '/eyewear', label: 'Eyewear', navGroup: NAV_GROUPS.HEADER, component: Eyewear, meta: { order: 2.5 } }
   ```
   Route, header link, mobile drawer item and (with `navGroup: NAV_GROUPS.FOOTER`) footer link all appear.

Doctors follow the same pattern: one object in `src/data/doctors.js`. Patient forms: one schema object in
`src/data/patientCenter.js` (rendered by `SchemaForm`, persisted by `PatientDraftRepository`).

## Design, photography & ambient 3D (latest)

- **Look:** white / ice-blue / royal-blue system from the reference (`src/index.css` tokens), Plus Jakarta Sans.
- **Photography:** free Pexels stock photos, declared in `src/data/mediaConfig.js` (`MediaAsset` model → `MediaRegistry`).
  Components use `<Photo mediaKey="…" />` (object-cover framing, responsive `srcset`, parallax option). If an image fails,
  `MediaRepository` remembers it in `localStorage` for 30 min and an on-brand illustration is shown instead.
  **These are stand-ins** — swap `photoId`s for photos of the real clinic. Service photos are keyed `service-<slug>`.
- **Three.js — the "focus lens" (`src/core/three/`):** the concept is what an optometrist does — bring a blurred world into focus.
  `FocusLensMaterial` is a single full-screen shader: the hero photo is hazy, and a lens (follows the cursor on desktop, drifts on touch)
  shows it sharp and magnified with a faint rim dispersion. `FocusLensController` lerps the pointer and reads two numbers written by GSAP
  (`intro`: focus pull after the preloader; `scroll`: the lens grows until the whole frame is clear). `FocusImage` also does a scroll-driven
  focus-pull on the About photo. `dpr [1,1.5]`, no React state in `useFrame`, texture/material disposed on unmount, paused offscreen.
  Reduced motion, no WebGL, data-saver or a load/context failure → the plain sharp `<Photo>`. three.js is a lazy chunk.
- **Polish:** first-visit preloader ("bringing things into focus"), trailing cursor ring, route curtain, frosted header.
- **Still placeholders:** the rating badge, sample testimonials (stock portraits are for layout only), hours, doctor profile, insurance list.

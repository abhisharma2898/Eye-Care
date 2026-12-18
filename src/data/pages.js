import { NAV_GROUPS } from '../core/models/PageDefinition'
import { patientCenterTabs } from './patientCenter'

import Home from '../pages/Home'
import Services from '../pages/Services'
import ServiceDetail from '../pages/ServiceDetail'
import Doctors from '../pages/Doctors'
import PatientCenterPage from '../pages/PatientCenterPage'
import Contact from '../pages/Contact'
import About from '../pages/About'
import Technology from '../pages/Technology'
import ReviewsPage from '../pages/ReviewsPage'

/**
 * THE page registry. One entry = one route + its nav/footer placement.
 *
 * Link-only entries (meta.linkOnly) appear in menus but don't create a <Route>:
 * they point at an existing route (a service detail, a Patient Center tab).
 */
export const pageSeeds = [
  { path: '/', label: 'Home', navGroup: NAV_GROUPS.HEADER, component: Home,
    meta: { order: 0, title: 'Bhardwaj Eye Care', description: 'Eye exams, medical eye care and optical services in Jaipur and Chomu, Rajasthan.' } },
  { path: '/about', label: 'About Us', navGroup: NAV_GROUPS.HEADER, component: About, meta: { order: 1, title: 'About Us' } },

  { path: '/services', label: 'Services', navGroup: NAV_GROUPS.HEADER, component: Services,
    meta: { order: 2, childGroup: NAV_GROUPS.SERVICES, title: 'Eye Care Services' } },
  { path: '/services/:slug', label: 'Service', navGroup: null, component: ServiceDetail, meta: {} },

  { path: '/technology', label: 'Technology', navGroup: NAV_GROUPS.HEADER, component: Technology, meta: { order: 3, title: 'Technology & Process' } },
  { path: '/reviews', label: 'Reviews', navGroup: NAV_GROUPS.HEADER, component: ReviewsPage, meta: { order: 4, title: 'Patient Reviews' } },
  { path: '/contact', label: 'Contact', navGroup: NAV_GROUPS.HEADER, component: Contact, meta: { order: 5, title: 'Contact & Emergency Care' } },

  // Footer-only entries (still real routes)
  { path: '/doctors', label: 'Doctors & Team', navGroup: NAV_GROUPS.FOOTER, component: Doctors, meta: { order: 1, title: 'Doctors & Team' } },
  { path: '/patient-center', label: 'Patient Info', navGroup: NAV_GROUPS.FOOTER, component: PatientCenterPage,
    meta: { order: 2, childGroup: NAV_GROUPS.PATIENT_CENTER, title: 'Patient Center' } },
  { path: '/patient-center?tab=privacy', label: 'Privacy Notice', navGroup: NAV_GROUPS.FOOTER, meta: { order: 3, linkOnly: true } },
]

/** Derive the dropdown / footer link entries from the service and patient-center data. */
export function buildDerivedPages(services) {
  const serviceLinks = services.map((s, i) => ({
    path: s.getRoute(),
    label: s.title,
    navGroup: NAV_GROUPS.SERVICES,
    meta: { order: i, linkOnly: true, iconKey: s.iconKey, description: s.shortSummary },
  }))

  const patientLinks = patientCenterTabs.map((tab, i) => ({
    path: `/patient-center?tab=${tab.key}`,
    label: tab.label,
    navGroup: NAV_GROUPS.PATIENT_CENTER,
    meta: { order: i, linkOnly: true, iconKey: tab.iconKey, description: tab.blurb },
  }))

  return [...serviceLinks, ...patientLinks]
}

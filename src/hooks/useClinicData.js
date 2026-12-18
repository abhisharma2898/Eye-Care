import { useMemo } from 'react'
import { serviceRegistry } from '../core/registry/ServiceRegistry'
import { doctorRegistry } from '../core/registry/DoctorRegistry'
import { branchRegistry } from '../core/registry/BranchRegistry'
import { routeRegistry } from '../core/registry/RouteRegistry'
import { serviceCategories } from '../data/services'
import {
  clinicInfo, heroHighlights, journeySteps, reviews, reviewsAreSamples, featureHighlights, ratingBadge, ratingAvatars, aboutContent,
  insurancePlans, insuranceStatusLabels, paymentOptions, privacyNotice,
} from '../data/clinic'
import { patientCenterTabs, DEFAULT_PATIENT_TAB, patientForms, lensReorderForm } from '../data/patientCenter'

/** Services flagged `featured` (home-page grid). */
export function useFeaturedServices(limit = 6) {
  return useMemo(() => serviceRegistry.getFeatured(limit), [limit])
}

/** Services, optionally filtered by category. */
export function useServices(category = 'all') {
  return useMemo(() => serviceRegistry.getByCategory(category), [category])
}

export function useService(slug) {
  return useMemo(() => serviceRegistry.getBySlug(slug), [slug])
}

export function useRelatedServices(slug, limit = 3) {
  return useMemo(() => serviceRegistry.getRelated(slug, limit), [slug, limit])
}

/** [{ key, label, blurb }] for every category that has at least one service. */
export function useServiceCategories() {
  return useMemo(
    () => serviceRegistry.getCategories().map((key) => ({ key, ...serviceCategories[key] })),
    [],
  )
}

/** Clinic branches (Jaipur, Chomu…) as ClinicBranch instances. */
export function useBranches() {
  return useMemo(() => branchRegistry.getAll(), [])
}

export function useDoctors() {
  return useMemo(() => doctorRegistry.getAll(), [])
}

/** Header tree + footer columns, both derived from RouteRegistry. */
export function useNavigation() {
  return useMemo(
    () => ({
      header: routeRegistry.getHeaderTree(),
      footer: routeRegistry.getFooterColumns(),
    }),
    [],
  )
}

export function useRoutablePages() {
  return useMemo(() => routeRegistry.getRoutable(), [])
}

/** Static clinic content bundle. */
export function useClinicInfo() {
  return {
    info: clinicInfo,
    highlights: heroHighlights,
    features: featureHighlights,
    rating: ratingBadge,
    ratingAvatars,
    about: aboutContent,
    journey: journeySteps,
    reviews,
    reviewsAreSamples,
  }
}

export function usePatientCenterData() {
  return {
    tabs: patientCenterTabs,
    defaultTab: DEFAULT_PATIENT_TAB,
    forms: patientForms,
    lensForm: lensReorderForm,
    insurancePlans,
    insuranceStatusLabels,
    paymentOptions,
    privacyNotice,
  }
}

import { serviceRegistry } from '../core/registry/ServiceRegistry'
import { doctorRegistry } from '../core/registry/DoctorRegistry'
import { routeRegistry } from '../core/registry/RouteRegistry'
import { branchRegistry } from '../core/registry/BranchRegistry'
import { branchSeeds } from './branches'
import { mediaRegistry } from '../core/registry/MediaRegistry'
import { mediaSeeds } from './mediaConfig'
import { serviceSeeds } from './services'
import { doctorSeeds } from './doctors'
import { pageSeeds, buildDerivedPages } from './pages'

/** Fills every registry once, at import time, before the first render. */
let booted = false
export function bootstrap() {
  if (booted) return
  booted = true
  branchRegistry.registerMany(branchSeeds)
  mediaRegistry.registerMany(mediaSeeds)
  serviceRegistry.registerMany(serviceSeeds)
  doctorRegistry.registerMany(doctorSeeds)
  routeRegistry.registerMany([...pageSeeds, ...buildDerivedPages(serviceRegistry.getAll())])
}

bootstrap()

import { ClinicBranch } from '../models/ClinicBranch'
import { Registry } from './Registry'

export class BranchRegistry extends Registry {
  static #instance = null

  static getInstance() {
    if (!BranchRegistry.#instance) BranchRegistry.#instance = new BranchRegistry()
    return BranchRegistry.#instance
  }

  constructor() {
    super(ClinicBranch)
  }

  getByCity(city) {
    return this.getAll().find((b) => b.city.toLowerCase() === city.toLowerCase()) ?? null
  }
}

export const branchRegistry = BranchRegistry.getInstance()

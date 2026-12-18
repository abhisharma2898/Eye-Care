import { Doctor } from '../models/Doctor'
import { Registry } from './Registry'

export class DoctorRegistry extends Registry {
  static #instance = null

  static getInstance() {
    if (!DoctorRegistry.#instance) DoctorRegistry.#instance = new DoctorRegistry()
    return DoctorRegistry.#instance
  }

  constructor() {
    super(Doctor)
  }

  getBySpecialty(term) {
    const t = term.toLowerCase()
    return this.getAll().filter((d) => d.specialties.some((s) => s.toLowerCase().includes(t)))
  }
}

export const doctorRegistry = DoctorRegistry.getInstance()

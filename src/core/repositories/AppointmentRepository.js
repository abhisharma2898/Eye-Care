import { Appointment, APPOINTMENT_STATUS } from '../models/Appointment'
import { StorageRepository } from './StorageRepository'

export class AppointmentRepository extends StorageRepository {
  constructor() {
    super('appointments', Appointment)
  }

  /** Newest first. */
  getAll() {
    return super.getAll().sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  }

  getActive() {
    return this.getAll().filter((a) => a.status !== APPOINTMENT_STATUS.CANCELLED)
  }

  cancel(id) {
    const appt = this.getById(id)
    if (!appt) return null
    return this.save(appt.cancel())
  }
}

export const appointmentRepository = new AppointmentRepository()

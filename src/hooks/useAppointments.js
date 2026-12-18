import { useCallback, useEffect, useState } from 'react'
import { Appointment } from '../core/models/Appointment'
import { appointmentRepository } from '../core/repositories/AppointmentRepository'
import { branchRegistry } from '../core/registry/BranchRegistry'
import { serviceRegistry } from '../core/registry/ServiceRegistry'

/** Appointment requests stored on this device, plus validated submit/cancel. */
export function useAppointments() {
  const [appointments, setAppointments] = useState(() => appointmentRepository.getAll())

  useEffect(() => {
    const sync = () => setAppointments(appointmentRepository.getAll())
    sync()
    return appointmentRepository.subscribe(sync)
  }, [])

  /** @returns {{ ok: true, appointment: Appointment } | { ok: false, errors: Record<string,string> }} */
  const submit = useCallback((fields) => {
    const appointment = new Appointment(fields)
    const errors = appointment.validate({
      validServiceSlugs: serviceRegistry.getAll().map((s) => s.slug),
      validBranchSlugs: branchRegistry.getAll().map((b) => b.slug),
    })
    if (Object.keys(errors).length) return { ok: false, errors }
    return { ok: true, appointment: appointmentRepository.save(appointment) }
  }, [])

  const cancel = useCallback((id) => appointmentRepository.cancel(id), [])
  const remove = useCallback((id) => appointmentRepository.remove(id), [])

  return { appointments, submit, cancel, remove }
}

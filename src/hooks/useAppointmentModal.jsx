/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useMemo, useState } from 'react'

const ModalContext = createContext(null)

/** Global open/close state for the appointment dialog . */
export function AppointmentModalProvider({ children }) {
  const [state, setState] = useState({ open: false, serviceSlug: '', branchSlug: '' })

  const openAppointment = useCallback((serviceSlug = '', branchSlug = '') => setState({ open: true, serviceSlug, branchSlug }), [])
  const closeAppointment = useCallback(() => setState((s) => ({ ...s, open: false })), [])

  const value = useMemo(
    () => ({ ...state, openAppointment, closeAppointment }),
    [state, openAppointment, closeAppointment],
  )
  return <ModalContext.Provider value={value}>{children}</ModalContext.Provider>
}

export function useAppointmentModal() {
  const ctx = useContext(ModalContext)
  if (!ctx) throw new Error('useAppointmentModal must be used inside <AppointmentModalProvider>')
  return ctx
}

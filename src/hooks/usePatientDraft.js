import { useCallback, useEffect, useState } from 'react'
import { patientDraftRepository, DRAFT_STATUS } from '../core/repositories/PatientDraftRepository'

/** Draft record (or null) for one form kind, kept in sync with localStorage. */
export function usePatientDraft(kind) {
  const [draft, setDraft] = useState(() => patientDraftRepository.getDraft(kind))

  useEffect(() => {
    const sync = () => setDraft(patientDraftRepository.getDraft(kind))
    sync()
    return patientDraftRepository.subscribe(sync)
  }, [kind])

  const saveDraft = useCallback((data) => patientDraftRepository.saveDraft(kind, data, DRAFT_STATUS.DRAFT), [kind])
  const complete = useCallback((data) => patientDraftRepository.saveDraft(kind, data, DRAFT_STATUS.COMPLETE), [kind])
  const clear = useCallback(() => patientDraftRepository.clearDraft(kind), [kind])

  return { draft, saveDraft, complete, clear }
}

/** Status map for many kinds at once: { intake: 'draft' | 'complete' | undefined } */
export function usePatientDraftStatuses() {
  const read = () =>
    Object.fromEntries(patientDraftRepository.getAll().map((d) => [d.id, d.status]))
  const [statuses, setStatuses] = useState(read)

  useEffect(() => {
    const sync = () => setStatuses(read())
    return patientDraftRepository.subscribe(sync)
  }, [])

  return statuses
}

import { StorageRepository } from './StorageRepository'

export const DRAFT_STATUS = Object.freeze({ DRAFT: 'draft', COMPLETE: 'complete' })

/**
 * Keeps one record per form kind (e.g. "intake", "history", "lens-reorder").
 * The record id *is* the kind, so save() naturally upserts.
 */
export class PatientDraftRepository extends StorageRepository {
  constructor() {
    super('patient-drafts')
  }

  getDraft(kind) {
    return this.getById(kind)
  }

  saveDraft(kind, data, status = DRAFT_STATUS.DRAFT) {
    return this.save({ id: kind, kind, data, status, updatedAt: new Date().toISOString() })
  }

  clearDraft(kind) {
    return this.remove(kind)
  }
}

export const patientDraftRepository = new PatientDraftRepository()

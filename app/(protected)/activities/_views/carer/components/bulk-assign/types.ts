export type BulkAssignActivitiesStep = 1 | 2 | 3

export type NewChildDraft = {
  id: string
  firstName: string
  lastName: string
  birthDate: string
  notes: string
}

export type AssignedChild = {
  id: string
  displayName: string
  isNew: boolean
  draft?: NewChildDraft
}

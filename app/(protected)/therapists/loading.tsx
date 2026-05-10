import { TherapistDirectoryHeader } from './_components/therapist-directory-header'
import { TherapistDirectoryShell } from './_components/therapist-directory-shell'
import { ViewAwareSkeleton } from './_components/view-aware-skeleton'

export default function Loading() {
  return (
    <TherapistDirectoryShell>
      <TherapistDirectoryHeader />
      <ViewAwareSkeleton />
    </TherapistDirectoryShell>
  )
}

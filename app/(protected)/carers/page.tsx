import { getUserId } from '@/server/auth/session'
import { getTherapistCarersView } from './data'
import { CarersPageClient } from './components/carers-page-client'
import { redirect } from 'next/navigation'

export default async function CarersPage() {
  const therapistId = await getUserId()

  if (!therapistId) {
    redirect('/access-denied')
  }
  const [initialCarers] = await Promise.all([getTherapistCarersView(String(therapistId))])

  return (
    <CarersPageClient initialCarers={initialCarers} therapistId={String(therapistId)} />
  )
}

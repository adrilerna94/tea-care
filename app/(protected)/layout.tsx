import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { SidebarContainer } from '@/components/sidebar-container'
import type { ApiRole } from '@/auth/types'

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const cookieStore = await cookies()
  const role = cookieStore.get('auth_role')?.value as ApiRole | undefined

  if (!role) {
    redirect('/login')
  }

  return <SidebarContainer role={role}>{children}</SidebarContainer>
}

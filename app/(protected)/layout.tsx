import { requireAuth } from '@/server/auth/session'
import { SidebarContainer } from '@/components/ui/sidebar-container'

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await requireAuth()

  return <SidebarContainer role={session.role}>{children}</SidebarContainer>
}

import { AuthGuard } from '@/components/auth-guard'

export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
  return <AuthGuard redirectPath="/login">{children}</AuthGuard>
}

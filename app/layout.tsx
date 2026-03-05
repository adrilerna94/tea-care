import './globals.css'
import { SidebarContainer } from '@/components/sidebar-container'

export const metadata = {
  title: 'TEA Care',
  description: 'Support for caregivers and therapists of children with ASD (TEA).',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-slate-50">
        <SidebarContainer>{children}</SidebarContainer>
      </body>
    </html>
  )
}

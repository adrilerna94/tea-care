// app/layout.tsx
import './globals.css'

export const metadata = {
  title: 'TEA Care',
  description: 'Support for caregivers and therapists of children with ASD (TEA).',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}

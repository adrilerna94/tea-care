'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname, useRouter } from 'next/navigation'
import { useCallback, useEffect, useState } from 'react'
import {
  LayoutDashboard,
  Activity,
  Users,
  FolderTree,
  Shield,
  FileText,
  AlertCircle,
} from 'lucide-react'
import { ButtonLink } from '@/components/ui/button'
import { isActive, getSidebarLinks } from '@/auth/utils'
import { useAuth } from '@/hooks/use-auth'
import type { ApiRole, NavLink, NavLinkIcon } from '@/auth/types'

const NAV_BUTTON_CLASS = 'w-full max-w-[200px] justify-center gap-2'

const ICON_MAP: Record<NavLinkIcon, React.ElementType> = {
  LayoutDashboard,
  Activity,
  Users,
  FolderTree,
  Shield,
  FileText,
  AlertCircle,
}

type SidebarPanelProps = {
  role: ApiRole | null
  links: NavLink[]
  onNavClick?: () => void
}

function SidebarPanel({ role, links, onNavClick }: SidebarPanelProps) {
  const pathname = usePathname()
  const router = useRouter()
  const { clearAuth } = useAuth()
  const isAuthed = role !== null

  function handleLogout(e: React.MouseEvent) {
    e.preventDefault()
    clearAuth()
    router.replace('/login')
  }

  return (
    <aside className="flex h-full flex-col border-r border-slate-200 bg-white p-6">
      {/* Logo = Inicio (centrado) */}
      <div className="flex justify-center">
        <Link href="/" className="inline-flex" onClick={onNavClick}>
          <Image
            src="/logo1.png"
            alt="TEA Care"
            width={96}
            height={96}
            priority
            className="h-24 w-24 object-contain"
          />
        </Link>
      </div>

      {isAuthed && (
        <nav className="mt-8 flex flex-col items-center gap-2">
          {(links ?? []).map((l) => {
            const Icon = ICON_MAP[l.icon]
            return (
              <ButtonLink
                key={l.id}
                href={l.href}
                variant={isActive(pathname, l.href) ? 'primary' : 'ghost'}
                className={NAV_BUTTON_CLASS}
                onClick={onNavClick}
              >
                {Icon && <Icon size={18} />}
                {l.label}
              </ButtonLink>
            )
          })}
        </nav>
      )}

      <div className="mt-auto pt-6">
        {!isAuthed ? (
          <div className="flex flex-col items-center gap-3">
            <ButtonLink
              href="/login"
              variant={isActive(pathname, '/login') ? 'primary' : 'ghost'}
              className={NAV_BUTTON_CLASS}
              onClick={onNavClick}
            >
              Iniciar sesión
            </ButtonLink>
            <ButtonLink
              href="/register"
              variant={isActive(pathname, '/register') ? 'primary' : 'ghost'}
              className={NAV_BUTTON_CLASS}
              onClick={onNavClick}
            >
              Regístrate
            </ButtonLink>
          </div>
        ) : (
          <div className="flex flex-col items-center">
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex w-full max-w-[200px] items-center justify-center gap-2 rounded-md border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
            >
              Cerrar sesión
            </button>
          </div>
        )}
      </div>
    </aside>
  )
}

export function SidebarContainer({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const { role } = useAuth()
  const links = role ? getSidebarLinks(role) : []
  const [open, setOpen] = useState(false)

  const close = useCallback(() => setOpen(false), [])

  useEffect(() => {
    close()
  }, [pathname, close])

  return (
    <div className="min-h-screen">
      {/* Mobile topbar - always visible */}
      <header className="sticky top-0 z-40 flex items-center gap-3 border-b border-slate-200 bg-white px-4 py-3 md:hidden">
        <button
          type="button"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setOpen(!open)}
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-slate-200 text-lg font-medium transition hover:bg-slate-50"
        >
          {open ? '✕' : '☰'}
        </button>

        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/logo1.png"
            alt="TEA Care"
            width={50}
            height={50}
            priority
            className="h-14 w-14 object-contain"
          />
        </Link>
      </header>

      <div className="md:grid md:min-h-screen md:grid-cols-[250px_1fr]">
        <div className="hidden md:sticky md:top-0 md:block md:h-screen">
          <SidebarPanel role={role} links={links} />
        </div>

        <main className="min-h-screen bg-[#f3f5f7]">{children}</main>
      </div>

      {/* Mobile: full-screen overlay + modal (100vw x 100dvh) */}
      {open && (
        <div
          className="mobile-modal-backdrop fixed left-0 top-0 z-50 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menú de navegación"
        >
          <button
            type="button"
            aria-label="Cerrar menú"
            className="absolute inset-0 h-full w-full animate-[fadeIn_0.2s_ease-out] bg-black/40"
            onClick={close}
          />
          <div className="absolute inset-0 flex w-full flex-col bg-white shadow-xl animate-[slideInLeft_0.2s_ease-out]">
            <div className="flex shrink-0 items-center justify-between border-b border-slate-200 px-4 py-3">
              <span className="font-semibold">Menú</span>
              <button
                type="button"
                aria-label="Cerrar"
                onClick={close}
                className="rounded-md border border-slate-200 px-3 py-2 text-sm transition hover:bg-slate-50"
              >
                ✕
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-auto">
              <SidebarPanel role={role} links={links} onNavClick={close} />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

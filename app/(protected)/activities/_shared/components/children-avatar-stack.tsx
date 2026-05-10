'use client'

import { Eye } from 'lucide-react'
import type { GroupedChild } from '../types'

const COLORS = [
  { bg: '#EEEDFE', color: '#3C3489' },
  { bg: '#EAF3DE', color: '#27500A' },
  { bg: '#E6F1FB', color: '#0C447C' },
  { bg: '#FAEEDA', color: '#633806' },
  { bg: '#FCEBEB', color: '#791F1F' },
]

interface ChildrenAvatarStackProps {
  children: GroupedChild[]
  max?: number
  size?: 'sm' | 'md'
  onViewAll?: () => void
}

export function ChildrenAvatarStack({
  children,
  max = 2,
  size = 'sm',
  onViewAll,
}: ChildrenAvatarStackProps) {
  if (children.length === 0) return <span className="text-slate-400 text-sm">—</span>

  const visible = children.slice(0, max)
  const dim = size === 'sm' ? 24 : 28
  const fs = size === 'sm' ? 9 : 10

  const initials = (c: GroupedChild) =>
    [c.childFirstName, c.childLastName]
      .filter(Boolean)
      .map((n) => n![0])
      .join('')
      .toUpperCase() || '?'

  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center" style={{ gap: 2 }}>
        {visible.map((c, i) => {
          const col = COLORS[i % COLORS.length]
          return (
            <div
              key={c.userActivityId}
              title={c.childFullName ?? undefined}
              className="rounded-full flex items-center justify-center font-semibold shrink-0 border border-white"
              style={{
                width: dim,
                height: dim,
                background: col.bg,
                color: col.color,
                fontSize: fs,
              }}
            >
              {initials(c)}
            </div>
          )
        })}
        {children.length > max && (
          <div
            className="rounded-full flex items-center justify-center font-semibold shrink-0 border border-white"
            style={{
              width: dim,
              height: dim,
              background: '#f1f5f9',
              color: '#64748b',
              fontSize: fs,
            }}
          >
            +{children.length - max}
          </div>
        )}
      </div>

      {children.length > 2 && onViewAll && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            onViewAll()
          }}
          className="grid h-6 w-6 place-items-center rounded-md text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          aria-label="Ver todos los children"
        >
          <Eye className="h-3.5 w-3.5" strokeWidth={2} aria-hidden />
        </button>
      )}
    </div>
  )
}

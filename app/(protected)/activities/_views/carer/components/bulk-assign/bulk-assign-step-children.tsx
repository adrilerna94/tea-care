'use client'

import { useState } from 'react'
import type { Child } from '@/types/api'
import type { NewChildDraft } from './types'

interface BulkAssignStepChildrenProps {
  existingChildren: Child[]
  selectedExistingIds: Set<string>
  newChildren: NewChildDraft[]
  onToggleExisting: (id: string) => void
  onAddNew: () => void
  onRemoveNew: (id: string) => void
  onUpdateNew: (id: string, field: keyof NewChildDraft, value: string) => void
  isMobile?: boolean
}

function getInitials(firstName: string, lastName: string) {
  return `${firstName[0] ?? ''}${lastName[0] ?? ''}`.toUpperCase()
}

function getAge(birthDate: string | null) {
  if (!birthDate) return null
  const birth = new Date(birthDate)
  const now = new Date()
  const age = now.getFullYear() - birth.getFullYear()
  return age
}

function ChildRow({
  child,
  isSelected,
  onToggle,
}: {
  child: Child
  isSelected: boolean
  onToggle: () => void
}) {
  const [selected, setSelected] = useState(isSelected)

  function handleToggle() {
    setSelected((s) => !s)
    onToggle()
  }

  const rowStyle: React.CSSProperties = selected
    ? { background: '#f0fdf4' }
    : { background: '#ffffff' }

  const checkboxStyle: React.CSSProperties = selected
    ? { borderColor: '#7c3aed', background: '#7c3aed' }
    : { borderColor: '#cbd5e1', background: '#fff' }

  const age = getAge(child.birthDate)

  return (
    <div
      className="grid items-center gap-2 rounded-lg px-2 py-2 cursor-pointer transition-colors"
      style={{
        ...rowStyle,
        gridTemplateColumns: '24px 34px 1fr auto',
      }}
      onClick={handleToggle}
      role="row"
      aria-selected={selected}
    >
      {/* Checkbox */}
      <div
        className="w-4 h-4 rounded flex items-center justify-center border shrink-0"
        style={checkboxStyle}
        aria-hidden
      >
        {selected && (
          <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
            <path
              d="M1 4l3 3 5-6"
              stroke="#fff"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </div>

      {/* Avatar */}
      <div
        className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold shrink-0"
        style={{ background: '#e0e7ff', color: '#3730a3' }}
      >
        {getInitials(child.firstName, child.lastName)}
      </div>

      {/* Name + age */}
      <div className="min-w-0">
        <p className="text-sm font-medium text-slate-800 truncate">{child.fullName}</p>
        {age !== null && <p className="text-xs text-slate-400">{age} años</p>}
      </div>

      {/* Badge column — always renders to prevent width shift */}
      <div className="w-16 flex justify-end">
        {selected && (
          <span
            className="text-[10px] font-semibold rounded-full px-2 py-0.5"
            style={{ background: '#EEEDFE', color: '#3C3489' }}
          >
            Seleccionado
          </span>
        )}
      </div>
    </div>
  )
}

export function BulkAssignStepChildren({
  existingChildren,
  selectedExistingIds,
  newChildren,
  onToggleExisting,
  onAddNew,
  onRemoveNew,
  onUpdateNew,
  isMobile,
}: BulkAssignStepChildrenProps) {
  return (
    <div className="flex flex-col gap-5">
      {/* Existing children */}
      <section>
        <div className="flex items-center gap-2 mb-2">
          <h3 className="text-sm font-semibold text-slate-700">Children existentes</h3>
          <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-slate-100 px-1.5 text-[10px] font-semibold text-slate-500">
            {existingChildren.length}
          </span>
        </div>

        {existingChildren.length === 0 ? (
          <p className="text-sm text-slate-400 py-2">No hay children registrados.</p>
        ) : (
          <div className="flex flex-col gap-1">
            {existingChildren.map((child) => (
              <ChildRow
                key={child.childId}
                child={child}
                isSelected={selectedExistingIds.has(child.childId)}
                onToggle={() => onToggleExisting(child.childId)}
              />
            ))}
          </div>
        )}
      </section>

      {/* New children */}
      <section>
        <div className="flex items-center gap-2 mb-2">
          <h3 className="text-sm font-semibold text-slate-700">Nuevos children</h3>
          <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-slate-100 px-1.5 text-[10px] font-semibold text-slate-500">
            {newChildren.length}
          </span>
        </div>

        {newChildren.length === 0 && (
          <div
            className="rounded-xl border px-4 py-3 mb-3 text-sm text-blue-700"
            style={{ background: '#EFF6FF', borderColor: '#BFDBFE' }}
          >
            Añade un nuevo child para registrarlo junto a las actividades.
          </div>
        )}

        <div className="flex flex-col gap-3">
          {newChildren.map((draft, i) => {
            const isFilled = Boolean(draft.firstName && draft.lastName)
            const cardStyle: React.CSSProperties = isFilled
              ? { borderColor: '#7c3aed', background: '#EEEDFE' }
              : { borderColor: 'var(--border)', background: '#fff' }

            const label = isFilled
              ? `Child ${i + 1} · ${draft.firstName} ${draft.lastName}`
              : `Child ${i + 1}`

            return (
              <div
                key={draft.id}
                className="rounded-xl border p-3 flex flex-col gap-3 transition-colors"
                style={cardStyle}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-600">{label}</span>
                  <button
                    type="button"
                    onClick={() => onRemoveNew(draft.id)}
                    className="text-slate-400 hover:text-red-500 transition-colors"
                    aria-label="Eliminar child"
                  >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path
                        d="M2 2l10 10M12 2L2 12"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </button>
                </div>

                <div
                  className={isMobile ? 'flex flex-col gap-2' : 'grid grid-cols-2 gap-2'}
                >
                  <div className="flex flex-col gap-1">
                    <label className="text-[11px] font-medium text-slate-500">
                      Nombre <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      value={draft.firstName}
                      onChange={(e) => onUpdateNew(draft.id, 'firstName', e.target.value)}
                      placeholder="Nombre"
                      className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-sm text-slate-800 outline-none focus:border-violet-400 focus:ring-1 focus:ring-violet-400"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[11px] font-medium text-slate-500">
                      Apellidos <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      value={draft.lastName}
                      onChange={(e) => onUpdateNew(draft.id, 'lastName', e.target.value)}
                      placeholder="Apellidos"
                      className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-sm text-slate-800 outline-none focus:border-violet-400 focus:ring-1 focus:ring-violet-400"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[11px] font-medium text-slate-500">
                      Fecha de nacimiento
                    </label>
                    <input
                      type="date"
                      value={draft.birthDate}
                      onChange={(e) => onUpdateNew(draft.id, 'birthDate', e.target.value)}
                      className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-sm text-slate-800 outline-none focus:border-violet-400 focus:ring-1 focus:ring-violet-400"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[11px] font-medium text-slate-500">
                      Notas
                    </label>
                    <input
                      type="text"
                      value={draft.notes}
                      onChange={(e) => onUpdateNew(draft.id, 'notes', e.target.value)}
                      placeholder="Observaciones opcionales"
                      className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-sm text-slate-800 outline-none focus:border-violet-400 focus:ring-1 focus:ring-violet-400"
                    />
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <button
          type="button"
          onClick={onAddNew}
          className="mt-3 w-full rounded-xl border-2 border-dashed border-slate-200 py-2.5 text-sm font-medium text-slate-500 transition-colors hover:border-violet-400 hover:text-violet-600"
          style={{ borderColor: 'var(--border)' }}
        >
          + Añadir otro child
        </button>
      </section>
    </div>
  )
}

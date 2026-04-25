'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'

type Activity = {
  id: number
  title: string
  category: string
  imageUrl?: string
  createdBy: string
  objective?: string
}

type Props = {
  activity: Activity
}

export default function ActivityDetailCarer({ activity }: Props) {
  const [status, setStatus] = useState<string | null>(null)
  const [notes, setNotes] = useState('')

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row">
        <img
          src={activity.imageUrl || '/placeholder.png'}
          alt={activity.title}
          className="h-40 w-full sm:w-40 rounded-xl object-cover"
        />

        <div className="flex-1">
          <h1 className="text-3xl font-bold text-slate-900">{activity.title}</h1>

          <p className="mt-1 text-xs text-slate-400">{activity.category}</p>

          <p className="mt-2 text-sm text-slate-500">{activity.objective}</p>
        </div>
      </div>

      {/* Card contenido */}
      <div className="rounded-xl border bg-white p-6 shadow-sm space-y-6">
        {/* Material */}
        <div>
          <h3 className="font-semibold text-slate-900">Material</h3>
          <p className="text-sm text-slate-600 mt-1">Agua, jabón, toalla</p>
        </div>

        {/* Pasos */}
        <div>
          <h3 className="font-semibold text-slate-900">Pasos</h3>
          <ul className="list-decimal pl-5 text-sm text-slate-600 mt-1 space-y-1">
            <li>Abrir el grifo</li>
            <li>Aplicar jabón</li>
            <li>Frotar manos</li>
            <li>Secar</li>
          </ul>
        </div>

        {/* Registro */}
        <div className="space-y-3">
          <h3 className="font-semibold text-slate-900">Registro</h3>

          <label className="flex items-center gap-2">
            <input type="radio" name="status" onChange={() => setStatus('solo')} />
            Solo
          </label>

          <label className="flex items-center gap-2">
            <input type="radio" name="status" onChange={() => setStatus('ayuda')} />
            Con ayuda
          </label>

          <label className="flex items-center gap-2">
            <input type="radio" name="status" onChange={() => setStatus('no')} />
            No completado
          </label>
        </div>

        {/* Notas */}
        <div>
          <h3 className="font-semibold text-slate-900">Notas</h3>
          <textarea
            className="mt-2 w-full rounded-lg border p-3"
            placeholder="Añadir observaciones..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>

        {/* Botón */}
        <div className="flex justify-end">
          <Button>Guardar registro</Button>
        </div>
      </div>
    </div>
  )
}

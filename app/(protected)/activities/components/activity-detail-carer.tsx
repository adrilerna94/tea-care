'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'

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
  const router = useRouter()
  const [saved, setSaved] = useState(false)
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('activityLogs') || '{}')

    if (stored[activity.id]) {
      setStatus(stored[activity.id].status || null)
      setNotes(stored[activity.id].notes || '')
    }
  }, [activity.id])

  const handleSave = () => {
    if (!status) return

    const stored = JSON.parse(localStorage.getItem('activityLogs') || '{}')

    stored[activity.id] = {
      status,
      notes,
      date: new Date().toISOString(),
    }

    localStorage.setItem('activityLogs', JSON.stringify(stored))

    setSaved(true)

    // ⏱️ pequeño delay para que se vea el mensaje
    setTimeout(() => {
      router.back()
    }, 800)
  }

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      {/* HEADER */}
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

      {/* CARD */}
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
            <input
              type="radio"
              name="status"
              checked={status === 'solo'}
              onChange={() => setStatus('solo')}
            />{' '}
            Solo
          </label>

          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="status"
              checked={status === 'ayuda'}
              onChange={() => setStatus('ayuda')}
            />{' '}
            Con ayuda
          </label>

          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="status"
              checked={status === 'no'}
              onChange={() => setStatus('no')}
            />{' '}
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
          <Button onClick={handleSave}>Guardar registro</Button>
        </div>
        {saved && (
          <p className="text-sm text-green-600 text-right font-medium">
            Guardado correctamente
          </p>
        )}
      </div>
    </div>
  )
}

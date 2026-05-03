import Image from 'next/image'
import { Banknote, Mail, MapPin, Phone, UserPlus } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import type { Therapist } from '../types'
import { TherapistFavoriteButton } from './therapist-favorite-button'

export type TherapistCardProps = {
  therapist: Therapist
  isFavorite: boolean
}

export function TherapistCard({ therapist, isFavorite }: TherapistCardProps) {
  const {
    id,
    fullName,
    photoUrl,
    specialty,
    city,
    modality,
    sessionPrice,
    availability,
    acceptsNewPatients,
    phone,
    email,
  } = therapist

  return (
    <Card className="flex h-full flex-col overflow-hidden transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
        <Image
          src={photoUrl}
          alt={fullName}
          fill
          className="object-cover"
          sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 25vw"
        />
        <div className="absolute right-2.5 top-2.5">
          <TherapistFavoriteButton therapistId={id} initialIsFavorite={isFavorite} />
        </div>
        {acceptsNewPatients && (
          <Badge
            variant="default"
            className="absolute bottom-2.5 left-2.5 bg-emerald-100 text-emerald-700"
          >
            <UserPlus className="size-3" aria-hidden />
            Acepta nuevos pacientes
          </Badge>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div>
          <h3 className="text-base font-semibold leading-tight text-slate-900">
            {fullName}
          </h3>
          <p className="text-sm text-slate-600">{specialty}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1">
            <MapPin className="size-3.5" aria-hidden />
            {city}
          </span>
          <Badge variant="secondary">{modality}</Badge>
        </div>

        <div className="flex items-center gap-1.5 text-sm text-slate-700">
          <Banknote className="size-4 text-slate-400" aria-hidden />
          <span className="font-semibold">{sessionPrice} €</span>
          <span className="text-xs text-slate-500">/ sesión</span>
        </div>

        <div className="flex flex-wrap gap-1">
          {availability.map((day) => (
            <Badge key={day} variant="outline">
              {day.slice(0, 3)}
            </Badge>
          ))}
        </div>

        <div className="mt-auto flex gap-2 pt-2">
          <a
            href={`tel:${phone}`}
            className="flex flex-1 items-center justify-center gap-1 rounded-lg border border-slate-200 px-2 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            <Phone className="size-3.5" aria-hidden />
            Llamar
          </a>
          <a
            href={`mailto:${email}`}
            className="flex flex-1 items-center justify-center gap-1 rounded-lg border border-slate-200 px-2 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            <Mail className="size-3.5" aria-hidden />
            Email
          </a>
        </div>
      </div>
    </Card>
  )
}

export default TherapistCard

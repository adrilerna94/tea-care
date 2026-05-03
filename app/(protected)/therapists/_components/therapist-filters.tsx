'use client'

import {
  FormSelect,
  FormSelectContent,
  FormSelectItem,
  FormSelectTrigger,
  FormSelectValue,
} from '@/components/ui/select'
import { CITIES, MODALITIES } from '../_lib/constants'
import { useTherapistFilters } from '../hooks/use-therapist-filters'
import type { TherapistModality } from '../types'
import { TherapistLocateButton } from './therapist-locate-button'

const ALL = '__all__'

export function TherapistFilters() {
  const { city, modality, setCity, setModality, isPending } = useTherapistFilters()

  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="flex items-center gap-2">
        <FormSelect
          value={city ?? ALL}
          onValueChange={(value) => setCity(value === ALL ? undefined : value)}
          disabled={isPending}
        >
          <FormSelectTrigger
            aria-label="Filtrar por ciudad"
            className="w-[180px] md:w-[200px]"
          >
            <FormSelectValue placeholder="Ciudad" />
          </FormSelectTrigger>
          <FormSelectContent>
            <FormSelectItem value={ALL}>Todas las ciudades</FormSelectItem>
            {CITIES.map((c) => (
              <FormSelectItem key={c} value={c}>
                {c}
              </FormSelectItem>
            ))}
          </FormSelectContent>
        </FormSelect>
        <TherapistLocateButton />
      </div>

      <FormSelect
        value={modality ?? ALL}
        onValueChange={(value) =>
          setModality(value === ALL ? undefined : (value as TherapistModality))
        }
        disabled={isPending}
      >
        <FormSelectTrigger
          aria-label="Filtrar por modalidad"
          className="w-[160px] md:w-[180px]"
        >
          <FormSelectValue placeholder="Modalidad" />
        </FormSelectTrigger>
        <FormSelectContent>
          <FormSelectItem value={ALL}>Todas las modalidades</FormSelectItem>
          {MODALITIES.map((m) => (
            <FormSelectItem key={m} value={m}>
              {m}
            </FormSelectItem>
          ))}
        </FormSelectContent>
      </FormSelect>
    </div>
  )
}

export default TherapistFilters

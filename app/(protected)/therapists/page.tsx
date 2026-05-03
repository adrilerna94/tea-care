import { CITIES, DEFAULT_PAGE_SIZE, MAP_PAGE_SIZE, MODALITIES } from './_lib/constants'
import { readFavorites } from './_lib/favorites'
import { getTherapists } from './data'
import type { TherapistModality, TherapistView } from './types'
import { TherapistDirectoryHeader } from './_components/therapist-directory-header'
import { TherapistDirectoryShell } from './_components/therapist-directory-shell'
import { TherapistDirectoryToolbar } from './_components/therapist-directory-toolbar'
import { TherapistFiltersProvider } from './_components/therapist-filters-provider'
import { TherapistGrid } from './_components/therapist-grid'
import { TherapistMap } from './_components/therapist-map'
import { TherapistPagination } from './_components/therapist-pagination'

type SearchParamsShape = {
  view?: TherapistView
  page?: string
  city?: string
  modality?: TherapistModality
}

type Props = {
  searchParams: Promise<SearchParamsShape>
}

export default async function TherapistsPage({ searchParams }: Props) {
  const sp = await searchParams

  const view: TherapistView = sp.view === 'map' ? 'map' : 'directory'
  const pageRaw = Number(sp.page ?? 1)
  const page = Number.isFinite(pageRaw) ? Math.max(1, Math.floor(pageRaw)) : 1
  const city =
    sp.city && (CITIES as readonly string[]).includes(sp.city) ? sp.city : undefined
  const modality =
    sp.modality && (MODALITIES as readonly string[]).includes(sp.modality)
      ? sp.modality
      : undefined

  const pageSize = view === 'map' ? MAP_PAGE_SIZE : DEFAULT_PAGE_SIZE

  const [data, favIds] = await Promise.all([
    getTherapists({ city, modality, page, pageSize }),
    readFavorites(),
  ])

  return (
    <TherapistDirectoryShell>
      <TherapistDirectoryHeader />
      <TherapistFiltersProvider therapists={data.therapists} favIds={favIds}>
        <TherapistDirectoryToolbar pagination={data.pagination} />
        {view === 'directory' ? (
          <>
            <TherapistGrid favIds={favIds} />
            <TherapistPagination pagination={data.pagination} />
          </>
        ) : (
          <TherapistMap therapists={data.therapists} favIds={favIds} />
        )}
      </TherapistFiltersProvider>
    </TherapistDirectoryShell>
  )
}

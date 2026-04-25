export interface Activity {
  id: number
  title: string
  category: string
  createdBy: string
  favoritesCount: number
  imageUrl?: string | null
  objective?: string
  materials?: string
  steps?: string
}

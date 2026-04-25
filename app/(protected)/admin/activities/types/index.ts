export interface Activity {
  id: number
  title: string
  category: string
  createdBy: string
  isFavorite: boolean
  imageUrl?: string | null
}

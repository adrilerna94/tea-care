export interface Category {
  id: number
  name: string
  urlImage?: string | null
}

export interface CategoryResponse {
  id: number
  name: string
  urlImage: string | null
}

export interface CreateCategoryRequest {
  name: string
  urlImage?: string | null
}

export interface UpdateCategoryRequest {
  name: string
  urlImage?: string | null
}

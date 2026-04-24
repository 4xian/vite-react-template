export interface ApiResponse<T> {
  data: T
  message: string
  success: boolean
  code: number
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

export interface ApiError {
  code: number
  message: string
  details?: Record<string, string[]>
}

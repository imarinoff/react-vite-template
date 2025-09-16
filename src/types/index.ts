// Common types used throughout the application

export interface BaseEntity {
  id: string
  createdAt: Date
  updatedAt: Date
}

export interface ApiError {
  message: string
  code?: string
  field?: string
}

export interface PaginationParams {
  page?: number
  limit?: number
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
}

export interface PaginationMeta {
  page: number
  limit: number
  total: number
  totalPages: number
  hasNext: boolean
  hasPrevious: boolean
}

export interface SelectOption {
  value: string
  label: string
  disabled?: boolean
}

export interface NotificationData {
  id: string
  title: string
  message: string
  type: 'success' | 'error' | 'warning' | 'info'
  timestamp: Date
  read?: boolean
}

export interface FileUpload {
  id: string
  name: string
  size: number
  type: string
  url?: string
  progress?: number
  status: 'pending' | 'uploading' | 'completed' | 'error'
}

// Environment variables type
export interface EnvConfig {
  API_BASE_URL: string
  GRAPHQL_ENDPOINT: string
  SENTRY_DSN?: string
  APP_NAME: string
  APP_VERSION: string
}

import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios'
import * as Sentry from '@sentry/react'

export interface ApiResponse<T = any> {
  data: T
  message?: string
  success: boolean
  errors?: string[]
}

export interface PaginatedResponse<T = any> extends ApiResponse<T[]> {
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

export interface ApiClientConfig {
  baseURL?: string
  timeout?: number
  headers?: Record<string, string>
  onRequest?: (config: AxiosRequestConfig) => AxiosRequestConfig
  onResponse?: <T>(response: AxiosResponse<T>) => AxiosResponse<T>
  onError?: (error: any) => void
}

class ApiClient {
  private client: AxiosInstance
  private config: ApiClientConfig

  constructor(config: ApiClientConfig = {}) {
    this.config = {
      baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001',
      timeout: Number(import.meta.env.VITE_API_TIMEOUT) || 10000,
      ...config,
    }

    this.client = axios.create({
      baseURL: this.config.baseURL,
      timeout: this.config.timeout,
      headers: {
        'Content-Type': 'application/json',
        ...this.config.headers,
      },
    })

    this.setupInterceptors()
  }

  private setupInterceptors() {
    // Request interceptor
    this.client.interceptors.request.use(
      (config) => {
        // Add auth token if available
        const token = this.getAuthToken()
        if (token) {
          config.headers.Authorization = `Bearer ${token}`
        }

        // Add custom request processing
        if (this.config.onRequest) {
          config = this.config.onRequest(config)
        }

        return config
      },
      (error) => {
        Sentry.captureException(error)
        return Promise.reject(error)
      }
    )

    // Response interceptor
    this.client.interceptors.response.use(
      (response) => {
        if (this.config.onResponse) {
          response = this.config.onResponse(response)
        }
        return response
      },
      (error) => {
        this.handleError(error)
        return Promise.reject(error)
      }
    )
  }

  private getAuthToken(): string | null {
    // Implement your auth token retrieval logic here
    return localStorage.getItem('auth_token')
  }

  private handleError(error: any) {
    if (this.config.onError) {
      this.config.onError(error)
    }

    // Log error to Sentry
    Sentry.captureException(error)

    // Handle common HTTP errors
    if (error.response) {
      const { status } = error.response
      
      switch (status) {
        case 401:
          // Handle unauthorized access
          this.handleUnauthorized()
          break
        case 403:
          // Handle forbidden access
          console.error('Access forbidden')
          break
        case 404:
          console.error('Resource not found')
          break
        case 500:
          console.error('Server error')
          break
        default:
          console.error(`API Error: ${status}`)
      }
    } else if (error.request) {
      console.error('Network error')
    } else {
      console.error('Request setup error')
    }
  }

  private handleUnauthorized() {
    // Clear auth token and redirect to login
    localStorage.removeItem('auth_token')
    // You can dispatch a logout action here
    window.location.href = '/login'
  }

  // HTTP Methods
  async get<T = any>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response = await this.client.get<ApiResponse<T>>(url, config)
    return response.data
  }

  async post<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response = await this.client.post<ApiResponse<T>>(url, data, config)
    return response.data
  }

  async put<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response = await this.client.put<ApiResponse<T>>(url, data, config)
    return response.data
  }

  async patch<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response = await this.client.patch<ApiResponse<T>>(url, data, config)
    return response.data
  }

  async delete<T = any>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response = await this.client.delete<ApiResponse<T>>(url, config)
    return response.data
  }

  // Upload file with progress
  async upload<T = any>(
    url: string,
    file: File,
    onProgress?: (progressEvent: any) => void
  ): Promise<ApiResponse<T>> {
    const formData = new FormData()
    formData.append('file', file)

    const response = await this.client.post<ApiResponse<T>>(url, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      onUploadProgress: onProgress,
    })

    return response.data
  }

  // Download file
  async download(url: string, filename?: string): Promise<void> {
    const response = await this.client.get(url, {
      responseType: 'blob',
    })

    const blob = new Blob([response.data])
    const downloadUrl = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = downloadUrl
    link.download = filename || 'download'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    window.URL.revokeObjectURL(downloadUrl)
  }

  // Update config
  updateConfig(newConfig: Partial<ApiClientConfig>) {
    this.config = { ...this.config, ...newConfig }
    this.client.defaults.baseURL = this.config.baseURL
    this.client.defaults.timeout = this.config.timeout
  }

  // Set auth token
  setAuthToken(token: string) {
    localStorage.setItem('auth_token', token)
    this.client.defaults.headers.Authorization = `Bearer ${token}`
  }

  // Clear auth token
  clearAuthToken() {
    localStorage.removeItem('auth_token')
    delete this.client.defaults.headers.Authorization
  }
}

// Create default client instance
export const apiClient = new ApiClient()

// Export the class for creating custom instances
export { ApiClient }

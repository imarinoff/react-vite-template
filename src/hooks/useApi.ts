import { useState, useEffect, useCallback } from 'react'
import { apiClient, ApiResponse } from '@services/api/client'
import { useAppStore } from '@stores/appStore'

interface UseApiOptions {
  immediate?: boolean
  onSuccess?: (data: any) => void
  onError?: (error: any) => void
}

interface UseApiState<T> {
  data: T | null
  loading: boolean
  error: string | null
  execute: (...args: any[]) => Promise<void>
  reset: () => void
}

export function useApi<T = any>(
  apiCall: (...args: any[]) => Promise<ApiResponse<T>>,
  options: UseApiOptions = {}
): UseApiState<T> {
  const { immediate = false, onSuccess, onError } = options
  const setError = useAppStore((state) => state.setError)

  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setLocalError] = useState<string | null>(null)

  const execute = useCallback(
    async (...args: any[]) => {
      try {
        setLoading(true)
        setLocalError(null)
        setError(null)

        const response = await apiCall(...args)
        setData(response.data)
        
        if (onSuccess) {
          onSuccess(response.data)
        }
      } catch (err: any) {
        const errorMessage = err?.response?.data?.message || err?.message || 'An error occurred'
        setLocalError(errorMessage)
        setError(errorMessage)
        
        if (onError) {
          onError(err)
        }
      } finally {
        setLoading(false)
      }
    },
    [apiCall, onSuccess, onError, setError]
  )

  const reset = useCallback(() => {
    setData(null)
    setLoading(false)
    setLocalError(null)
    setError(null)
  }, [setError])

  useEffect(() => {
    if (immediate) {
      execute()
    }
  }, [execute, immediate])

  return {
    data,
    loading,
    error,
    execute,
    reset,
  }
}

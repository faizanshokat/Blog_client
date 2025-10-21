'use client'
import { useState } from 'react'

export type FormState<T> = {
  values: T
  setValues: React.Dispatch<React.SetStateAction<T>>
  error?: string
  setError: (v?: string) => void
  success?: string
  setSuccess: (v?: string) => void
  loading: boolean
  setLoading: (v: boolean) => void
}

export function useFormState<T extends Record<string, unknown>>(initial: T): FormState<T> {
  const [values, setValues] = useState<T>(initial)
  const [error, setError] = useState<string>()
  const [success, setSuccess] = useState<string>()
  const [loading, setLoading] = useState(false)
  return { values, setValues, error, setError, success, setSuccess, loading, setLoading }
}

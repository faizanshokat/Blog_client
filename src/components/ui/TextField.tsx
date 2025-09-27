'use client'
import React from 'react'

type Props = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string
  error?: string
}

export default function TextField({ label, error, ...rest }: Props) {
  return (
    <label className="block space-y-1">
      <span className="text-sm text-gray-700">{label}</span>
      <input
        {...rest}
        className={`w-full rounded-lg border px-3 py-2 outline-none focus:ring
          ${error ? 'border-red-500 ring-red-100' : 'border-gray-300 ring-primary-100'}`}
      />
      {error && <span className="text-xs text-red-600">{error}</span>}
    </label>
  )
}

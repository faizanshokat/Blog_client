'use client'
import React from 'react'

type Props = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string
  error?: string
}

export default function TextField({ label, error, className = '', ...rest }: Props) {
  return (
    <label className="block">
      <span className="block text-sm font-semibold text-gray-900 mb-2">{label}</span>
      <input
        {...rest}
        className={`
          w-full rounded-lg border px-4 py-2.5 text-sm
          bg-white text-gray-900
          placeholder:text-gray-400
          focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
          disabled:opacity-50 disabled:cursor-not-allowed
          transition-all duration-200
          ${error ? 'border-red-500' : 'border-gray-300'}
          ${className}
        `}
      />
      {error && <span className="text-xs text-red-600 mt-1 block">{error}</span>}
    </label>
  )
}

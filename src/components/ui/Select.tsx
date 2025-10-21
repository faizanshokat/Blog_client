'use client'
import React from 'react'

type Props = Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'onChange'> & {
  label: string
  error?: string
  options: Array<{ value: string; label: string }>
  onChange?: (value: string) => void
}

export function Select({ label, error, options, className = '', onChange, ...rest }: Props) {
  return (
    <label className="block space-y-1">
      <span className="text-sm font-medium text-gray-700">{label}</span>
      <div className="relative">
        <select
          {...rest}
          onChange={(e) => {
            // Extract value from event and pass only the value
            if (onChange) {
              onChange(e.target.value);
            }
          }}
          className={`
            w-full rounded-lg border px-3 py-2 pr-10
            transition-all duration-200
            bg-white text-gray-900
            focus:outline-none focus:ring-2 focus:ring-offset-0
            disabled:opacity-50 disabled:cursor-not-allowed
            appearance-none cursor-pointer
            ${error 
              ? 'border-red-500 focus:ring-red-500/20' 
              : 'border-gray-300 focus:ring-blue-500/20 focus:border-blue-500'
            }
            ${className}
          `}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
      {error && <span className="text-xs text-red-600 font-medium">{error}</span>}
    </label>
  )
}

export default Select

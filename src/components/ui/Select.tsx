'use client'
import React from 'react'

type Props = Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'onChange'> & {
  label?: string
  error?: string
  options: Array<{ value: string; label: string }>
  onChange?: (value: string) => void
}

export function Select({ label, error, options, className = '', onChange, ...rest }: Props) {
  return (
    <label className="block space-y-2">
      {label && <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{label}</span>}
      <div className="relative">
        <select
          {...rest}
          onChange={(e) => {
            if (onChange) {
              onChange(e.target.value);
            }
          }}
          className={`
            w-full rounded-xl border-2 px-4 py-3.5 pr-12 text-base
            transition-all duration-200 shadow-sm
            bg-white dark:bg-gray-800 text-gray-900 dark:text-white
            focus:outline-none focus:ring-2 focus:ring-offset-0
            disabled:opacity-50 disabled:cursor-not-allowed
            appearance-none cursor-pointer
            ${error 
              ? 'border-red-500 dark:border-red-400 focus:ring-red-500/20 dark:focus:ring-red-400/20' 
              : 'border-gray-300 dark:border-gray-600 focus:ring-blue-500/20 dark:focus:ring-blue-400/20 focus:border-blue-500 dark:focus:border-blue-400'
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
        <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2">
          <svg className="w-5 h-5 text-gray-500 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
      {error && (
        <span className="text-sm text-red-600 dark:text-red-400 font-medium flex items-center gap-1">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          {error}
        </span>
      )}
    </label>
  )
}

export default Select

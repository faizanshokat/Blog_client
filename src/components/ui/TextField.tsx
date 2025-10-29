'use client'
import React from 'react'

type Props = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string
  error?: string
}

export default function TextField({ label, error, className = '', ...rest }: Props) {
  return (
    <label className="block">
      {label && <span className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">{label}</span>}
      <input
        {...rest}
        className={`
          w-full rounded-xl border-2 px-4 py-3.5 text-base
          bg-white dark:bg-gray-800 text-gray-900 dark:text-white
          placeholder:text-gray-400 dark:placeholder:gray-500
          focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-blue-500 dark:focus:border-blue-400
          disabled:opacity-50 disabled:cursor-not-allowed
          transition-all duration-200 shadow-sm
          ${error ? 'border-red-500 dark:border-red-400' : 'border-gray-300 dark:border-gray-600'}
          ${className}
        `}
      />
      {error && (
        <span className="text-sm text-red-600 dark:text-red-400 mt-2 flex items-center gap-1">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          {error}
        </span>
      )}
    </label>
  )
}

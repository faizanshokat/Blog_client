'use client'
import React from 'react'

type Props = React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string
  error?: string
}

export default function TextArea({ label, error, className = '', ...rest }: Props) {
  return (
    <label className="block space-y-2">
      {label && <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{label}</span>}
      <textarea
        {...rest}
        className={`
          w-full rounded-xl border-2 px-4 py-3.5 text-base
          transition-all duration-200 shadow-sm
          bg-white dark:bg-gray-800 text-gray-900 dark:text-white
          placeholder:text-gray-400 dark:placeholder:text-gray-500
          focus:outline-none focus:ring-2 focus:ring-offset-0
          disabled:opacity-50 disabled:cursor-not-allowed
          resize-vertical min-h-[100px]
          ${error ? 'border-red-500 dark:border-red-400 focus:ring-red-500/20 dark:focus:ring-red-400/20' : 'border-gray-300 dark:border-gray-600 focus:ring-blue-500/20 dark:focus:ring-blue-400/20 focus:border-blue-500 dark:focus:border-blue-400'}
          ${className}
        `}
      />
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

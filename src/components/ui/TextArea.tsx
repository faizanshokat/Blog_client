'use client'
import React from 'react'

type Props = React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string
  error?: string
}

export default function TextArea({ label, error, className = '', ...rest }: Props) {
  return (
    <label className="block space-y-1">
      <span className="text-sm font-medium text-gray-700">{label}</span>
      <textarea
        {...rest}
        className={`
          w-full rounded-lg border px-3 py-2 
          transition-all duration-200
          bg-white text-gray-900
          placeholder:text-gray-400
          focus:outline-none focus:ring-2 focus:ring-offset-0
          disabled:opacity-50 disabled:cursor-not-allowed
          resize-vertical min-h-[100px]
          ${error ? 'border-red-500 focus:ring-red-500/20' : 'border-gray-300 focus:ring-blue-500/20 focus:border-blue-500'}
          ${className}
        `}
      />
      {error && <span className="text-xs text-red-600 font-medium">{error}</span>}
    </label>
  )
}

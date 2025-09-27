'use client'
import React, { useState } from 'react'

type Props = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string
  error?: string
}

export default function PasswordField({ label, error, ...rest }: Props) {
  const [show, setShow] = useState(false)
  return (
    <label className="block space-y-1">
      <span className="text-sm text-gray-700">{label}</span>
      <div className="relative">
        <input
          {...rest}
          type={show ? 'text' : 'password'}
          className={`w-full rounded-lg border px-3 py-2 pr-10 outline-none focus:ring
            ${error ? 'border-red-500 ring-red-100' : 'border-gray-300 ring-primary-100'}`}
        />
        <button
          type="button"
          onClick={() => setShow(s => !s)}
          className="absolute right-2 top-1/2 -translate-y-1/2 text-sm text-gray-500"
        >
          {show ? 'Hide' : 'Show'}
        </button>
      </div>
      {error && <span className="text-xs text-red-600">{error}</span>}
    </label>
  )
}

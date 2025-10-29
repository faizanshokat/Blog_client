'use client'
type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { loading?: boolean }
export default function SubmitButton({ loading, children, ...rest }: Props) {
  return (
    <button
      {...rest}
      disabled={loading || rest.disabled}
      className="w-full rounded px-4 py-3.5 text-white font-semibold bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-md hover:shadow-lg"
    >
      {loading ? 'Please wait...' : children}
    </button>
  )
}

'use client'
type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { loading?: boolean }
export default function SubmitButton({ loading, children, ...rest }: Props) {
  return (
    <button
      {...rest}
      disabled={loading || rest.disabled}
      className={`w-full rounded-lg bg-black px-4 py-2 font-medium text-white
        disabled:opacity-60 disabled:cursor-not-allowed`}
    >
      {loading ? 'Please wait…' : children}
    </button>
  )
}

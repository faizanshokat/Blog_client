export function FormError({ message }: { message?: string }) {
  if (!message) return null
  return <p className="rounded-md bg-red-50 p-2 text-sm text-red-700">{message}</p>
}
export function FormSuccess({ message }: { message?: string }) {
  if (!message) return null
  return <p className="rounded-md bg-green-50 p-2 text-sm text-green-700">{message}</p>
}

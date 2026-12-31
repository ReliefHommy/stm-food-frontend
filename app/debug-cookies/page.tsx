// app/debug-cookies/page.tsx
// Dev-only: shows cookie values, so it must never be reachable in production.
import { cookies } from 'next/headers'
import { notFound } from 'next/navigation'

export default async function DebugCookies() {
  if (process.env.NODE_ENV !== 'development') notFound()

  const cookieStore = await cookies()
  const all = cookieStore.getAll().map(
    c => `${c.name}=${c.value.slice(0, 12)}…`
  )

  return (
    <pre className="p-4">
      {JSON.stringify(all, null, 2)}
    </pre>
  )
}

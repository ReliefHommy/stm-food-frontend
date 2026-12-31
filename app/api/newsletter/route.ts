// app/api/newsletter/route.ts
import { NextResponse } from 'next/server'

const API_URL =
  process.env.NEXT_PUBLIC_API_BASE?.replace(/\/+$/, '') ||
  'https://api.somtammarket.com'

export async function POST(req: Request) {
  let email: unknown
  try {
    ;({ email } = await req.json())
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }

  if (typeof email !== 'string' || !email.trim()) {
    return NextResponse.json({ error: 'Email is required' }, { status: 400 })
  }

  // Pass the visitor's IP through so the backend rate-limits per visitor,
  // not per Next.js server.
  const forwardedFor = req.headers.get('x-forwarded-for')

  try {
    const res = await fetch(`${API_URL}/api/food/newsletter/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        ...(forwardedFor ? { 'X-Forwarded-For': forwardedFor } : {}),
      },
      body: JSON.stringify({ email: email.trim() }),
      cache: 'no-store',
    })

    if (res.ok) {
      return NextResponse.json({ ok: true }, { status: 201 })
    }
    if (res.status === 400) {
      return NextResponse.json({ error: 'Enter a valid email address.' }, { status: 400 })
    }
    if (res.status === 429) {
      return NextResponse.json(
        { error: 'Too many attempts. Please try again later.' },
        { status: 429 }
      )
    }
    return NextResponse.json({ error: 'Signup failed. Please try again.' }, { status: 502 })
  } catch {
    return NextResponse.json({ error: 'Signup failed. Please try again.' }, { status: 502 })
  }
}

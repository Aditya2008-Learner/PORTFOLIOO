import { NextRequest, NextResponse } from 'next/server'
import { validateContactForm } from '@/lib/validation'

// Simple in-memory rate limiter (not suitable for large-scale production, 
// but effective for a portfolio site)
const rateLimitMap = new Map<string, { count: number; lastReset: number }>()

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const limit = rateLimitMap.get(ip)

  if (!limit || now - limit.lastReset > 60000) {
    rateLimitMap.set(ip, { count: 1, lastReset: now })
    return false
  }

  if (limit.count >= 5) { // 5 requests per minute
    return true
  }

  limit.count++
  return false
}

export async function POST(request: NextRequest) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0] || 'anonymous'
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { success: false, error: 'Too many requests' },
      { status: 429, headers: { 'Retry-After': '60' } }
    )
  }

  // CSRF check: verify origin/referer or custom header
  const origin = request.headers.get('origin')
  const host = request.headers.get('host')
  if (origin && host && !origin.includes(host)) {
    return NextResponse.json(
      { success: false, error: 'Invalid origin' },
      { status: 403 }
    )
  }

  try {
    const body = await request.json()

    const { valid, error } = validateContactForm({
      name: body.name || '',
      email: body.email || '',
      subject: body.subject || '',
      message: body.message || '',
    })
    if (!valid) {
      return NextResponse.json(
        { success: false, error: error || 'Validation failed' },
        { status: 400 }
      )
    }

    const formspreeEndpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT
    if (!formspreeEndpoint) {
      return NextResponse.json(
        { success: false, error: 'Contact form unavailable - service not configured' },
        { status: 503 }
      )
    }

    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 10000)

    try {
      const response = await fetch(formspreeEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: body.name.trim(),
          email: body.email.trim(),
          subject: body.subject.trim(),
          message: body.message.trim(),
        }),
        signal: controller.signal,
      })

      clearTimeout(timeoutId)

      if (!response.ok) {
        const errorText = await response.text()
        console.error('Formspree response error:', response.status, errorText)
        return NextResponse.json(
          { success: false, error: 'Failed to deliver message' },
          { status: 502 }
        )
      }

      return NextResponse.json(
        { success: true, message: 'Message delivered successfully' },
        { status: 200 }
      )
    } catch (fetchError) {
      clearTimeout(timeoutId)
      if (fetchError instanceof DOMException && fetchError.name === 'AbortError') {
        return NextResponse.json(
          { success: false, error: 'Request timeout - please try again' },
          { status: 504 }
        )
      }
      throw fetchError
    }
  } catch (error) {
    console.error('Contact API error:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function OPTIONS() {
  return new Response(null, { status: 204 })
}
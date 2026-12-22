import { NextRequest, NextResponse } from 'next/server'
import { validateContactForm } from '@/lib/validation'

export async function POST(request: NextRequest) {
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
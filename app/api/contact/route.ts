import { NextRequest, NextResponse } from 'next/server'

const MAX_LENGTHS = {
  name: 100,
  email: 254,
  subject: 200,
  message: 2000,
}

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

interface ContactData {
  name: string
  email: string
  subject: string
  message: string
}

function validateEmail(email: string): boolean {
  return emailRegex.test(email) && email.length <= MAX_LENGTHS.email
}

function validateContactData(data: ContactData): { valid: boolean; error?: string } {
  if (!data || typeof data !== 'object') {
    return { valid: false, error: 'Invalid request body' }
  }

  const { name, email, subject, message } = data

  if (!name || typeof name !== 'string' || name.trim().length === 0) {
    return { valid: false, error: 'Name is required' }
  }

  if (!email || typeof email !== 'string' || email.trim().length === 0) {
    return { valid: false, error: 'Email is required' }
  }

  if (!subject || typeof subject !== 'string' || subject.trim().length === 0) {
    return { valid: false, error: 'Subject is required' }
  }

  if (!message || typeof message !== 'string' || message.trim().length === 0) {
    return { valid: false, error: 'Message is required' }
  }

  if (name.length > MAX_LENGTHS.name) {
    return { valid: false, error: `Name must be less than ${MAX_LENGTHS.name} characters` }
  }

  if (email.length > MAX_LENGTHS.email) {
    return { valid: false, error: `Email must be less than ${MAX_LENGTHS.email} characters` }
  }

  if (subject.length > MAX_LENGTHS.subject) {
    return { valid: false, error: `Subject must be less than ${MAX_LENGTHS.subject} characters` }
  }

  if (message.length > MAX_LENGTHS.message) {
    return { valid: false, error: `Message must be less than ${MAX_LENGTHS.message} characters` }
  }

  if (!validateEmail(email.trim())) {
    return { valid: false, error: 'Invalid email format' }
  }

  return { valid: true }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const { valid, error } = validateContactData(body)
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
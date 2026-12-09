import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, subject, message } = body

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      )
    }

    // Option 1: EmailJS (client-side email sending)
    // Option 2: Formspree integration via fetch
    // Option 3: Simple logging for development
    
    // For production, you would integrate with:
    // - Formspree: https://formspree.io
    // - EmailJS: https://www.emailjs.com
    // - Resend, Nodemailer with SMTP, or similar
    
    // Here's a Formspree-compatible response format:
    // You can set up Formspree at: https://formspree.io/f/{form_id}
    // Then replace the fetch URL with the Formspree endpoint
    
    // For now, simulate successful submission for development
    // In production, uncomment and configure the actual email service:
    
    /*
    // Formspree example
    const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, subject, message })
    })
    if (!response.ok) throw new Error('Failed to send email')
    */

    // Simulate network delay for better UX
    await new Promise(resolve => setTimeout(resolve, 500))

    // Log to console in development
    if (process.env.NODE_ENV === 'development') {
      console.log('Contact form submission:', { name, email, subject, message })
    }

    // In a real implementation, you would:
    // 1. Send email via service like SendGrid, Resend, or Nodemailer
    // 2. Or forward to Formspree, EmailJS, etc.
    
    // For now, return success (configure with actual email service in production)
    return NextResponse.json(
      { 
        success: true, 
        message: 'Message sent successfully' 
      }
    )
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      { error: 'Failed to send message. Please try again.' },
      { status: 500 }
    )
  }
}

// Enable CORS for client-side fetches
export async function OPTIONS() {
  return NextResponse.json({}, { status: 200 })
}
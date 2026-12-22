/**
 * Shared validation logic for contact form
 * Used by both client-side (ContactForm.tsx) and server-side (app/api/contact/route.ts)
 */

export const MAX_LENGTHS = {
  name: 100,
  email: 254,
  subject: 200,
  message: 2000,
}

export const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export interface ContactFormData {
  name: string
  email: string
  subject: string
  message: string
}

export interface ValidationErrors {
  name: string
  email: string
  subject: string
  message: string
}

export function validateEmail(email: string): boolean {
  return emailRegex.test(email) && email.length <= MAX_LENGTHS.email
}

export function validateField(name: keyof ContactFormData, value: string): string {
  if (!value.trim()) {
    return `${name} is required`
  }
  if (value.length > MAX_LENGTHS[name]) {
    return `${name} must be less than ${MAX_LENGTHS[name]} characters`
  }
  if (name === 'email' && !validateEmail(value)) {
    return 'Please enter a valid email address'
  }
  return ''
}

export function validateContactForm(data: ContactFormData): { valid: boolean; error?: string } {
  for (const key of Object.keys(data) as (keyof ContactFormData)[]) {
    const err = validateField(key, data[key])
    if (err) {
      return { valid: false, error: err }
    }
  }
  return { valid: true }
}
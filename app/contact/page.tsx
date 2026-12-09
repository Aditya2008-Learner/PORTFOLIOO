import ContactForm from '@/components/contact/ContactForm'

export const metadata = {
  title: 'Contact',
  description: 'Get in touch with Aditya',
}

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-obsidian text-off-white">
      <ContactForm />
    </div>
  )
}
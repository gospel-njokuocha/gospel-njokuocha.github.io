import { useState } from 'react'
import { CheckCircle2, Linkedin, Mail, MapPin, Send, User } from 'lucide-react'
import { FORM_ENDPOINT, SITE } from '../config'
import SectionHeading from './SectionHeading'

const EMPTY = { name: '', email: '', message: '', website: '' } // `website` is a honeypot

export default function Contact() {
  const [form, setForm] = useState(EMPTY)
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const onSubmit = async (e) => {
    e.preventDefault()
    if (form.website) return // bot

    if (!FORM_ENDPOINT) {
      // Fallback: open the visitor's email app with the message pre-filled.
      const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`)
      const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`)
      window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`
      setStatus('sent')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name: form.name, email: form.email, message: form.message }),
      })
      if (!res.ok) throw new Error('Request failed')
      setStatus('sent')
      setForm(EMPTY)
    } catch {
      setStatus('error')
    }
  }

  const input =
    'w-full rounded-lg border border-white/15 bg-ink px-4 py-3 text-white placeholder:text-slate-500 focus:border-neon focus:outline-none'

  return (
    <section id="contact" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="contact --open"
          title="Let's connect"
          subtitle="I'm looking for an entry-level cybersecurity or SOC Analyst opportunity. Send me a message and I'll get back to you."
        />

        <div className="grid gap-8 lg:grid-cols-5">
          <div className="space-y-4 lg:col-span-2">
            <div className="card space-y-4 p-6">
              <p className="flex items-center gap-3 text-slate-200">
                <User size={18} className="text-electric" aria-hidden="true" /> {SITE.name}
              </p>
              <p className="flex items-center gap-3 text-slate-200">
                <Mail size={18} className="text-electric" aria-hidden="true" />
                <a href={`mailto:${SITE.email}`} className="break-all hover:text-neon">
                  {SITE.email}
                </a>
              </p>
              <p className="flex items-center gap-3 text-slate-200">
                <MapPin size={18} className="text-electric" aria-hidden="true" /> {SITE.location}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={`mailto:${SITE.email}`} className="btn btn-primary">
                <Mail size={18} aria-hidden="true" /> Email Me
              </a>
              <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                <Linkedin size={18} aria-hidden="true" /> LinkedIn
              </a>
            </div>
          </div>

          <form onSubmit={onSubmit} className="card space-y-5 p-6 lg:col-span-3" noValidate={false}>
            <div>
              <label htmlFor="name" className="mb-2 block text-sm text-slate-300">
                Name
              </label>
              <input id="name" name="name" required autoComplete="name" value={form.name} onChange={update} className={input} placeholder="Your name" />
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block text-sm text-slate-300">
                Email
              </label>
              <input id="email" name="email" type="email" required autoComplete="email" value={form.email} onChange={update} className={input} placeholder="you@company.com" />
            </div>
            <div>
              <label htmlFor="message" className="mb-2 block text-sm text-slate-300">
                Message
              </label>
              <textarea id="message" name="message" required rows={5} value={form.message} onChange={update} className={input} placeholder="How can I help?" />
            </div>

            {/* Honeypot: hidden from humans and assistive tech */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input id="website" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={update} />
            </div>

            <button type="submit" disabled={status === 'sending'} className="btn btn-primary w-full sm:w-auto">
              <Send size={18} aria-hidden="true" />
              {status === 'sending' ? 'Sending…' : 'Send Message'}
            </button>

            <p role="status" aria-live="polite" className="min-h-[1.25rem] text-sm">
              {status === 'sent' && (
                <span className="flex items-center gap-2 text-neon">
                  <CheckCircle2 size={16} aria-hidden="true" />
                  {FORM_ENDPOINT ? 'Thank you! Your message has been sent.' : 'Your email app should open with the message ready to send.'}
                </span>
              )}
              {status === 'error' && (
                <span className="text-red-400">
                  Something went wrong. Please email me directly at {SITE.email}.
                </span>
              )}
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}

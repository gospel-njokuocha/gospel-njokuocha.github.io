import { useState } from 'react'
import {
  CheckCircle2,
  Linkedin,
  Mail,
  MapPin,
  Send,
  User,
  MessageCircle,
  ArrowUpRight,
} from 'lucide-react'
import { FORM_ENDPOINT, SITE } from '../config'
import SectionHeading from './SectionHeading'

const WHATSAPP_NUMBER = '2348171478874'
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  'Hello Gospel, I visited your cybersecurity portfolio and would like to connect.'
)}`

const EMPTY = { name: '', email: '', message: '', website: '' }

export default function Contact() {
  const [form, setForm] = useState(EMPTY)
  const [status, setStatus] = useState('idle')

  const update = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const onSubmit = async (e) => {
    e.preventDefault()
    if (form.website) return

    if (!FORM_ENDPOINT) {
      const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`)
      const body = encodeURIComponent(
        `${form.message}\n\nFrom: ${form.name} (${form.email})`
      )
      window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`
      setStatus('sent')
      return
    }

    setStatus('sending')

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
        }),
      })

      if (!res.ok) throw new Error('Request failed')

      setStatus('sent')
      setForm(EMPTY)
    } catch {
      setStatus('error')
    }
  }

  const input =
    'w-full rounded-xl border border-white/10 bg-ink/80 px-4 py-3.5 text-white placeholder:text-slate-500 transition focus:border-neon focus:outline-none focus:ring-1 focus:ring-neon/30'

  return (
    <section id="contact" className="section relative overflow-hidden">
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-electric/10 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-neon/10 blur-[100px]" />

      <div className="container-x relative">
        <SectionHeading
          eyebrow="contact --open"
          title="Let's connect"
          subtitle="Have an opportunity, collaboration or cybersecurity project in mind? I'd be happy to hear from you."
        />

        <div className="grid gap-8 lg:grid-cols-5">
          {/* Contact information */}
          <div className="space-y-5 lg:col-span-2">
            <div className="card relative overflow-hidden p-6">
              <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-neon/10 blur-3xl" />

              <div className="relative">
                <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-neon/20 bg-neon/5 px-3 py-1.5 font-mono text-xs text-neon">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-neon" />
                  OPEN TO OPPORTUNITIES
                </span>

                <h3 className="mb-2 font-display text-xl font-bold text-white">
                  Get in touch
                </h3>

                <p className="mb-6 text-sm leading-6 text-slate-400">
                  I'm open to entry-level cybersecurity roles, SOC Analyst
                  opportunities, internships and professional connections.
                </p>

                <div className="space-y-5">
                  <div className="flex items-center gap-4">
                    <span className="rounded-xl bg-electric/10 p-3 text-electric">
                      <User size={20} />
                    </span>
                    <div>
                      <p className="text-xs text-muted">Name</p>
                      <p className="text-sm font-medium text-white">
                        {SITE.name}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="rounded-xl bg-electric/10 p-3 text-electric">
                      <Mail size={20} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs text-muted">Email address</p>
                      <a
                        href={`mailto:${SITE.email}`}
                        className="break-all text-sm text-white transition hover:text-neon"
                      >
                        {SITE.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="rounded-xl bg-electric/10 p-3 text-electric">
                      <MessageCircle size={20} />
                    </span>
                    <div>
                      <p className="text-xs text-muted">WhatsApp</p>
                      <a
                        href={WHATSAPP_LINK}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-white transition hover:text-neon"
                      >
                        +234 817 147 8874
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="rounded-xl bg-electric/10 p-3 text-electric">
                      <MapPin size={20} />
                    </span>
                    <div>
                      <p className="text-xs text-muted">Location</p>
                      <p className="text-sm text-white">{SITE.location}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact buttons */}
            <div className="grid grid-cols-2 gap-3">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center gap-2 rounded-xl border border-neon/30 bg-neon/10 px-4 py-4 text-sm font-semibold text-neon transition hover:-translate-y-1 hover:bg-neon/20"
              >
                <MessageCircle size={19} />
                WhatsApp
                <ArrowUpRight
                  size={15}
                  className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>

              <a
                href={SITE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-4 text-sm font-semibold text-white transition hover:-translate-y-1 hover:border-electric/40 hover:bg-electric/10"
              >
                <Linkedin size={19} />
                LinkedIn
                <ArrowUpRight
                  size={15}
                  className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>
            </div>
          </div>

          {/* Contact form */}
          <form
            onSubmit={onSubmit}
            className="card space-y-5 border border-white/10 p-6 sm:p-8 lg:col-span-3"
          >
            <div className="mb-2">
              <span className="font-mono text-xs uppercase tracking-widest text-neon">
                // send_a_message
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold text-white">
                Send me a message
              </h3>
              <p className="mt-2 text-sm text-slate-400">
                Fill in the details below and I'll get back to you.
              </p>
            </div>

            <div>
              <label htmlFor="name" className="mb-2 block text-sm text-slate-300">
                Your name
              </label>
              <input
                id="name"
                name="name"
                required
                autoComplete="name"
                value={form.name}
                onChange={update}
                className={input}
                placeholder="Enter your name"
              />
            </div>

            <div>
              <label htmlFor="email" className="mb-2 block text-sm text-slate-300">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                value={form.email}
                onChange={update}
                className={input}
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label htmlFor="message" className="mb-2 block text-sm text-slate-300">
                Your message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={6}
                value={form.message}
                onChange={update}
                className={`${input} resize-y`}
                placeholder="Write your message here..."
              />
            </div>

            {/* Hidden spam protection field */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input
                id="website"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={update}
              />
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="btn btn-primary flex w-full items-center justify-center gap-2 py-4 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Send size={18} />
              {status === 'sending' ? 'Sending message...' : 'Send Message'}
            </button>

            <p
              role="status"
              aria-live="polite"
              className="min-h-[1.25rem] text-sm"
            >
              {status === 'sent' && (
                <span className="flex items-center gap-2 text-neon">
                  <CheckCircle2 size={16} />
                  {FORM_ENDPOINT
                    ? 'Thank you! Your message has been sent.'
                    : 'Your email app should open with your message ready to send.'}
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

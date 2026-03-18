'use client'

import { useState, useEffect } from 'react'
import { Phone, Facebook, Clock, ChevronDown, ChevronUp } from 'lucide-react'
import Button from '@/components/ui/Button'
import SectionLabel from '@/components/ui/SectionLabel'
import ScrollReveal from '@/components/ui/ScrollReveal'
import { BUSINESS, HOURS, FAQ } from '@/lib/constants'

// Service options for the select dropdown
const SERVICE_OPTIONS = [
  { value: '',          label: 'Select a service…' },
  { value: 'removal',   label: 'Tree Removal' },
  { value: 'pruning',   label: 'Pruning' },
  { value: 'tree-care', label: 'Tree Care / Root Health' },
  { value: 'cabling',   label: 'Tree Cabling' },
  { value: 'specialty', label: 'Specialty / Log Milling' },
  { value: 'consult',   label: 'Not Sure — Need a Consultation' },
]

type FormStatus = 'idle' | 'submitting' | 'success' | 'error'

export default function ContactPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [status,  setStatus]  = useState<FormStatus>('idle')
  const [formData, setFormData] = useState({
    name:      '',
    phone:     '',
    email:     '',
    service:   '',
    message:   '',
    preferred: 'either',
  })

  // Pre-select service from URL query param (?service=removal)
  useEffect(() => {
    if (typeof window === 'undefined') return
    const params  = new URLSearchParams(window.location.search)
    const service = params.get('service')
    if (service) {
      const match = SERVICE_OPTIONS.find(o => o.value === service)
      if (match) setFormData(prev => ({ ...prev, service }))
    }
  }, [])

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('submitting')

    try {
      const res = await fetch('/api/contact', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(formData),
      })
      if (res.ok) {
        setStatus('success')
        setFormData({ name: '', phone: '', email: '', service: '', message: '', preferred: 'either' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      {/* ── Page Hero ──────────────────────────────────────────────────────
          Solid dark header — no background image needed on Contact page.
      ─────────────────────────────────────────────────────────────────── */}
      <section className="bg-forest-deep pt-28 pb-12 md:pt-32 md:pb-16">
        <div className="container-content">
          <p className="label-caps text-[11px] text-forest-muted mb-3">Reach Out</p>
          <h1 className="font-display text-display-xl text-white text-balance max-w-[520px]">
            Get in Touch
          </h1>
          <p className="mt-4 text-base text-white/60 leading-relaxed max-w-[480px]">
            Call, email, or fill out the form — Travis will follow up to schedule an appointment.
          </p>
          <div className="mt-8 h-px w-16 bg-forest" />
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          SECTION 2 — CONTACT SPLIT LAYOUT
      ══════════════════════════════════════════════════════════════════ */}
      <section className="bg-white section-py-lg">
        <div className="container-content">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-12 lg:gap-20">

            {/* ── Left: contact details ─────────────────────────────────── */}
            <ScrollReveal>
              <div className="space-y-8">

                {/* Phone */}
                <div>
                  <SectionLabel>Phone</SectionLabel>
                  <a
                    href={BUSINESS.phoneHref}
                    className="group mt-2 block font-display text-[1.6rem] font-semibold
                               text-stone-dark hover:text-forest transition-colors duration-200"
                  >
                    {BUSINESS.phone}
                  </a>
                  <p className="mt-1 text-sm text-stone">Call or text to schedule</p>
                </div>

                <div className="h-px bg-stone-mid" />

                {/* Email */}
                <div>
                  <SectionLabel>Email</SectionLabel>
                  <a
                    href={BUSINESS.emailHref}
                    className="group mt-2 block font-sans text-base font-medium
                               text-stone-dark hover:text-forest transition-colors duration-200 break-all"
                  >
                    {BUSINESS.email}
                  </a>
                  <p className="mt-1 text-sm text-stone">We respond promptly</p>
                </div>

                <div className="h-px bg-stone-mid" />

                {/* Hours */}
                <div>
                  <SectionLabel className="flex items-center gap-1.5">
                    <Clock size={11} />
                    Hours
                  </SectionLabel>
                  <div className="mt-3 space-y-2.5">
                    {HOURS.map(({ days, hours }) => (
                      <div key={days} className="flex justify-between items-baseline gap-4">
                        <span className="font-sans text-sm text-stone whitespace-nowrap">{days}</span>
                        <div className="flex-1 border-b border-dashed border-stone-mid self-center mx-2" />
                        <span className={`font-sans text-sm font-medium whitespace-nowrap ${
                          hours === 'Closed' ? 'text-stone/40' : 'text-stone-dark'
                        }`}>
                          {hours}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="h-px bg-stone-mid" />

                {/* Social */}
                <div>
                  <SectionLabel>Follow Us</SectionLabel>
                  <a
                    href={BUSINESS.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-2 text-sm font-medium
                               text-stone-dark hover:text-forest transition-colors duration-200"
                  >
                    <Facebook size={16} strokeWidth={2} className="text-forest" />
                    Payton Tree Service on Facebook
                  </a>
                </div>

                <div className="h-px bg-stone-mid" />

                {/* License */}
                <div>
                  <p className="label-caps text-[10px] text-stone">License & Certification</p>
                  <p className="mt-2 font-sans text-sm text-stone-dark">
                    {BUSINESS.cert} · Lic. {BUSINESS.license}
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* ── Right: booking form ───────────────────────────────────── */}
            <ScrollReveal delay={120}>
              <div className="bg-stone-warm rounded-sm p-7 md:p-9 border border-stone-mid">
                <h2 className="font-display text-display-md text-stone-dark">
                  Request an Appointment
                </h2>
                <p className="mt-2 text-sm text-stone leading-relaxed">
                  Fill out the form and Travis will follow up to confirm a time that works.
                </p>

                {/* ── SUCCESS state ───────────────────────────────────── */}
                {status === 'success' && (
                  <div className="mt-6 rounded-sm bg-forest/10 border border-forest/20
                                  px-5 py-4 text-sm text-forest-deep">
                    <strong className="font-semibold">Message sent!</strong> Travis will be
                    in touch to confirm your appointment.
                  </div>
                )}

                {/* ── ERROR state ─────────────────────────────────────── */}
                {status === 'error' && (
                  <div className="mt-6 rounded-sm bg-red-50 border border-red-200
                                  px-5 py-4 text-sm text-red-700">
                    Something went wrong. Please call{' '}
                    <a href={BUSINESS.phoneHref} className="font-medium underline">
                      {BUSINESS.phone}
                    </a>{' '}
                    directly.
                  </div>
                )}

                {/* ── FORM ────────────────────────────────────────────── */}
                {status !== 'success' && (
                  <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>

                    {/* Name */}
                    <div>
                      <label htmlFor="name" className="block label-caps text-[10px] text-stone mb-1.5">
                        Full Name <span className="text-forest">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        className="w-full rounded-sm border border-stone-mid bg-white px-4 py-2.5
                                   text-sm text-stone-dark placeholder:text-stone/50
                                   focus:outline-none focus:ring-2 focus:ring-forest/30
                                   focus:border-forest transition-colors duration-200"
                      />
                    </div>

                    {/* Phone + Email row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="phone" className="block label-caps text-[10px] text-stone mb-1.5">
                          Phone <span className="text-forest">*</span>
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="Best number to reach you"
                          className="w-full rounded-sm border border-stone-mid bg-white px-4 py-2.5
                                     text-sm text-stone-dark placeholder:text-stone/50
                                     focus:outline-none focus:ring-2 focus:ring-forest/30
                                     focus:border-forest transition-colors duration-200"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block label-caps text-[10px] text-stone mb-1.5">
                          Email <span className="text-forest">*</span>
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="Your email address"
                          className="w-full rounded-sm border border-stone-mid bg-white px-4 py-2.5
                                     text-sm text-stone-dark placeholder:text-stone/50
                                     focus:outline-none focus:ring-2 focus:ring-forest/30
                                     focus:border-forest transition-colors duration-200"
                        />
                      </div>
                    </div>

                    {/* Service select */}
                    <div>
                      <label htmlFor="service" className="block label-caps text-[10px] text-stone mb-1.5">
                        Service Needed <span className="text-forest">*</span>
                      </label>
                      <select
                        id="service"
                        name="service"
                        required
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full rounded-sm border border-stone-mid bg-white px-4 py-2.5
                                   text-sm text-stone-dark
                                   focus:outline-none focus:ring-2 focus:ring-forest/30
                                   focus:border-forest transition-colors duration-200"
                      >
                        {SERVICE_OPTIONS.map(({ value, label }) => (
                          <option key={value} value={value} disabled={value === ''}>
                            {label}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Message */}
                    <div>
                      <label htmlFor="message" className="block label-caps text-[10px] text-stone mb-1.5">
                        Message / Details
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us about your trees — what you're seeing, what you need, or any questions you have"
                        className="w-full rounded-sm border border-stone-mid bg-white px-4 py-2.5
                                   text-sm text-stone-dark placeholder:text-stone/50
                                   focus:outline-none focus:ring-2 focus:ring-forest/30
                                   focus:border-forest transition-colors duration-200 resize-y min-h-[100px]"
                      />
                    </div>

                    {/* Preferred contact method */}
                    <div>
                      <p className="block label-caps text-[10px] text-stone mb-2.5">
                        Preferred Contact Method
                      </p>
                      <div className="flex items-center gap-5">
                        {(['phone', 'email', 'either'] as const).map(opt => (
                          <label key={opt} className="flex items-center gap-2 cursor-pointer">
                            <input
                              type="radio"
                              name="preferred"
                              value={opt}
                              checked={formData.preferred === opt}
                              onChange={handleChange}
                              className="accent-forest"
                            />
                            <span className="text-sm text-stone-dark capitalize">{opt}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* Submit */}
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      disabled={status === 'submitting'}
                      arrow={status !== 'submitting'}
                      className="w-full justify-center mt-2"
                    >
                      {status === 'submitting' ? 'Sending…' : 'Send Request'}
                    </Button>

                    <p className="text-xs text-stone/50 leading-relaxed text-center">
                      Payton Tree Service will not share your information with third parties.
                      This form is for appointment requests only.
                    </p>
                  </form>
                )}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          SECTION 3 — FAQ ACCORDION
      ══════════════════════════════════════════════════════════════════ */}
      <section className="bg-stone-warm section-py border-t border-stone-mid">
        <div className="container-content">
          <ScrollReveal>
            <div className="text-center mb-10">
              <SectionLabel>Common Questions</SectionLabel>
              <h2 className="mt-3 font-display text-display-lg text-stone-dark">
                Before You Call
              </h2>
            </div>
          </ScrollReveal>

          <div className="max-w-prose mx-auto space-y-2">
            {FAQ.map(({ q, a }, idx) => {
              const isOpen = openFaq === idx
              return (
                <ScrollReveal key={idx} delay={idx * 60}>
                  <div className="border border-stone-mid rounded-sm bg-white overflow-hidden">
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-4
                                 px-5 py-4 text-left
                                 hover:bg-stone-warm/50 transition-colors duration-200"
                      aria-expanded={isOpen}
                    >
                      <span className="font-sans text-sm font-semibold text-stone-dark">
                        {q}
                      </span>
                      {isOpen
                        ? <ChevronUp  size={16} className="text-forest shrink-0" strokeWidth={2} />
                        : <ChevronDown size={16} className="text-stone shrink-0"  strokeWidth={2} />
                      }
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 pt-1 border-t border-stone-mid">
                        <p className="text-sm text-stone leading-relaxed">{a}</p>
                      </div>
                    )}
                  </div>
                </ScrollReveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          SECTION 4 — REASSURANCE STRIP
      ══════════════════════════════════════════════════════════════════ */}
      <section className="bg-forest-deep section-py">
        <div className="container-content text-center max-w-[600px] mx-auto">
          <ScrollReveal>
            <h2 className="font-display text-display-lg text-white text-balance">
              You&rsquo;ll talk to Travis.
              <br />
              <span className="text-forest-muted">He&rsquo;ll take care of it.</span>
            </h2>
            <p className="mt-4 text-base text-white/55 leading-relaxed">
              No call centers. No subcontractors. No runaround. Just a certified arborist
              with 20 years of experience and a commitment to doing the job right.
            </p>
            <div className="mt-7">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 font-sans text-lg font-medium
                           text-white hover:text-forest-muted transition-colors duration-200"
              >
                <Phone size={20} strokeWidth={2} className="text-forest-muted" />
                {BUSINESS.phone}
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}

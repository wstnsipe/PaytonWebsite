import Link from 'next/link'
import { ArrowRight, Phone } from 'lucide-react'
import { BUSINESS } from '@/lib/constants'

interface CTABannerProps {
  heading?:   string
  subCopy?:   string
  primary?:   { label: string; href: string }
  secondary?: { label: string; href: string }
}

export default function CTABanner({
  heading   = 'Ready to Get Started?',
  subCopy   = 'Call or email to schedule an appointment. Travis will assess your trees and walk you through exactly what needs to be done — and why.',
  primary   = { label: 'Book an Appointment', href: '/contact' },
  secondary = { label: BUSINESS.phone,        href: BUSINESS.phoneHref },
}: CTABannerProps) {
  const isPhoneLink = secondary.href.startsWith('tel:')

  return (
    <section className="relative bg-forest-deep overflow-hidden grain">
      {/* Radial glow — breaks the flat solid fill, adds subtle depth */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_120%,rgba(45,90,39,0.35),transparent)]" />

      <div className="container-content section-py-lg relative z-10">
        <div className="max-w-[760px]">

          {/* Rule above heading */}
          <div className="h-px w-12 bg-forest mb-6" />

          {/* Heading — left-aligned, full editorial weight */}
          <h2 className="font-display text-display-xl text-white text-balance">
            {heading}
          </h2>

          <p className="mt-5 text-base md:text-lg text-white/55 leading-relaxed max-w-[540px]">
            {subCopy}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-start gap-3">
            <Link
              href={primary.href}
              className="inline-flex items-center gap-2 rounded-[2px] bg-forest
                         px-6 py-3.5 font-sans text-sm font-semibold text-white
                         shadow-[0_1px_6px_rgba(45,90,39,0.4)]
                         hover:bg-forest-light hover:shadow-[0_2px_12px_rgba(45,90,39,0.5)]
                         active:scale-[0.97] transition-all duration-200"
            >
              {primary.label}
              <ArrowRight size={15} strokeWidth={2.5} />
            </Link>

            {isPhoneLink ? (
              <a
                href={secondary.href}
                className="inline-flex items-center gap-2 rounded-[2px] border border-white/20
                           px-6 py-3.5 font-sans text-sm font-semibold text-white/75
                           hover:bg-white/[0.07] hover:text-white hover:border-white/35
                           active:scale-[0.97] transition-all duration-200"
              >
                <Phone size={14} strokeWidth={2.5} className="text-forest-muted" />
                {secondary.label}
              </a>
            ) : (
              <Link
                href={secondary.href}
                className="inline-flex items-center gap-2 rounded-[2px] border border-white/20
                           px-6 py-3.5 font-sans text-sm font-semibold text-white/75
                           hover:bg-white/[0.07] hover:text-white hover:border-white/35
                           active:scale-[0.97] transition-all duration-200"
              >
                {secondary.label}
                <ArrowRight size={15} strokeWidth={2} />
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

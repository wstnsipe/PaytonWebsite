import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Phone, Award, Leaf, Users, Wrench } from 'lucide-react'
import Button from '@/components/ui/Button'
import ServiceCard from '@/components/ui/ServiceCard'
import CTABanner from '@/components/sections/CTABanner'
import ScrollReveal from '@/components/ui/ScrollReveal'
import { BUSINESS, SERVICES, DIFFERENTIATORS } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Payton Tree Service | ISA Certified Arborist',
  description:
    'Expert tree care from Travis Payton, ISA Certified Arborist. Tree removal, pruning, root health, cabling, and specialty log milling. ~20 years of professional experience.',
}

const CREDENTIALS = [
  {
    icon: Award,
    value: '~20',
    unit: 'Years',
    label: 'Professional Experience',
  },
  {
    icon: Leaf,
    value: 'ISA',
    unit: 'Certified',
    label: 'Arborist Credential',
  },
  {
    icon: Wrench,
    value: BUSINESS.license,
    unit: 'License',
    label: 'State Licensed & Insured',
  },
  {
    icon: Users,
    value: 'Family',
    unit: 'Owned',
    label: 'Owner-Operated Business',
  },
]

export default function HomePage() {
  return (
    <>
      {/* ══════════════════════════════════════════════════════════════════════
          SECTION 1 — HERO
          IMAGE: /public/images/hero-banner.jpg
          Best: wide landscape banner from paytontreeservice.com (1920×1080px)
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="relative flex min-h-screen items-center overflow-hidden bg-forest-deep grain">

        {/* Background image */}
        <Image
          src="https://images.unsplash.com/photo-1448375240586-882707db888b?w=1920&q=85"
          alt="Tall trees — Payton Tree Service"
          fill
          priority
          quality={90}
          className="object-cover object-center opacity-40"
          sizes="100vw"
        />

        {/* Layered gradient — text legibility left, depth top+bottom */}
        <div className="absolute inset-0 bg-gradient-to-r from-forest-deep/95 via-forest-deep/70 to-forest-deep/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/70 via-transparent to-forest-deep/50" />

        {/* Hero content */}
        <div className="container-content relative z-10 pt-[70px]">
          <div className="max-w-[640px]">

            {/* Eyebrow — ruled */}
            <p className="label-ruled-light mb-6">{BUSINESS.cert}</p>

            {/* Headline */}
            <h1 className="font-display text-display-2xl text-white text-balance leading-[1.05]">
              Expert Tree Care,
              <br />
              <em className="italic text-forest-muted">Rooted in Trust.</em>
            </h1>

            {/* Sub-headline */}
            <p className="mt-6 text-lg text-white/65 leading-relaxed max-w-[500px]">
              Professional tree services delivered personally by Travis Payton —
              with nearly two decades of experience and an ISA Arborist
              certification behind every job.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <Button href="/contact" variant="primary" size="lg" arrow>
                Book an Appointment
              </Button>
              <Button href={BUSINESS.phoneHref} variant="outline-white" size="lg" external>
                <Phone size={16} strokeWidth={2} />
                {BUSINESS.phone}
              </Button>
            </div>

            {/* Scroll cue */}
            <div className="mt-14 flex items-center gap-2 text-white/25">
              <div className="h-px w-8 bg-white/20" />
              <span className="text-[10px] font-sans tracking-[0.2em] uppercase">Scroll</span>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          SECTION 2 — CREDENTIAL STRIP (dark)
          Four trust anchors: experience, certification, license, family-owned
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="bg-forest-deep border-b border-white/[0.06]">
        <div className="container-content">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/[0.06]">
            {CREDENTIALS.map(({ icon: Icon, value, unit, label }) => (
              <div
                key={label}
                className="flex flex-col items-center text-center px-6 py-8 md:py-10"
              >
                <Icon
                  size={16}
                  strokeWidth={1.5}
                  className="text-forest-muted mb-4 opacity-70"
                />
                <div className="font-display text-[2.2rem] leading-none font-semibold text-white">
                  {value}
                  <span className="font-sans text-sm font-medium text-white/40 ml-1.5 align-baseline">
                    {unit}
                  </span>
                </div>
                <p className="mt-2 text-[11px] font-sans font-medium tracking-wide uppercase text-white/30">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          SECTION 3 — SERVICES OVERVIEW
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="bg-white section-py-lg">
        <div className="container-content">
          <ScrollReveal>
            <div className="mb-12 md:mb-14">
              <p className="label-ruled mb-4">What We Do</p>
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
                <h2 className="font-display text-display-xl text-stone-dark text-balance max-w-[460px]">
                  Complete Tree Care for Your Property
                </h2>
                <p className="text-base text-stone leading-relaxed max-w-[360px] md:text-right">
                  Every service performed personally by Travis — with the
                  knowledge and care your trees deserve.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Service cards grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.map((service, i) => (
              <ScrollReveal key={service.id} delay={i * 70}>
                <ServiceCard
                  id={service.id}
                  name={service.name}
                  shortDesc={service.shortDesc}
                  icon={service.icon}
                  index={i}
                />
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={350}>
            <div className="mt-10">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-sm font-medium text-forest
                           hover:text-forest-light transition-colors duration-200"
              >
                View All Services
                <ArrowRight size={14} strokeWidth={2} />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          SECTION 4 — STATS (dark)
          Oversized numbers — editorial moment that breaks the white rhythm
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="bg-forest-deep grain section-py-lg">
        <div className="container-content">
          <ScrollReveal>
            <p className="label-ruled-light mb-10 md:mb-14">By the Numbers</p>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/[0.07]">
            {DIFFERENTIATORS.map(({ stat, unit, heading, desc }, i) => (
              <ScrollReveal key={heading} delay={i * 100}>
                <div className="py-10 md:py-0 md:px-10 first:md:pl-0 last:md:pr-0">
                  {/* Stat number */}
                  <div className="font-display leading-none font-semibold text-white"
                       style={{ fontSize: 'clamp(3.5rem, 6vw, 5.5rem)' }}>
                    {stat}
                    <span className="font-sans text-xl font-normal text-white/30 ml-2">
                      {unit}
                    </span>
                  </div>
                  {/* Thin rule below number */}
                  <div className="h-px w-10 bg-forest mt-5 mb-4" />
                  <h3 className="font-sans text-[0.95rem] font-semibold text-white/80">
                    {heading}
                  </h3>
                  <p className="mt-2 text-sm text-white/40 leading-relaxed max-w-[260px]">
                    {desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          SECTION 5 — ABOUT SNAPSHOT
          IMAGE: /public/images/family-photo.jpg
          Best: the existing Payton family photo from paytontreeservice.com
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="bg-white section-py-lg overflow-hidden">
        <div className="container-content">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

            {/* Text */}
            <ScrollReveal>
              <div>
                <p className="label-ruled mb-4">The Payton Family</p>
                <h2 className="font-display text-display-xl text-stone-dark text-balance">
                  A Family Business Built on Doing Things Right.
                </h2>

                {/* Pullquote */}
                <blockquote className="mt-7 border-l-2 border-forest pl-5 py-1">
                  <p className="font-display text-lg italic text-stone-dark/80 leading-snug">
                    &ldquo;The person you speak with on the phone is the same person
                    who shows up with the equipment.&rdquo;
                  </p>
                </blockquote>

                <div className="mt-6 space-y-4 text-stone leading-relaxed text-[15px]">
                  <p>
                    Travis Payton founded Payton Tree Service on a straightforward belief:
                    tree work done correctly — from the first assessment to the final
                    cleanup — is tree work worth doing. As an ISA Certified Arborist with
                    approximately 20 years of experience, Travis brings both technical
                    knowledge and hands-on skill to every job.
                  </p>
                  <p>
                    That kind of accountability isn&rsquo;t something you find at every
                    tree service. It&rsquo;s why clients come back — and why they
                    refer their neighbors.
                  </p>
                </div>

                <div className="mt-7 flex flex-col sm:flex-row items-start gap-3">
                  <Button href="/about" variant="secondary" arrow>
                    Learn More About Us
                  </Button>
                  <Button href="/contact" variant="ghost" arrow>
                    Book an Appointment
                  </Button>
                </div>
              </div>
            </ScrollReveal>

            {/* Photo with offset accent block */}
            <ScrollReveal delay={150}>
              <div className="relative">
                {/* Offset background block */}
                <div className="absolute -inset-3 md:-inset-4 bg-stone-warm rounded-[2px] -z-10" />

                <div className="relative aspect-[4/3] overflow-hidden rounded-[2px]">
                  <Image
                    src="https://images.unsplash.com/photo-1574791809741-f9c614e1d35c?w=900&q=80"
                    alt="Travis Payton and family"
                    fill
                    className="object-cover object-center"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>

                {/* Credential badge overlay */}
                <div className="absolute -bottom-3 -right-3 md:-bottom-5 md:-right-5
                                bg-forest text-white px-5 py-4 rounded-[2px] shadow-lg">
                  <div className="font-display text-2xl font-semibold leading-none">~20</div>
                  <div className="font-sans text-[11px] text-white/60 mt-0.5 uppercase tracking-wide">
                    Years Experience
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          SECTION 6 — SPECIALTY CALLOUT (Log Milling)
          IMAGE: /public/images/log-milling.jpg
          Best: grapple trailer or log pile photo from client
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-forest section-py">
        <Image
          src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1600&q=75"
          alt=""
          aria-hidden="true"
          fill
          className="object-cover object-center opacity-15"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-forest/95 to-forest/80" />

        <div className="container-content relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <ScrollReveal>
              <div>
                <p className="label-ruled-light mb-5">Specialty Service</p>
                <h2 className="font-display text-display-xl text-white text-balance">
                  Need Logs Milled? We&rsquo;ve Got the Equipment.
                </h2>
                <p className="mt-5 text-base text-white/65 leading-relaxed">
                  With a grapple loading dump trailer, Travis can efficiently handle
                  large-volume removal jobs and give your timber a second life —
                  staged on-site for a portable mill, or delivered to a permanent
                  sawmill.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={120}>
              <div className="flex md:justify-end">
                <Button href="/services#specialty" variant="outline-white" size="lg" arrow>
                  Learn More About This Service
                </Button>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          SECTION 7 — CTA BANNER
      ══════════════════════════════════════════════════════════════════════ */}
      <CTABanner
        heading="Ready to Get Started?"
        subCopy="Call or email to schedule an appointment. Travis will assess your trees and walk you through exactly what needs to be done — and why."
      />
    </>
  )
}

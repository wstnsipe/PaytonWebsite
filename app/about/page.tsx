import type { Metadata } from 'next'
import Image from 'next/image'
import { type LucideIcon, Award, FileCheck, Clock, Home } from 'lucide-react'
import Button from '@/components/ui/Button'
import SectionLabel from '@/components/ui/SectionLabel'
import PageHero from '@/components/sections/PageHero'
import CTABanner from '@/components/sections/CTABanner'
import ScrollReveal from '@/components/ui/ScrollReveal'
import { BUSINESS, CREDENTIALS, HOURS } from '@/lib/constants'

export const metadata: Metadata = {
  title:       'About',
  description: `Meet Travis Payton — ISA Certified Arborist and owner of Payton Tree Service. ${BUSINESS.experience} of professional tree care, family-owned and operated.`,
}

// Icon map for credential cards
const CRED_ICONS: Record<string, LucideIcon> = {
  Award,
  FileCheck,
  Clock,
  Home,
}

export default function AboutPage() {
  return (
    <>
      {/* ── Page Hero ────────────────────────────────────────────────────── */}
      <PageHero
        label="Our Story"
        heading="About Payton Tree Service"
        subCopy="Family-owned, personally operated, and built on doing the work right."
      />

      {/* ══════════════════════════════════════════════════════════════════
          SECTION 2 — BIO / STORY
          IMAGE: Replace the Image src below with the Payton family photo.
          Best choice: the existing family photo from paytontreeservice.com
          Local path: /public/images/family-photo.jpg
      ══════════════════════════════════════════════════════════════════ */}
      <section className="bg-white section-py-lg">
        <div className="container-content">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">

            {/* Text */}
            <ScrollReveal>
              <div>
                <SectionLabel>Meet the Payton Family</SectionLabel>
                <h2 className="mt-3 font-display text-display-xl text-stone-dark text-balance">
                  Travis Payton,{' '}
                  <span className="text-forest">{BUSINESS.cert}</span>
                </h2>

                <div className="mt-6 space-y-4 text-stone leading-relaxed">
                  <p>
                    Travis Payton has spent nearly 20 years in professional tree care —
                    long enough to understand that the difference between a good tree
                    service and a great one isn&rsquo;t just equipment. It&rsquo;s judgment.
                    Knowing when to remove a tree and when it can be saved. Knowing how
                    to prune in a way that helps a tree rather than stressing it. Knowing
                    that root health is the foundation of everything else.
                  </p>
                  <p>
                    That depth of experience is paired with formal certification: Travis
                    holds ISA Arborist credentials from the International Society of
                    Arboriculture, the leading professional organization in the field.
                    ISA certification requires demonstrated knowledge of arboricultural
                    science, best practices, and ongoing continuing education — it&rsquo;s
                    the standard that separates professional tree care from guesswork.
                  </p>
                  <p>
                    Payton Tree Service is a family-run operation. When you call,
                    you&rsquo;re talking to Travis. When the crew arrives, Travis is on the
                    job. That direct accountability is built into how the business works —
                    and it&rsquo;s one of the reasons clients come back.
                  </p>
                </div>

                <div className="mt-7 flex flex-col sm:flex-row items-start gap-3">
                  <Button href="/contact" variant="primary" arrow>
                    Book an Appointment
                  </Button>
                  <Button href="/services" variant="ghost" arrow>
                    View Our Services
                  </Button>
                </div>
              </div>
            </ScrollReveal>

            {/* Photo */}
            <ScrollReveal delay={160}>
              <div className="relative">
                {/* ── SWAP IMAGE HERE ─────────────────────────────────────
                    Replace src with the Payton family photo from the old site.
                    Option A (local):         src="/images/family-photo.jpg"
                    Option B (original site): src="[paytontreeservice.com URL]"
                    Placeholder: professional outdoor portrait scene
                ───────────────────────────────────────────────────────── */}
                <div className="relative aspect-[3/4] lg:aspect-[4/5] overflow-hidden rounded-sm">
                  <Image
                    src="https://images.unsplash.com/photo-1595356700395-6f14b5c1f33f?w=800&q=80"
                    alt="Travis Payton and the Payton Family"
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>

                {/* Floating credential card */}
                <div className="absolute -bottom-5 -right-3 md:-right-5
                                bg-white border border-stone-mid shadow-lg rounded-sm p-4 max-w-[180px]">
                  <div className="label-caps text-[10px] text-stone mb-1">{BUSINESS.cert}</div>
                  <div className="font-display text-sm font-semibold text-stone-dark">
                    Lic. {BUSINESS.license}
                  </div>
                  <div className="mt-2 text-xs text-stone">{BUSINESS.experience} Experience</div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          SECTION 3 — CREDENTIALS GRID
      ══════════════════════════════════════════════════════════════════ */}
      <section className="bg-stone-warm section-py">
        <div className="container-content">
          <ScrollReveal>
            <div className="text-center mb-12">
              <SectionLabel>Credentials & Qualifications</SectionLabel>
              <h2 className="mt-3 font-display text-display-xl text-stone-dark text-balance">
                The Qualifications Behind the Work
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 stagger-children">
            {CREDENTIALS.map(({ title, desc, icon }, i) => {
              const Icon = CRED_ICONS[icon] ?? Award
              return (
                <ScrollReveal key={title} delay={i * 80}>
                  <div className="bg-white rounded-sm border border-stone-mid p-6 lg:p-7
                                  transition-shadow duration-300 hover:shadow-md">
                    <div className="flex items-start gap-4">
                      {/* Icon */}
                      <div className="flex h-10 w-10 items-center justify-center
                                      rounded-sm bg-stone-warm text-forest shrink-0 mt-0.5">
                        <Icon size={18} strokeWidth={1.5} />
                      </div>
                      <div>
                        <h3 className="font-sans font-semibold text-stone-dark text-base">
                          {title}
                        </h3>
                        <p className="mt-2 text-sm text-stone leading-relaxed">{desc}</p>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          SECTION 4 — PHILOSOPHY (editorial pullquote style)
      ══════════════════════════════════════════════════════════════════ */}
      <section className="bg-white section-py-lg">
        <div className="container-content">
          <div className="max-w-prose mx-auto">
            <ScrollReveal>
              <SectionLabel className="text-center">Our Approach</SectionLabel>
              <h2 className="mt-3 font-display text-display-xl text-stone-dark text-balance text-center">
                Doing It Right Means Doing It Honestly
              </h2>

              {/* Pull quote */}
              <blockquote className="mt-10 border-l-2 border-forest pl-6 py-1">
                <p className="font-display text-xl text-stone-dark leading-relaxed italic">
                  &ldquo;The difference between beneficial pruning and harmful cutting
                  comes down to knowledge, training, and technique. I&rsquo;m committed
                  to pruning in accordance with techniques that seek to accomplish the
                  goals of the customer while maintaining the health of the tree.&rdquo;
                </p>
                <footer className="mt-4 font-sans text-sm text-stone not-italic">
                  — {BUSINESS.owner}, {BUSINESS.cert}
                </footer>
              </blockquote>

              <div className="mt-8 space-y-4 text-stone leading-relaxed">
                <p>
                  Travis approaches every job with one standard: what would a trained
                  arborist, who actually cares about this tree, recommend? That means
                  some jobs result in a recommendation to prune rather than remove, or
                  to address a root collar issue that no one else has noticed. It also
                  means being direct about what a tree needs — even when that&rsquo;s not
                  what a homeowner was hoping to hear.
                </p>
                <p>
                  Proper tree work is built on knowledge and technique, not speed.
                  Removal sequences planned for safety. Cleanups that leave a property
                  in genuinely good shape. That&rsquo;s what &ldquo;Expert Tree Care
                  Guaranteed&rdquo; means in practice.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          SECTION 5 — HOURS & CONTACT INFO
      ══════════════════════════════════════════════════════════════════ */}
      <section className="bg-stone-warm section-py border-t border-stone-mid">
        <div className="container-content">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-20">

            {/* Hours */}
            <ScrollReveal>
              <div>
                <SectionLabel>Hours of Operation</SectionLabel>
                <h3 className="mt-3 font-display text-display-md text-stone-dark">
                  When We&rsquo;re Available
                </h3>
                <div className="mt-6 space-y-3">
                  {HOURS.map(({ days, hours }) => (
                    <div key={days} className="flex items-center justify-between
                                               border-b border-stone-mid pb-3 last:border-0 last:pb-0">
                      <span className="font-sans text-sm text-stone">{days}</span>
                      <span className={`font-sans text-sm font-medium ${
                        hours === 'Closed' ? 'text-stone/50' : 'text-stone-dark'
                      }`}>
                        {hours}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Location & service area */}
            <ScrollReveal delay={120}>
              <div>
                <SectionLabel>Get in Touch</SectionLabel>
                <h3 className="mt-3 font-display text-display-md text-stone-dark">
                  Contact the Payton Family
                </h3>
                <div className="mt-6 space-y-4">
                  <a
                    href={BUSINESS.phoneHref}
                    className="group flex flex-col border-b border-stone-mid pb-4 last:border-0 last:pb-0"
                  >
                    <span className="label-caps text-[10px] text-stone mb-1">Phone</span>
                    <span className="font-sans text-lg font-medium text-stone-dark
                                     group-hover:text-forest transition-colors duration-200">
                      {BUSINESS.phone}
                    </span>
                  </a>
                  <a
                    href={BUSINESS.emailHref}
                    className="group flex flex-col border-b border-stone-mid pb-4 last:border-0 last:pb-0"
                  >
                    <span className="label-caps text-[10px] text-stone mb-1">Email</span>
                    <span className="font-sans text-base text-stone-dark
                                     group-hover:text-forest transition-colors duration-200 break-all">
                      {BUSINESS.email}
                    </span>
                  </a>

                  {/* Service area — placeholder until client confirms */}
                  <div className="flex flex-col">
                    <span className="label-caps text-[10px] text-stone mb-1">Service Area</span>
                    <span className="font-sans text-sm text-stone/60 italic">
                      {BUSINESS.serviceArea
                        ? BUSINESS.serviceArea
                        : 'Service area to be confirmed — call to check your location.'}
                    </span>
                  </div>
                </div>

                <div className="mt-7">
                  <Button href="/contact" variant="primary" arrow>
                    Book an Appointment
                  </Button>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── Final CTA ─────────────────────────────────────────────────── */}
      <CTABanner
        heading="Ready to Work With Someone Who Knows Trees?"
        subCopy="Call or email to schedule a consultation — and see the difference that two decades of experience and an ISA certification make."
      />
    </>
  )
}

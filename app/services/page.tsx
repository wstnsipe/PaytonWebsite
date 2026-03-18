import type { Metadata } from 'next'
import Image from 'next/image'
import {
  type LucideIcon,
  TreeDeciduous, Scissors, Sprout, Link as LinkIcon,
  Truck,
} from 'lucide-react'
import Button from '@/components/ui/Button'
import SectionLabel from '@/components/ui/SectionLabel'
import PageHero from '@/components/sections/PageHero'
import CTABanner from '@/components/sections/CTABanner'
import ScrollReveal from '@/components/ui/ScrollReveal'
import { SERVICES, BUSINESS } from '@/lib/constants'

export const metadata: Metadata = {
  title:       'Services',
  description: 'Tree removal, pruning, root health, cabling, and log milling from Travis Payton — ISA Certified Arborist with ~20 years of professional experience.',
}

// Icon map matching constants.ts icon string names
const ICONS: Record<string, LucideIcon> = {
  TreeDeciduous,
  Scissors,
  Sprout,
  Link: LinkIcon,
  Truck,
}

export default function ServicesPage() {
  return (
    <>
      {/* ── Page Hero ──────────────────────────────────────────────────────
          IMAGE: uses tree-work photo as background.
          Replace src in PageHero bgImage prop with:
          Option A (local):          bgImage="/images/tree-work.jpg"
          Option B (original site):  bgImage="[paytontreeservice.com image URL]"
          Placeholder: Unsplash tree canopy photo
      ─────────────────────────────────────────────────────────────────── */}
      <PageHero
        label="What We Offer"
        heading="Our Services"
        subCopy="Every service is performed directly by Travis Payton, ISA Certified Arborist — not subcontracted, not delegated. Personal accountability on every job."
        bgImage="https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=1600&q=75"
      />

      {/* ── Sticky service nav ─────────────────────────────────────────── */}
      <div className="sticky top-[70px] z-40 bg-white border-b border-stone-mid shadow-sm">
        <div className="container-content">
          <nav
            aria-label="Jump to service"
            className="flex items-center gap-1 overflow-x-auto py-0 no-scrollbar"
          >
            {SERVICES.map(({ id, name }) => (
              <a
                key={id}
                href={`#${id}`}
                className="shrink-0 font-sans text-sm font-medium text-stone px-3 py-3.5
                           border-b-2 border-transparent hover:text-forest hover:border-forest
                           transition-all duration-200 whitespace-nowrap"
              >
                {name}
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* ── Service sections ───────────────────────────────────────────── */}
      <div className="divide-y divide-stone-mid">
        {SERVICES.map((service, idx) => {
          const Icon   = ICONS[service.icon] ?? TreeDeciduous
          const isEven = idx % 2 === 0
          // Paragraphs — split fullDesc on double-newline
          const paragraphs = service.fullDesc.split('\n\n').filter(Boolean)

          return (
            <section
              key={service.id}
              id={service.id}
              className={`section-py-lg ${isEven ? 'bg-white' : 'bg-stone-warm'}`}
            >
              <div className="container-content">
                <div
                  className={`
                    grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center
                    ${!isEven ? 'lg:[&>*:first-child]:order-2' : ''}
                  `}
                >
                  {/* ── Text ──────────────────────────────────────────── */}
                  <ScrollReveal>
                    <div>
                      {/* Icon + label row */}
                      <div className="flex items-center gap-3 mb-5">
                        <div className="flex h-10 w-10 items-center justify-center
                                        rounded-sm bg-forest text-white shrink-0">
                          <Icon size={20} strokeWidth={1.5} />
                        </div>
                        <SectionLabel>{service.name}</SectionLabel>
                      </div>

                      {/* Heading */}
                      <h2 className="font-display text-display-lg text-stone-dark text-balance">
                        {getServiceHeadline(service.id)}
                      </h2>

                      {/* Body copy */}
                      <div className="mt-5 space-y-4 text-stone leading-relaxed">
                        {paragraphs.map((para, i) => (
                          <p key={i}>{para}</p>
                        ))}
                      </div>

                      {/* CTA */}
                      <div className="mt-7">
                        <Button
                          href={`/contact?service=${service.id}`}
                          variant="primary"
                          arrow
                          size="md"
                        >
                          Book {service.name}
                        </Button>
                      </div>
                    </div>
                  </ScrollReveal>

                  {/* ── Image ─────────────────────────────────────────── */}
                  <ScrollReveal delay={140}>
                    <div className="relative">
                      {/* ── SWAP IMAGE HERE ─────────────────────────────
                          Each service has its own image placeholder.
                          See constants.ts for the local path and description.
                          Replace Image src with real client photos when available.

                          service.image.src     → local path (e.g., /images/tree-removal.jpg)
                          service.image.placeholder → Unsplash fallback for prototype

                          To use local image: change src={service.image.placeholder}
                          to src={service.image.src} after adding image to /public/images/
                      ─────────────────────────────────────────────────── */}
                      <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
                        <Image
                          src={service.image.placeholder}
                          alt={service.image.alt}
                          fill
                          className="object-cover object-center transition-transform duration-700
                                     hover:scale-[1.02]"
                          sizes="(max-width: 1024px) 100vw, 50vw"
                        />
                        {/* Subtle vignette */}
                        <div className="absolute inset-0 shadow-[inset_0_0_60px_rgba(15,26,15,0.15)]" />
                      </div>
                    </div>
                  </ScrollReveal>
                </div>
              </div>
            </section>
          )
        })}
      </div>

      {/* ── Bottom CTA ─────────────────────────────────────────────────── */}
      <CTABanner
        heading="Not Sure What Your Trees Need?"
        subCopy="Call or email to set up a consultation. Travis will assess your property, explain what he sees, and recommend only what's genuinely needed."
        primary={{ label: 'Book a Consultation', href: '/contact' }}
        secondary={{ label: BUSINESS.phone, href: BUSINESS.phoneHref }}
      />
    </>
  )
}

// Returns a more editorial H2 headline per service section
function getServiceHeadline(id: string): string {
  switch (id) {
    case 'removal':   return 'Safe Removal When It Matters Most'
    case 'pruning':   return 'Pruning That Serves the Tree, Not Just the Schedule'
    case 'tree-care': return 'Healthy Trees Start Underground'
    case 'cabling':   return 'Protecting Mature Trees From the Inside Out'
    case 'specialty': return 'Log Milling & Large-Volume Removal'
    default:          return id
  }
}

'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Phone, ArrowRight } from 'lucide-react'
import { BUSINESS, NAV_LINKS } from '@/lib/constants'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setIsMenuOpen(false) }, [pathname])

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isMenuOpen])

  return (
    <>
      {/* ── 3px brand accent strip ── anchors the design to the forest palette */}
      <div className="fixed top-0 left-0 right-0 z-50 h-[3px] bg-forest" />

      <header
        className={`
          fixed top-[3px] left-0 right-0 z-50
          transition-all duration-300 ease-smooth
          ${isScrolled
            ? 'bg-white/[0.98] border-b border-stone-mid shadow-[0_1px_12px_rgba(15,26,15,0.07)]'
            : 'bg-white border-b border-transparent'
          }
        `}
      >
        <div className="container-content">
          <div className="flex h-[68px] items-center justify-between">

            {/* ── Logo ──────────────────────────────────────────────── */}
            <Link href="/" className="group flex flex-col leading-none gap-[3px]">
              <span className="font-display text-[1.15rem] font-semibold text-forest-deep
                               tracking-tight group-hover:text-forest transition-colors duration-200">
                Payton Tree Service
              </span>
              <span className="font-sans text-[9.5px] font-medium tracking-[0.15em] uppercase
                               text-stone/60">
                {BUSINESS.cert}&nbsp;&nbsp;·&nbsp;&nbsp;Lic.&nbsp;{BUSINESS.license}
              </span>
            </Link>

            {/* ── Desktop Nav ───────────────────────────────────────── */}
            <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
              {NAV_LINKS.map(({ label, href }) => {
                const isActive = pathname === href
                return (
                  <Link
                    key={href}
                    href={href}
                    className={`
                      font-sans text-[13px] font-medium transition-colors duration-200 relative pb-0.5
                      after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:bg-forest
                      after:transition-all after:duration-300
                      ${isActive
                        ? 'text-forest after:w-full'
                        : 'text-stone-dark hover:text-forest after:w-0 hover:after:w-full'
                      }
                    `}
                  >
                    {label}
                  </Link>
                )
              })}
            </nav>

            {/* ── Desktop CTAs ──────────────────────────────────────── */}
            <div className="hidden md:flex items-center gap-4">
              <a
                href={BUSINESS.phoneHref}
                className="flex items-center gap-1.5 text-[13px] font-medium text-stone
                           hover:text-forest transition-colors duration-200"
              >
                <Phone size={13} strokeWidth={2.5} className="text-forest/60" />
                {BUSINESS.phone}
              </a>
              <div className="h-4 w-px bg-stone-mid" />
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-[2px] bg-forest
                           px-4 py-[9px] text-[13px] font-medium text-white
                           shadow-[0_1px_4px_rgba(45,90,39,0.3)]
                           hover:bg-forest-light hover:shadow-[0_2px_8px_rgba(45,90,39,0.4)]
                           active:scale-[0.97] transition-all duration-200"
              >
                Book Appointment
                <ArrowRight size={13} strokeWidth={2.5} />
              </Link>
            </div>

            {/* ── Mobile hamburger ──────────────────────────────────── */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden relative flex items-center justify-center w-9 h-9
                         text-stone-dark hover:text-forest transition-colors duration-200"
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMenuOpen}
            >
              <Menu
                size={21} strokeWidth={1.75}
                className={`absolute transition-all duration-300 ${
                  isMenuOpen ? 'opacity-0 rotate-90 scale-75' : 'opacity-100 rotate-0 scale-100'
                }`}
              />
              <X
                size={21} strokeWidth={1.75}
                className={`absolute transition-all duration-300 ${
                  isMenuOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-75'
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* ── Mobile full-screen menu ─────────────────────────────────────── */}
      <div
        className={`
          md:hidden fixed inset-0 top-[71px] z-40 bg-forest-deep overflow-y-auto
          transition-all duration-400 ease-smooth
          ${isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}
        `}
      >
        <div className="container-content flex flex-col min-h-full py-8">
          <nav className="flex flex-col" aria-label="Mobile navigation">
            {NAV_LINKS.map(({ label, href }, i) => {
              const isActive = pathname === href
              return (
                <Link
                  key={href}
                  href={href}
                  className={`
                    py-5 border-b border-white/[0.08]
                    font-display text-[1.6rem] font-semibold
                    flex items-center justify-between
                    transition-colors duration-200
                    ${isActive ? 'text-forest-muted' : 'text-white hover:text-forest-muted'}
                  `}
                  style={{ transitionDelay: isMenuOpen ? `${i * 35}ms` : '0ms' }}
                >
                  {label}
                  <ArrowRight size={15} className="opacity-25 shrink-0" strokeWidth={1.5} />
                </Link>
              )
            })}
          </nav>

          <div className="mt-10">
            <a href={BUSINESS.phoneHref} className="flex items-center gap-3 group">
              <div className="w-9 h-9 rounded-[2px] bg-white/[0.07] flex items-center
                              justify-center shrink-0">
                <Phone size={15} className="text-forest-muted" strokeWidth={2} />
              </div>
              <div>
                <p className="font-sans text-[10px] font-semibold uppercase tracking-widest
                               text-white/35 mb-0.5">Call or Text</p>
                <p className="font-sans text-[1.05rem] font-medium text-white
                               group-hover:text-forest-muted transition-colors duration-200">
                  {BUSINESS.phone}
                </p>
              </div>
            </a>
          </div>

          <div className="mt-7">
            <Link
              href="/contact"
              className="flex items-center justify-between w-full rounded-[2px] bg-forest
                         px-5 py-4 font-sans font-semibold text-white
                         hover:bg-forest-light transition-colors duration-200"
            >
              Book an Appointment
              <ArrowRight size={16} strokeWidth={2} />
            </Link>
          </div>

          <div className="mt-auto pt-10 border-t border-white/[0.08]">
            <p className="font-sans text-[10px] font-semibold uppercase tracking-widest
                           text-white/25">
              {BUSINESS.cert}&nbsp;·&nbsp;Lic.&nbsp;{BUSINESS.license}
            </p>
          </div>
        </div>
      </div>
    </>
  )
}

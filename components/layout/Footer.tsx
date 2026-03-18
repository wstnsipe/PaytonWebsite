import Link from 'next/link'
import { Phone, Mail, Facebook, Clock, ArrowRight } from 'lucide-react'
import { BUSINESS, NAV_LINKS, HOURS } from '@/lib/constants'

export default function Footer() {
  return (
    <footer className="bg-forest-deep text-white">

      {/* ── Statement band — editorial moment before the utility grid ──── */}
      <div className="border-b border-white/[0.08]">
        <div className="container-content py-12 md:py-16">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <p className="label-caps-light text-[10px] mb-3">Payton Tree Service</p>
              <p className="font-display text-display-lg text-white leading-tight max-w-[480px]">
                &ldquo;Expert Tree Care Guaranteed.&rdquo;
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-[2px] border border-white/20
                         px-5 py-3 text-sm font-medium text-white
                         hover:bg-white/10 hover:border-white/40
                         transition-all duration-200 self-start md:self-end shrink-0"
            >
              Book an Appointment
              <ArrowRight size={14} strokeWidth={2} />
            </Link>
          </div>
        </div>
      </div>

      {/* ── Utility grid ────────────────────────────────────────────────── */}
      <div className="container-content py-12 md:py-14">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">

          {/* Col 1 — Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="group block mb-4">
              <span className="font-display text-lg font-semibold text-white
                               group-hover:text-forest-muted transition-colors duration-200 block">
                Payton Tree Service
              </span>
              <span className="font-sans text-[10px] font-medium tracking-widest uppercase
                               text-white/30 mt-0.5 block">
                {BUSINESS.cert}
              </span>
            </Link>
            <p className="text-[13px] leading-relaxed text-white/50 max-w-[200px]">
              Serving the local community with professional, personal tree care since day one.
            </p>
            <p className="mt-4 text-[11px] text-white/25 font-sans">
              Lic. {BUSINESS.license}
            </p>
          </div>

          {/* Col 2 — Navigation */}
          <div>
            <h3 className="label-caps-light text-[9.5px] mb-4">Navigation</h3>
            <nav className="flex flex-col gap-2.5">
              {NAV_LINKS.map(({ label, href }) => (
                <Link
                  key={href}
                  href={href}
                  className="text-[13px] text-white/55 hover:text-white
                             transition-colors duration-200 link-underline-white w-fit"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Col 3 — Hours */}
          <div>
            <h3 className="label-caps-light text-[9.5px] mb-4 flex items-center gap-2">
              <Clock size={10} className="opacity-60" />
              Hours
            </h3>
            <div className="space-y-2">
              {HOURS.map(({ days, hours }) => (
                <div key={days} className="flex flex-col xs:flex-row xs:justify-between gap-0.5 xs:gap-4">
                  <span className="text-[12px] text-white/40">{days}</span>
                  <span className={`text-[12px] font-medium ${
                    hours === 'Closed' ? 'text-white/20' : 'text-white/70'
                  }`}>
                    {hours}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Col 4 — Contact */}
          <div>
            <h3 className="label-caps-light text-[9.5px] mb-4">Contact</h3>
            <div className="space-y-3.5">
              <a
                href={BUSINESS.phoneHref}
                className="flex items-center gap-2.5 text-[13px] text-white/60
                           hover:text-white transition-colors duration-200 group"
              >
                <Phone size={13} className="text-forest-muted group-hover:text-forest-light
                                            shrink-0 transition-colors duration-200" strokeWidth={2} />
                {BUSINESS.phone}
              </a>
              <a
                href={BUSINESS.emailHref}
                className="flex items-start gap-2.5 text-[13px] text-white/60
                           hover:text-white transition-colors duration-200 group break-all"
              >
                <Mail size={13} className="text-forest-muted group-hover:text-forest-light
                                           shrink-0 transition-colors duration-200 mt-px" strokeWidth={2} />
                {BUSINESS.email}
              </a>
              <a
                href={BUSINESS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-[13px] text-white/60
                           hover:text-white transition-colors duration-200 group"
              >
                <Facebook size={13} className="text-forest-muted group-hover:text-forest-light
                                               shrink-0 transition-colors duration-200" strokeWidth={2} />
                Facebook
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ── Legal bar ──────────────────────────────────────────────────── */}
      <div className="border-t border-white/[0.07]">
        <div className="container-content py-5">
          <div className="flex flex-col sm:flex-row items-start sm:items-center
                          justify-between gap-2 text-[11px] text-white/20 font-sans">
            <p>© {new Date().getFullYear()} Payton Tree Service. All rights reserved.</p>
            <p>{BUSINESS.cert} · Lic. {BUSINESS.license}</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

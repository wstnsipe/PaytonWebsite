// Short banner hero — Services, About, and Contact pages.
// Homepage uses its own full-viewport hero.

interface PageHeroProps {
  label?:   string   // eyebrow text
  heading:  string
  subCopy?: string
  bgImage?: string   // e.g. '/images/tree-work.jpg' — renders at 30% opacity
}

export default function PageHero({ label, heading, subCopy, bgImage }: PageHeroProps) {
  return (
    <section
      className="relative flex items-end overflow-hidden bg-forest-deep grain
                 pb-12 pt-[120px] md:pt-[140px] md:pb-16"
    >
      {/* Background image — subtle, for texture not distraction */}
      {bgImage && (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={bgImage}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-25"
          />
          {/* Two-layer gradient: top→bottom + left→right for depth */}
          <div className="absolute inset-0 bg-gradient-to-b
                          from-forest-deep/90 via-forest-deep/60 to-forest-deep/95" />
          <div className="absolute inset-0 bg-gradient-to-r
                          from-forest-deep/80 to-transparent" />
        </>
      )}

      {/* Content */}
      <div className="container-content relative z-10">
        {/* Rule + eyebrow */}
        {label ? (
          <p className="label-ruled-light mb-4">{label}</p>
        ) : (
          <div className="h-px w-10 bg-forest mb-5" />
        )}

        <h1 className="font-display text-display-xl text-white text-balance max-w-[620px]">
          {heading}
        </h1>

        {subCopy && (
          <p className="mt-4 text-base md:text-[1.1rem] text-white/55 leading-relaxed
                        max-w-[560px]">
            {subCopy}
          </p>
        )}
      </div>
    </section>
  )
}

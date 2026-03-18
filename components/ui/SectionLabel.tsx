interface SectionLabelProps {
  children:  React.ReactNode
  light?:    boolean   // for dark backgrounds
  className?: string
}

// Small-caps eyebrow label used above section headings throughout the site.
export default function SectionLabel({ children, light = false, className = '' }: SectionLabelProps) {
  return (
    <p
      className={`
        label-caps text-[11px]
        ${light ? 'text-forest-muted' : 'text-forest'}
        ${className}
      `}
    >
      {children}
    </p>
  )
}

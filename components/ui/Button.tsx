import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { type ComponentProps } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost' | 'outline-white'
type Size    = 'sm' | 'md' | 'lg'

interface ButtonBaseProps {
  variant?:  Variant
  size?:     Size
  arrow?:    boolean
  children:  React.ReactNode
  className?: string
}

// Render as <a> or <Link>
interface ButtonLinkProps extends ButtonBaseProps {
  href:     string
  external?: boolean
  onClick?:  never
  type?:     never
  disabled?: never
}

// Render as <button>
interface ButtonButtonProps extends ButtonBaseProps {
  href?:     never
  external?: never
  onClick?:  () => void
  type?:     'button' | 'submit' | 'reset'
  disabled?: boolean
}

type ButtonProps = ButtonLinkProps | ButtonButtonProps

const VARIANTS: Record<Variant, string> = {
  primary: `
    bg-forest text-white border border-forest
    hover:bg-forest-light hover:border-forest-light hover:shadow-md
    active:scale-[0.98]
  `,
  secondary: `
    bg-transparent text-forest border border-forest
    hover:bg-forest hover:text-white hover:shadow-md
    active:scale-[0.98]
  `,
  ghost: `
    bg-transparent text-stone-dark border border-stone-mid
    hover:border-forest hover:text-forest
    active:scale-[0.98]
  `,
  'outline-white': `
    bg-transparent text-white border border-white/40
    hover:bg-white/10 hover:border-white/70
    active:scale-[0.98]
  `,
}

const SIZES: Record<Size, string> = {
  sm: 'px-4 py-2 text-sm gap-1.5',
  md: 'px-5 py-2.5 text-sm gap-2',
  lg: 'px-7 py-3.5 text-base gap-2',
}

const BASE =
  'inline-flex items-center justify-center rounded-sm font-sans font-medium ' +
  'transition-all duration-200 whitespace-nowrap select-none'

export default function Button({
  variant  = 'primary',
  size     = 'md',
  arrow    = false,
  children,
  className = '',
  ...rest
}: ButtonProps) {
  const classes = `${BASE} ${VARIANTS[variant]} ${SIZES[size]} ${className}`

  if ('href' in rest && rest.href) {
    const { href, external, ...linkRest } = rest
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          {...(linkRest as ComponentProps<'a'>)}
        >
          {children}
          {arrow && <ArrowRight size={size === 'lg' ? 18 : 15} strokeWidth={2} />}
        </a>
      )
    }
    return (
      <Link href={href} className={classes}>
        {children}
        {arrow && <ArrowRight size={size === 'lg' ? 18 : 15} strokeWidth={2} />}
      </Link>
    )
  }

  const { type = 'button', disabled, onClick, ...buttonRest } = rest as ButtonButtonProps
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${classes} disabled:opacity-50 disabled:cursor-not-allowed`}
      {...buttonRest}
    >
      {children}
      {arrow && <ArrowRight size={size === 'lg' ? 18 : 15} strokeWidth={2} />}
    </button>
  )
}

import Link from 'next/link'
import {
  type LucideIcon,
  TreeDeciduous, Scissors, Sprout, Link as LinkIcon,
  Truck, ArrowRight,
} from 'lucide-react'

const ICON_MAP: Record<string, LucideIcon> = {
  TreeDeciduous,
  Scissors,
  Sprout,
  Link:  LinkIcon,
  Truck,
}

interface ServiceCardProps {
  id:        string
  name:      string
  shortDesc: string
  icon:      string
  index?:    number  // 0-based — renders as "01", "02", etc.
}

export default function ServiceCard({ id, name, shortDesc, icon, index }: ServiceCardProps) {
  const Icon    = ICON_MAP[icon] ?? TreeDeciduous
  const ordinal = index !== undefined ? String(index + 1).padStart(2, '0') : null

  return (
    <Link
      href={`/services#${id}`}
      className="group relative flex flex-col bg-white border border-stone-mid
                 p-6 lg:p-7 rounded-[2px]
                 transition-all duration-300 ease-smooth
                 hover:border-forest/40 hover:shadow-[0_4px_24px_rgba(15,26,15,0.10)]
                 hover:-translate-y-[2px] h-full"
    >
      {/* Ordinal number — large faded background text */}
      {ordinal && (
        <span className="absolute top-5 right-5 font-display text-[2.8rem] font-semibold
                         leading-none text-stone-light select-none pointer-events-none
                         group-hover:text-forest/10 transition-colors duration-300">
          {ordinal}
        </span>
      )}

      {/* Icon */}
      <div
        className="mb-5 flex h-10 w-10 items-center justify-center rounded-[2px]
                   bg-stone-warm text-forest
                   group-hover:bg-forest group-hover:text-white
                   transition-all duration-300"
      >
        <Icon size={19} strokeWidth={1.5} />
      </div>

      {/* Name */}
      <h3 className="font-display text-[1.05rem] font-semibold text-stone-dark mb-2.5
                     group-hover:text-forest transition-colors duration-200">
        {name}
      </h3>

      {/* Description */}
      <p className="text-[13.5px] text-stone leading-relaxed flex-1 pr-8">
        {shortDesc}
      </p>

      {/* Learn more — slides in from left on hover */}
      <div className="mt-5 flex items-center gap-1.5 text-[13px] font-medium text-forest">
        <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          Learn more
        </span>
        <ArrowRight
          size={13}
          strokeWidth={2.5}
          className="translate-x-0 group-hover:translate-x-1 transition-transform duration-200"
        />
      </div>

      {/* Bottom accent line — grows from left on hover */}
      <div
        className="absolute bottom-0 left-0 h-[2px] w-0 bg-forest rounded-b-[2px]
                   group-hover:w-full transition-all duration-400"
      />
    </Link>
  )
}

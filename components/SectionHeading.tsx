import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  label?: string
  headline?: string
  subtext?: string
  align?: 'left' | 'center'
}

export default function SectionHeading({
  label = 'Atelier Forme',
  headline = 'Precision architecture for extraordinary spaces',
  subtext = '',
  align = 'left',
}: Partial<SectionHeadingProps>) {
  return (
    <div className={cn('space-y-4', align === 'center' && 'text-center')}>
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#E76F51]">{label}</p>
      <h2 className="text-3xl font-semibold uppercase tracking-widest text-[#1B263B] md:text-4xl">
        {headline}
      </h2>
      {subtext && <p className="text-sm text-[#6C757D]">{subtext}</p>}
    </div>
  )
}

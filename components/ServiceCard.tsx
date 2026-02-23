import { Building2, Hammer, HardHat, Ruler, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ServiceCardProps {
  icon?: string
  title?: string
  description?: string
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Building2,
  Hammer,
  HardHat,
  Ruler,
  Sparkles,
}

export default function ServiceCard({
  icon = 'Ruler',
  title = 'Architectural Planning',
  description = 'Conceptual design, feasibility studies, and permitting guidance for bespoke builds.',
}: Partial<ServiceCardProps>) {
  const Icon = iconMap[icon] || Building2

  return (
    <div className={cn('rounded-none border border-border bg-white p-6 transition-colors duration-500 hover:border-[#E76F51]')}>
      <Icon className="h-8 w-8 text-[#E76F51]" />
      <h3 className="mt-4 text-lg font-semibold uppercase tracking-widest text-[#1B263B]">{title}</h3>
      <p className="mt-3 text-sm text-[#6C757D]">{description}</p>
    </div>
  )
}

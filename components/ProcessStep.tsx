import Badge from '@/components/ui/badge'
import { cn } from '@/lib/utils'

interface ProcessStepProps {
  number?: string
  title?: string
  description?: string
  duration?: string
  isLast?: boolean
}

export default function ProcessStep({
  number = '01',
  title = 'Discovery & Brief',
  description = 'We align on scope, budget, and architectural direction with a dedicated project lead.',
  duration = '2 Weeks',
  isLast = false,
}: Partial<ProcessStepProps>) {
  return (
    <div className="relative flex gap-6">
      <div className="flex flex-col items-center">
        <div className="flex h-16 w-16 items-center justify-center border border-[#E76F51] text-lg font-semibold text-[#E76F51]">
          {number}
        </div>
        {!isLast && <div className="mt-2 h-full w-px flex-1 bg-[#6C757D]/40" />}
      </div>
      <div className="pb-12">
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="text-lg font-semibold uppercase tracking-widest text-[#1B263B]">{title}</h3>
          <Badge className="bg-[#1B263B] text-xs uppercase tracking-[0.2em] text-white">{duration}</Badge>
        </div>
        <p className="mt-3 text-sm text-[#6C757D]">{description}</p>
      </div>
    </div>
  )
}

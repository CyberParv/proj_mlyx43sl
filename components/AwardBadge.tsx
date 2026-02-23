import { Trophy } from 'lucide-react'

interface AwardBadgeProps {
  award?: string
  year?: string
  project?: string
}

export default function AwardBadge({
  award = 'AIA Design Excellence',
  year = '2023',
  project = 'Civic Atrium',
}: Partial<AwardBadgeProps>) {
  return (
    <div className="flex items-center gap-4 rounded-none border border-border bg-white px-5 py-4">
      <div className="flex h-12 w-12 items-center justify-center border border-[#E76F51] text-[#E76F51]">
        <Trophy className="h-5 w-5" />
      </div>
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-[#E76F51]">{year}</p>
        <h4 className="text-sm font-semibold uppercase tracking-widest text-[#1B263B]">{award}</h4>
        <p className="mt-1 text-xs text-[#6C757D]">{project}</p>
      </div>
    </div>
  )
}

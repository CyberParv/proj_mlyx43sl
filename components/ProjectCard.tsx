import Image from 'next/image'
import Badge from '@/components/ui/badge'
import { cn } from '@/lib/utils'

interface ProjectCardProps {
  title?: string
  category?: string
  location?: string
  imageSrc?: string
  className?: string
}

export default function ProjectCard({
  title = 'The Belvedere Loft',
  category = 'Residential',
  location = 'SoHo, New York',
  imageSrc = '/images/hero.jpg',
  className = '',
}: Partial<ProjectCardProps>) {
  return (
    <div
      className={cn(
        'group relative overflow-hidden rounded-none border border-transparent bg-[#1B263B] text-white transition-all duration-500 hover:border-[#E76F51]',
        className
      )}
    >
      <div className="relative h-72 w-full overflow-hidden">
        <Image
          src={imageSrc}
          alt={title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          unoptimized
        />
      </div>
      <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/70 via-black/10 to-transparent p-6 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <Badge className="mb-3 w-fit bg-[#E76F51] text-xs uppercase tracking-[0.2em] text-white">
          {category}
        </Badge>
        <h3 className="text-xl font-semibold uppercase tracking-widest">{title}</h3>
        <p className="mt-2 text-sm text-white/70">{location}</p>
      </div>
    </div>
  )
}

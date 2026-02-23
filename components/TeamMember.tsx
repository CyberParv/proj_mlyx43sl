'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface TeamMemberProps {
  name?: string
  title?: string
  bio?: string
  imageSrc?: string
}

export default function TeamMember({
  name = 'Elena Marchand',
  title = 'Principal Architect',
  bio = 'Elena leads Atelier Forme with a focus on sculptural residential spaces, merging structural rigor with cinematic interiors. She has overseen over 80 luxury builds worldwide.',
  imageSrc = '/images/team.jpg',
}: Partial<TeamMemberProps>) {
  const [open, setOpen] = useState(false)

  return (
    <div className="rounded-none border border-border bg-white p-6 transition-colors duration-500 hover:border-[#E76F51]">
      <div className="relative h-64 w-full overflow-hidden rounded-none">
        <Image
          src={imageSrc}
          alt={name}
          width={800}
          height={600}
          className={cn('h-full w-full object-cover grayscale transition-all duration-500', open ? 'grayscale-0' : 'hover:grayscale-0')}
          unoptimized
        />
      </div>
      <div className="mt-5">
        <h3 className="text-lg font-semibold uppercase tracking-widest text-[#1B263B]">{name}</h3>
        <p className="mt-2 text-xs uppercase tracking-[0.2em] text-[#6C757D]">{title}</p>
      </div>
      <div className="mt-4 text-sm text-[#6C757D]">
        <p className={cn('transition-all', open ? 'line-clamp-none' : 'line-clamp-2')}>{bio}</p>
      </div>
      <Button
        variant="ghost"
        onClick={() => setOpen((prev) => !prev)}
        className="mt-3 w-full justify-between rounded-none text-xs uppercase tracking-[0.2em] text-[#1B263B]"
      >
        {open ? 'Close Bio' : 'Read Bio'}
        {open ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
      </Button>
    </div>
  )
}

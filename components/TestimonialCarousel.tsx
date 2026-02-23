'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'

interface Testimonial {
  quote: string
  name: string
  title: string
}

interface TestimonialCarouselProps {
  testimonials?: Testimonial[]
}

export default function TestimonialCarousel({
  testimonials = [
    {
      quote:
        'Atelier Forme translated our vision into a sanctuary of light and stone. Every line is deliberate, every material exceptional.',
      name: 'Amelia Ross',
      title: 'Private Residence, Tribeca',
    },
    {
      quote:
        'The studio guided us through a complex renovation with calm authority. The result is a hotel lobby that feels like a gallery.',
      name: 'Dylan Park',
      title: 'Fortis Hospitality Group',
    },
    {
      quote:
        'Their detail obsession is real. The finish quality across 140 units is flawless and the schedule stayed tight.',
      name: 'Priya Nair',
      title: 'Director, Lumin Development',
    },
  ],
}: Partial<TestimonialCarouselProps>) {
  const [index, setIndex] = useState(0)

  return (
    <div className="relative overflow-hidden rounded-none border border-border bg-white px-8 py-12">
      <div className="min-h-[220px]">
        {testimonials.map((item, idx) => (
          <div
            key={item.name}
            className={cn(
              'absolute inset-0 flex flex-col items-center justify-center text-center transition-opacity duration-700',
              idx === index ? 'opacity-100' : 'opacity-0 pointer-events-none'
            )}
          >
            <p className="text-2xl font-semibold uppercase tracking-widest text-[#1B263B] md:text-3xl">
              “{item.quote}”
            </p>
            <div className="mt-6 text-xs uppercase tracking-[0.2em] text-[#6C757D]">
              {item.name} — {item.title}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-10 flex justify-center gap-3">
        {testimonials.map((_, idx) => (
          <button
            key={'dot-' + idx}
            type="button"
            onClick={() => setIndex(idx)}
            className={cn(
              'h-2 w-10 rounded-none transition-colors',
              idx === index ? 'bg-[#E76F51]' : 'bg-[#6C757D]/30'
            )}
          />
        ))}
      </div>
    </div>
  )
}

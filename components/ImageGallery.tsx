'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface GalleryItem {
  src: string
  category: string
  title: string
}

interface ImageGalleryProps {
  items?: GalleryItem[]
  categories?: string[]
}

export default function ImageGallery({
  items = [
    { src: '/images/gallery.jpg', category: 'Residential', title: 'Upper East Penthouse' },
    { src: '/images/hero.jpg', category: 'Commercial', title: 'Civic Atrium' },
    { src: '/images/about.jpg', category: 'Hospitality', title: 'Riviera Retreat' },
    { src: '/images/team.jpg', category: 'Residential', title: 'Meadow House' },
  ],
  categories = ['All', 'Residential', 'Commercial', 'Hospitality'],
}: Partial<ImageGalleryProps>) {
  const [activeCategory, setActiveCategory] = useState('All')
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return items
    return items.filter((item) => item.category === activeCategory)
  }, [items, activeCategory])

  const openLightbox = (index: number) => setLightboxIndex(index)
  const closeLightbox = () => setLightboxIndex(null)

  const goNext = () => {
    if (lightboxIndex === null) return
    setLightboxIndex((prev) => (prev === null ? 0 : (prev + 1) % filtered.length))
  }

  const goPrev = () => {
    if (lightboxIndex === null) return
    setLightboxIndex((prev) => (prev === null ? 0 : (prev - 1 + filtered.length) % filtered.length))
  }

  return (
    <div>
      <div className="flex flex-wrap gap-3">
        {categories.map((category) => (
          <Button
            key={category}
            onClick={() => setActiveCategory(category)}
            variant="outline"
            className={cn(
              'rounded-none border-[#6C757D]/40 text-xs uppercase tracking-[0.2em]',
              activeCategory === category && 'border-[#E76F51] text-[#E76F51]'
            )}
          >
            {category}
          </Button>
        ))}
      </div>

      <div className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3">
        {filtered.map((item, index) => (
          <button
            key={item.title + index}
            onClick={() => openLightbox(index)}
            className="group mb-4 w-full overflow-hidden rounded-none border border-transparent transition-colors hover:border-[#E76F51]"
          >
            <Image
              src={item.src}
              alt={item.title}
              width={600}
              height={400}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              unoptimized
            />
            <div className="bg-[#1B263B] px-4 py-3 text-left">
              <p className="text-xs uppercase tracking-[0.2em] text-[#E76F51]">{item.category}</p>
              <p className="mt-1 text-sm text-white">{item.title}</p>
            </div>
          </button>
        ))}
      </div>

      {lightboxIndex !== null && filtered[lightboxIndex] && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90">
          <button
            type="button"
            onClick={closeLightbox}
            className="absolute right-6 top-6 text-white"
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>
          <Button
            onClick={goPrev}
            className="absolute left-6 bg-transparent text-white hover:bg-white/10"
          >
            <ChevronLeft className="h-6 w-6" />
          </Button>
          <div className="max-w-4xl px-6">
            <Image
              src={filtered[lightboxIndex].src}
              alt={filtered[lightboxIndex].title}
              width={1200}
              height={800}
              className="h-auto w-full object-contain"
              unoptimized
            />
            <div className="mt-4 text-center text-white">
              <p className="text-xs uppercase tracking-[0.2em] text-[#E76F51]">
                {filtered[lightboxIndex].category}
              </p>
              <h4 className="mt-2 text-lg font-semibold uppercase tracking-widest">
                {filtered[lightboxIndex].title}
              </h4>
            </div>
          </div>
          <Button
            onClick={goNext}
            className="absolute right-6 bg-transparent text-white hover:bg-white/10"
          >
            <ChevronRight className="h-6 w-6" />
          </Button>
        </div>
      )}
    </div>
  )
}

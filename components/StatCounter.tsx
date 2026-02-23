'use client'

import { useEffect, useRef, useState } from 'react'

interface StatCounterProps {
  value?: number
  label?: string
  durationMs?: number
}

export default function StatCounter({
  value = 120,
  label = 'Luxury Projects Delivered',
  durationMs = 1600,
}: Partial<StatCounterProps>) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    let observer: IntersectionObserver | null = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const start = performance.now()
            const animate = (time: number) => {
              const progress = Math.min((time - start) / durationMs, 1)
              setCount(Math.floor(progress * value))
              if (progress < 1) requestAnimationFrame(animate)
            }
            requestAnimationFrame(animate)
            observer?.disconnect()
          }
        })
      },
      { threshold: 0.4 }
    )

    observer.observe(node)

    return () => observer?.disconnect()
  }, [value, durationMs])

  return (
    <div ref={ref} className="rounded-none border border-border bg-white px-6 py-8 text-center">
      <div className="text-3xl font-semibold uppercase tracking-widest text-[#1B263B]">{count}+</div>
      <p className="mt-2 text-xs uppercase tracking-[0.2em] text-[#6C757D]">{label}</p>
    </div>
  )
}

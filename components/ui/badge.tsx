import * as React from 'react'
import { cn } from '@/lib/utils'

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {}

export default function Badge({ className = '', ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-none border border-transparent bg-[#1B263B] px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white',
        className
      )}
      {...props}
    />
  )
}

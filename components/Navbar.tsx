'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Menu, X, Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface NavItem {
  label: string
  href: string
}

interface NavbarProps {
  logoText?: string
  navItems?: NavItem[]
  ctaLabel?: string
  ctaHref?: string
  transparentOnTop?: boolean
}

export default function Navbar({
  logoText = 'Atelier Forme',
  navItems = [
    { label: 'Services', href: '#services' },
    { label: 'Projects', href: '#projects' },
    { label: 'Process', href: '#process' },
    { label: 'Team', href: '#team' },
    { label: 'Contact', href: '#contact' },
  ],
  ctaLabel = 'Free Estimate',
  ctaHref = '#estimate',
  transparentOnTop = true,
}: Partial<NavbarProps>) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed top-0 z-50 w-full transition-colors duration-500',
        transparentOnTop && !scrolled ? 'bg-transparent' : 'bg-[#1B263B]/95 backdrop-blur'
      )}
    >
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-6">
        <Link href="/" className="text-lg font-semibold uppercase tracking-widest text-white">
          {logoText}
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80 transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Button asChild className="rounded-none bg-[#E76F51] px-8 py-4 text-xs uppercase tracking-[0.2em] text-white">
            <Link href={ctaHref}>
              <Phone className="mr-2 h-4 w-4" />
              {ctaLabel}
            </Link>
          </Button>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setOpen((prev) => !prev)}
          className="md:hidden"
        >
          {open ? <X className="h-6 w-6 text-white" /> : <Menu className="h-6 w-6 text-white" />}
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-40 bg-[#1B263B] px-6 py-20">
          <div className="flex h-full flex-col justify-between">
            <div className="space-y-8">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block text-2xl font-semibold uppercase tracking-widest text-white"
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <Button asChild className="rounded-none bg-[#E76F51] px-8 py-4 text-xs uppercase tracking-[0.2em] text-white">
              <Link href={ctaHref}>{ctaLabel}</Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}

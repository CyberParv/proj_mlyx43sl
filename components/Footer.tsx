import Link from 'next/link'
import { Facebook, Instagram, Linkedin } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import Separator from '@/components/ui/separator'

interface FooterProps {
  logoText?: string
  offices?: { city: string; address: string }[]
  newsletterPlaceholder?: string
}

export default function Footer({
  logoText = 'Atelier Forme',
  offices = [
    { city: 'New York', address: '580 Madison Ave, Suite 2400' },
    { city: 'Chicago', address: '1120 W Lake St, Floor 5' },
    { city: 'Los Angeles', address: '900 Wilshire Blvd, Studio 12' },
  ],
  newsletterPlaceholder = 'Enter your email',
}: Partial<FooterProps>) {
  return (
    <footer className="bg-[#1B263B] text-white">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-[1.2fr_1fr_1fr_1fr]">
          <div>
            <h2 className="text-lg font-semibold uppercase tracking-[0.3em] text-[#E9C46A]">{logoText}</h2>
            <p className="mt-4 text-sm text-white/70">
              Luxury architecture and construction management for legacy spaces, crafted with precision and a
              relentlessly refined eye.
            </p>
            <div className="mt-6 flex gap-4">
              <Link href="#" className="text-white/70 hover:text-[#E9C46A]">
                <Instagram className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-white/70 hover:text-[#E9C46A]">
                <Linkedin className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-white/70 hover:text-[#E9C46A]">
                <Facebook className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {offices.map((office) => (
            <div key={office.city}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E9C46A]">{office.city}</h3>
              <p className="mt-3 text-sm text-white/70">{office.address}</p>
              <p className="mt-2 text-sm text-white/70">+1 (212) 555-0198</p>
            </div>
          ))}

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E9C46A]">Newsletter</h3>
            <p className="mt-3 text-sm text-white/70">Monthly dispatches on bespoke builds and studio insights.</p>
            <div className="mt-4 flex gap-3">
              <Input
                placeholder={newsletterPlaceholder}
                className="h-12 rounded-none border-white/20 bg-transparent text-white placeholder:text-white/40"
              />
              <Button className="rounded-none bg-[#E76F51] px-6 text-xs uppercase tracking-[0.2em] text-white">
                Join
              </Button>
            </div>
          </div>
        </div>

        <Separator className="my-10 bg-white/10" />

        <div className="flex flex-col items-center justify-between gap-4 text-xs uppercase tracking-[0.2em] text-white/60 md:flex-row">
          <span>© 2024 Atelier Forme. All rights reserved.</span>
          <span>Luxury Architecture & Construction</span>
        </div>
      </div>
    </footer>
  )
}

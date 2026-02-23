'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';

interface HeroMinimalProps {
  headline: string;
  subheadline: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  imageUrl?: string;
}

export default function HeroMinimal({
  headline = 'Build Stronger. Faster. Safer.',
  subheadline = 'Atlas Build Co. delivers commercial and residential construction with disciplined project management, safety-first crews, and proven results.',
  primaryCta = { label: 'Request a Free Estimate', href: '/contact' },
  secondaryCta = { label: 'View Our Projects', href: '/projects' },
  imageUrl = '/images/hero.jpg',
}: Partial<HeroMinimalProps>) {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto max-w-7xl px-4">
        <div className={'grid items-center gap-12 ' + (imageUrl ? 'md:grid-cols-2' : '')}>
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-primary">Licensed & Insured Builders</p>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
              {headline}
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground md:text-xl">
              {subheadline}
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button size="lg" className="px-8" asChild>
                <a href={primaryCta.href}>{primaryCta.label}</a>
              </Button>
              {secondaryCta && (
                <Button variant="outline" size="lg" className="px-8" asChild>
                  <a href={secondaryCta.href}>{secondaryCta.label}</a>
                </Button>
              )}
            </div>
          </div>
          {imageUrl && (
            <div className="relative aspect-square overflow-hidden rounded-2xl">
              <Image src={imageUrl} alt="Atlas Build Co. construction project" fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

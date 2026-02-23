# Atelier Forme

> Where Vision Meets Structure

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white) ![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwind-css&logoColor=white)

---

## About

Atelier Forme is an internationally acclaimed architecture firm creating timeless residential, commercial, and cultural spaces. Studios in New York, London, and Milan.

## Features

- Fully responsive design (mobile, tablet, desktop)
- Smooth animations and transitions
- SEO optimized with meta tags
- Hero section with call-to-action
- Customer testimonials
- Image gallery showcase
- Contact information & location

## Tech Stack

| Technology | Description |
|-----------|-------------|
| Next.js | React framework with App Router & SSR |
| React | UI component library |
| TypeScript | Type-safe JavaScript |
| Tailwind CSS | Utility-first CSS framework |

## Pages

- **Home** (`/`) — hero, content-split, projects-showcase, services-grid, process-timeline, testimonials, certifications, estimate-cta
- **Projects** (`/projects`) — hero, gallery
- **About** (`/about`) — hero, team, content-grid
- **Contact** (`/contact`) — hero, contact

## Project Structure

```
├── .env.example
├── app/
│   ├── about/
│   │   └── page.tsx
│   ├── api/
│   │   └── contact/
│   │       └── route.ts
│   ├── contact/
│   │   └── page.tsx
│   ├── error.tsx
│   ├── globals.css
│   ├── layout.tsx
│   ├── loading.tsx
│   ├── not-found.tsx
│   ├── page.tsx
│   └── projects/
│       └── page.tsx
├── components.json
├── components/
│   ├── AwardBadge.tsx
│   ├── CTABanner.tsx
│   ├── ContactForm.tsx
│   ├── FeaturesGrid.tsx
│   ├── Footer.tsx
│   ├── FooterMultiColumn.tsx
│   ├── GalleryMasonry.tsx
│   ├── HeroMinimal.tsx
│   ├── ImageGallery.tsx
│   ├── Navbar.tsx
│   ├── NavbarSticky.tsx
│   ├── ProcessStep.tsx
│   ├── ProjectCard.tsx
│   ├── SectionHeading.tsx
│   ├── ServiceCard.tsx
│   ├── StatCounter.tsx
│   ├── StatsCounter.tsx
│   ├── TeamGrid.tsx
│   ├── TeamMember.tsx
│   ├── TestimonialCarousel.tsx
│   ├── TestimonialsGrid.tsx
│   └── ui/
│       ├── badge.tsx
│       ├── button.tsx
│       ├── separator.tsx
│       └── skeleton.tsx
├── error.txt
├── lib/
│   ├── types.ts
│   ├── utils.ts
│   └── validators.ts
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.ts
└── tsconfig.json
```

## Color Palette

| Role | Color | Hex |
|------|-------|-----|
| Primary | ![#0D0D0D](https://via.placeholder.com/15/0D0D0D/000000?text=+) | `#0D0D0D` |
| Secondary | ![#C9A962](https://via.placeholder.com/15/C9A962/000000?text=+) | `#C9A962` |
| Accent | ![#2C2C2C](https://via.placeholder.com/15/2C2C2C/000000?text=+) | `#2C2C2C` |
| Background | ![#FFFFFF](https://via.placeholder.com/15/FFFFFF/000000?text=+) | `#FFFFFF` |

## Typography

- **Headings:** Playfair Display
- **Body:** Inter

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- npm, yarn, or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/CyberParv/proj_mlyx43sl.git

# Navigate to the project
cd proj_mlyx43sl

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## Deployment

The easiest way to deploy is with [Vercel](https://vercel.com):

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/CyberParv/proj_mlyx43sl)

Alternatively, you can build for production:

```bash
npm run build
npm run start
```

## License

This project is open source and available under the [MIT License](LICENSE).

---

<p align="center">
  Built with ❤️ by <a href="https://github.com/CyberParv">Codex Studio</a>
</p>

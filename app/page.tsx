import HeroMinimal from "@/components/HeroMinimal";
import FeaturesGrid from "@/components/FeaturesGrid";
import GalleryMasonry from "@/components/GalleryMasonry";
import StatsCounter from "@/components/StatsCounter";
import TestimonialsGrid from "@/components/TestimonialsGrid";
import CTABanner from "@/components/CTABanner";
import TeamGrid from "@/components/TeamGrid";
import ContactForm from "@/components/ContactForm";
import AwardBadge from "@/components/AwardBadge";

export default function HomePage() {
  return (
    <main>
      <section className="pt-24 md:pt-32">
        <HeroMinimal
          headline="Architecture That Transcends Time"
          subheadline="For over two decades, Atelier Forme has crafted residential and commercial spaces that harmonize bold vision with timeless elegance. Based in Manhattan, serving discerning clients worldwide."
          primaryCta={{ label: "View Our Portfolio", href: "/projects" }}
          secondaryCta={{ label: "Schedule Consultation", href: "/contact" }}
          imageUrl="/images/hero.jpg"
        />
      </section>

      <section className="py-24 md:py-32 bg-neutral-50">
        <StatsCounter
          stats={[
            { value: "23", label: "Years of Excellence" },
            { value: "127", label: "Award-Winning Projects" },
            { value: "12", label: "Countries" },
          ]}
        />
      </section>

      <section className="py-24 md:py-32">
        <FeaturesGrid
          badge="Expertise"
          headline="Our Services"
          subheadline="Bespoke architectural services for discerning clients worldwide."
          features={[
            {
              icon: "Home",
              title: "Residential Architecture",
              description:
                "Bespoke homes and estates designed around your lifestyle, from urban penthouses to countryside retreats.",
            },
            {
              icon: "Building2",
              title: "Commercial Design",
              description:
                "Office towers, retail spaces, and hospitality venues that elevate brands and inspire productivity.",
            },
            {
              icon: "Layers",
              title: "Interior Architecture",
              description:
                "Comprehensive interior design services that extend our architectural vision into every detail.",
            },
            {
              icon: "Landmark",
              title: "Historic Preservation",
              description:
                "Sensitive restoration and adaptive reuse of heritage structures for contemporary living.",
            },
          ]}
        />
      </section>

      <section className="py-24 md:py-32 bg-neutral-50">
        <GalleryMasonry
          headline="Selected Works"
          subheadline="Portfolio"
          images={[
            {
              url: "/images/gallery.jpg?project=meridian",
              alt: "The Meridian Residence exterior",
              caption: "The Meridian Residence — Hamptons, NY",
            },
            {
              url: "/images/about.jpg?project=vertex",
              alt: "Vertex Tower skyline view",
              caption: "Vertex Tower — Miami, FL",
            },
            {
              url: "/images/team.jpg?project=lumina",
              alt: "Casa Lumina courtyard",
              caption: "Casa Lumina — Tuscany, Italy",
            },
            {
              url: "/images/hero.jpg?project=foundry",
              alt: "The Foundry Collective interior",
              caption: "The Foundry Collective — Brooklyn, NY",
            },
          ]}
        />
      </section>

      <section className="py-24 md:py-32">
        <TestimonialsGrid
          headline="Client Voices"
          subheadline="Testimonials"
          testimonials={[
            {
              quote:
                "Atelier Forme didn't just design our home—they understood how we wanted to live and created spaces that make every day feel extraordinary.",
              name: "Victoria & James Hartwell",
              title: "The Meridian Residence",
              avatarUrl: "/images/team.jpg?testimonial=hartwell",
            },
            {
              quote:
                "Their ability to balance aesthetic ambition with commercial viability resulted in a building that's become an icon.",
              name: "Richard Chen",
              title: "CEO, Apex Development Group",
              avatarUrl: "/images/gallery.jpg?testimonial=chen",
            },
            {
              quote:
                "They honored the building's 400-year history while making it perfect for modern living.",
              name: "Contessa Elena Marchetti",
              title: "Casa Lumina, Tuscany",
              avatarUrl: "/images/about.jpg?testimonial=marchetti",
            },
          ]}
        />
      </section>

      <section className="py-24 md:py-32 bg-neutral-950 text-white">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="mb-12">
            <h2 className="text-3xl md:text-5xl font-semibold">Recognition</h2>
            <p className="mt-4 text-neutral-300">
              Awards and affiliations that reflect our commitment to excellence.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <AwardBadge />
            <AwardBadge />
            <AwardBadge />
            <AwardBadge />
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <TeamGrid
          headline="Leadership"
          subheadline="Our Principals"
          members={[
            {
              name: "Marcus Delacroix",
              title: "Founding Principal",
              imageUrl: "/images/team.jpg?member=marcus",
              bio: "A graduate of Yale School of Architecture and the École des Beaux-Arts, Marcus founded Atelier Forme with a vision to create architecture that speaks to both heritage and innovation.",
            },
            {
              name: "Sofia Andersson",
              title: "Design Principal",
              imageUrl: "/images/gallery.jpg?member=sofia",
              bio: "Sofia brings 18 years of experience from leading practices in Stockholm and London with a focus on sustainable design and material innovation.",
            },
            {
              name: "David Okonkwo",
              title: "Principal, Commercial",
              imageUrl: "/images/about.jpg?member=david",
              bio: "David leads our commercial practice, bringing complex mixed-use and high-rise projects to life with a background in structural engineering.",
            },
            {
              name: "Isabella Romano",
              title: "Principal, Interiors",
              imageUrl: "/images/hero.jpg?member=isabella",
              bio: "Isabella directs our interior architecture studio, translating architectural concepts into refined, tactile interiors.",
            },
          ]}
        />
      </section>

      <section className="py-24 md:py-32 bg-neutral-50">
        <ContactForm
          headline="Start a Conversation"
          subheadline="Share your vision and our studio will follow up with a curated consultation."
          contactInfo={[
            { icon: "Phone", label: "Phone", value: "+1 (212) 555-0147" },
            { icon: "Mail", label: "Email", value: "studio@atelierforme.com" },
            { icon: "MapPin", label: "Studio", value: "421 West 54th Street, New York" },
          ]}
        />
      </section>

      <section className="py-24 md:py-32">
        <CTABanner
          headline="Begin Your Project"
          description="Let's create something extraordinary together. Schedule a consultation to discuss your vision."
          ctaLabel="Request Consultation"
          ctaHref="/contact"
          secondaryCtaLabel="View Our Process"
          secondaryCtaHref="/about#process"
        />
      </section>
    </main>
  );
}

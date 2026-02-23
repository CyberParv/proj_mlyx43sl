import HeroMinimal from "@/components/HeroMinimal";
import GalleryMasonry from "@/components/GalleryMasonry";

export default function ProjectsPage() {
  return (
    <main>
      <section className="pt-24 md:pt-32">
        <HeroMinimal
          headline="Our Portfolio"
          subheadline="A curated collection of residential, commercial, and cultural projects spanning two decades of architectural excellence."
          primaryCta={{ label: "Schedule Consultation", href: "/contact" }}
          imageUrl="/images/hero.jpg"
        />
      </section>

      <section className="py-24 md:py-32 bg-neutral-50">
        <GalleryMasonry
          headline="Projects Gallery"
          subheadline="Explore a selection of our most celebrated spaces."
          images={[
            {
              url: "/images/gallery.jpg?portfolio=meridian",
              alt: "The Meridian Residence",
              caption: "The Meridian Residence — Hamptons, NY",
            },
            {
              url: "/images/about.jpg?portfolio=vertex",
              alt: "Vertex Tower",
              caption: "Vertex Tower — Miami, FL",
            },
            {
              url: "/images/team.jpg?portfolio=lumina",
              alt: "Casa Lumina",
              caption: "Casa Lumina — Tuscany, Italy",
            },
            {
              url: "/images/hero.jpg?portfolio=foundry",
              alt: "The Foundry Collective",
              caption: "The Foundry Collective — Brooklyn, NY",
            },
          ]}
        />
      </section>
    </main>
  );
}

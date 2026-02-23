import HeroMinimal from "@/components/HeroMinimal";
import TeamGrid from "@/components/TeamGrid";
import FeaturesGrid from "@/components/FeaturesGrid";
import StatsCounter from "@/components/StatsCounter";

export default function AboutPage() {
  return (
    <main>
      <section className="pt-24 md:pt-32">
        <HeroMinimal
          headline="The Atelier"
          subheadline="Founded in 2001 by Marcus Delacroix, Atelier Forme has grown from a boutique Manhattan studio to an internationally recognized architecture practice with offices in New York, London, and Milan."
          primaryCta={{ label: "View Our Portfolio", href: "/projects" }}
          secondaryCta={{ label: "Contact the Studio", href: "/contact" }}
          imageUrl="/images/about.jpg"
        />
      </section>

      <section className="py-24 md:py-32 bg-neutral-50">
        <StatsCounter
          stats={[
            { value: "2001", label: "Founded" },
            { value: "3", label: "Global Studios" },
            { value: "48", label: "Design Awards" },
          ]}
        />
      </section>

      <section className="py-24 md:py-32">
        <TeamGrid
          headline="Leadership"
          subheadline="Our Principals"
          members={[
            {
              name: "Marcus Delacroix",
              title: "Founding Principal",
              imageUrl: "/images/team.jpg?about=marcus",
              bio: "Marcus founded Atelier Forme with a vision to create architecture that speaks to both heritage and innovation.",
            },
            {
              name: "Sofia Andersson",
              title: "Design Principal",
              imageUrl: "/images/gallery.jpg?about=sofia",
              bio: "Sofia leads our design studio with expertise in sustainable design and material innovation.",
            },
            {
              name: "David Okonkwo",
              title: "Principal, Commercial",
              imageUrl: "/images/about.jpg?about=david",
              bio: "David leads complex mixed-use and high-rise projects with structural precision and clarity.",
            },
            {
              name: "Isabella Romano",
              title: "Principal, Interiors",
              imageUrl: "/images/hero.jpg?about=isabella",
              bio: "Isabella directs our interior architecture studio, translating architectural concepts into refined interiors.",
            },
          ]}
        />
      </section>

      <section className="py-24 md:py-32 bg-neutral-50">
        <FeaturesGrid
          badge="What Guides Us"
          headline="Our Values"
          subheadline="Principles that shape every Atelier Forme commission."
          features={[
            {
              icon: "Infinity",
              title: "Timeless Over Trendy",
              description:
                "We design buildings meant to endure—aesthetically, structurally, and environmentally.",
            },
            {
              icon: "Ruler",
              title: "Craft & Precision",
              description:
                "Every detail matters, from the macro scale of urban context to the micro scale of material joints.",
            },
            {
              icon: "Users",
              title: "Collaborative Spirit",
              description:
                "Great architecture emerges from dialogue with clients, consultants, and craftspeople.",
            },
          ]}
        />
      </section>
    </main>
  );
}

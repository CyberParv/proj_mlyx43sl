import HeroMinimal from "@/components/HeroMinimal";
import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <main>
      <section className="pt-24 md:pt-32">
        <HeroMinimal
          headline="Let's Talk"
          subheadline="Whether you're envisioning a new home, planning a commercial development, or exploring a renovation, we'd love to hear about your project."
          primaryCta={{ label: "Send Inquiry", href: "#contact-form" }}
          imageUrl="/images/hero.jpg"
        />
      </section>

      <section id="contact-form" className="py-24 md:py-32 bg-neutral-50">
        <ContactForm
          headline="Start a Conversation"
          subheadline="Connect with our global studios to begin shaping your vision."
          contactInfo={[
            { icon: "MapPin", label: "New York", value: "421 West 54th Street, Suite 12A" },
            { icon: "MapPin", label: "London", value: "14 Clerkenwell Close, EC1R 0DU" },
            { icon: "MapPin", label: "Milan", value: "Via Tortona 27, 20144 Milano" },
          ]}
        />
      </section>
    </main>
  );
}

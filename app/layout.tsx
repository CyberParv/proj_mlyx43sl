import "./globals.css";
import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import NavbarSticky from "@/components/NavbarSticky";
import FooterMultiColumn from "@/components/FooterMultiColumn";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Atelier Forme | Luxury Architecture & Design",
  description:
    "Atelier Forme is an internationally acclaimed architecture firm creating timeless residential, commercial, and cultural spaces. Studios in New York, London, and Milan.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-white text-neutral-950">
        <NavbarSticky
          logo="Atelier Forme"
          navItems={[
            { label: "Projects", href: "/projects" },
            { label: "About", href: "/about" },
            { label: "Contact", href: "/contact" },
          ]}
          ctaLabel="Schedule Consultation"
          ctaHref="/contact"
        />
        {children}
        <FooterMultiColumn
          brand="Atelier Forme"
          description="Luxury architecture studio crafting timeless spaces across residential, commercial, and cultural commissions."
          columns={[
            {
              title: "Studios",
              links: [
                { label: "New York", href: "/contact" },
                { label: "London", href: "/contact" },
                { label: "Milan", href: "/contact" },
              ],
            },
            {
              title: "Explore",
              links: [
                { label: "Projects", href: "/projects" },
                { label: "About", href: "/about" },
                { label: "Contact", href: "/contact" },
              ],
            },
            {
              title: "Connect",
              links: [
                { label: "studio@atelierforme.com", href: "mailto:studio@atelierforme.com" },
                { label: "+1 (212) 555-0147", href: "tel:+12125550147" },
              ],
            },
          ]}
          copyright="© 2025 Atelier Forme. All rights reserved."
        />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { CTABanner } from "../components/CTABanner";
import { Footer } from "../components/Footer";
import { Navbar } from "../components/Navbar";
import { ServiceCard } from "../components/ServiceCard";
import { TestimonialsSection } from "../components/TestimonialsSection";
import { services } from "../data/services";

export const metadata: Metadata = {
  title: "Dental Services in San Jose | Hillsdale Dental Care",
  description:
    "Explore the full range of services at Hillsdale Dental Care — from implants and crowns to teeth whitening, laser gum therapy, root canals, and dental exams. San Jose since 1975.",
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main>
        <section
          style={{
            background: "var(--gradient-hero)",
            paddingBlock: "var(--space-20)",
            marginTop: "calc(-1 * var(--space-20))",
            paddingTop: "calc(var(--space-20) + 80px)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              top: "-120px",
              right: "-140px",
              width: "380px",
              height: "380px",
              background:
                "radial-gradient(circle, rgba(122, 151, 129, 0.22) 0%, rgba(246, 241, 231, 0) 70%)",
            }}
          />
          <div className="page-container" style={{ position: "relative", maxWidth: 760 }}>
            <p className="eyebrow" style={{ marginBottom: "var(--space-4)" }}>
              Our Services
            </p>
            <h1
              style={{
                fontSize: "var(--text-display)",
                lineHeight: "var(--leading-tight)",
                color: "var(--color-sage-900)",
                marginBottom: "var(--space-6)",
                fontWeight: 600,
              }}
            >
              Every treatment, delivered with care.
            </h1>
            <p
              style={{
                fontSize: "var(--text-body-lg)",
                color: "var(--color-ink-soft)",
                lineHeight: "var(--leading-relaxed)",
                maxWidth: 640,
              }}
            >
              From the first cleaning to the most complex restoration, we approach every
              service with the same philosophy: take time, explain clearly, and never rush a
              decision that shapes your smile for years to come. Below is the full range of
              care you can expect at Hillsdale Dental Care.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="page-container">
            <div
              className="grid"
              style={{
                gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                gap: "var(--space-6)",
              }}
            >
              {services.map((service) => (
                <ServiceCard key={service.slug} service={service} variant="detailed" />
              ))}
            </div>
          </div>
        </section>

        <TestimonialsSection />
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}

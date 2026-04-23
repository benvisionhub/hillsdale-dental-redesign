import Link from "next/link";
import { services } from "../data/services";
import { ArrowRightIcon } from "./Icons";
import { ServiceCard } from "./ServiceCard";

export function ServicesPreview() {
  return (
    <section id="services" className="section">
      <div className="page-container">
        <header
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between"
          style={{ gap: "var(--space-6)", marginBottom: "var(--space-12)" }}
        >
          <div style={{ maxWidth: 620 }}>
            <p className="eyebrow" style={{ marginBottom: "var(--space-3)" }}>
              Our Services
            </p>
            <h2 style={{ fontSize: "var(--text-h1)" }}>
              Comprehensive dentistry, delivered with heart.
            </h2>
          </div>
          <p
            style={{
              color: "var(--color-ink-soft)",
              maxWidth: 420,
              lineHeight: "var(--leading-relaxed)",
            }}
          >
            From routine exams to advanced cosmetic and restorative care, every treatment is
            tailored to the person in the chair.
          </p>
        </header>

        <div
          className="grid"
          style={{
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "var(--space-6)",
          }}
        >
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>

        <div style={{ marginTop: "var(--space-12)", textAlign: "center" }}>
          <Link
            href="/services"
            className="inline-flex items-center"
            style={{
              gap: "var(--space-2)",
              color: "var(--color-sage-700)",
              fontWeight: 600,
            }}
          >
            See all services <ArrowRightIcon size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

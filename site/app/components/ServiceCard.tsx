import { ArrowRightIcon, ServiceIcon } from "./Icons";
import type { Service } from "../data/services";

type Variant = "preview" | "detailed";

export function ServiceCard({
  service,
  variant = "preview",
}: {
  service: Service;
  variant?: Variant;
}) {
  const body = variant === "detailed" ? service.description : service.summary;

  return (
    <article className="card card-hoverable flex flex-col" style={{ gap: "var(--space-4)" }}>
      <span
        className="inline-flex items-center justify-center"
        style={{
          width: 56,
          height: 56,
          borderRadius: "var(--radius-md)",
          background: "var(--color-sage-100)",
          color: "var(--color-sage-700)",
          marginBottom: "var(--space-2)",
        }}
      >
        <ServiceIcon name={service.icon} size={28} />
      </span>
      <h3
        className="font-display"
        style={{
          fontSize: "var(--text-h3)",
          color: "var(--color-sage-900)",
          fontWeight: 600,
        }}
      >
        {service.name}
      </h3>
      <p
        style={{
          color: "var(--color-ink-soft)",
          lineHeight: "var(--leading-relaxed)",
        }}
      >
        {body}
      </p>
      <a
        href="tel:+14082672550"
        className="inline-flex items-center"
        style={{
          marginTop: "auto",
          gap: "var(--space-2)",
          color: "var(--color-sage-700)",
          fontWeight: 600,
          fontSize: "var(--text-sm)",
          letterSpacing: "0.02em",
          paddingTop: "var(--space-4)",
        }}
      >
        Ask about this service
        <ArrowRightIcon size={14} />
      </a>
    </article>
  );
}

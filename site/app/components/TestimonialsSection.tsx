import { testimonials } from "../data/testimonials";
import { QuoteIcon, StarIcon } from "./Icons";

export function TestimonialsSection({ variant = "full" }: { variant?: "full" | "strip" }) {
  const items = variant === "strip" ? testimonials.slice(0, 2) : testimonials;

  return (
    <section
      id="reviews"
      className="section"
      style={{ background: "var(--color-cream)" }}
    >
      <div className="page-container">
        <header
          style={{
            textAlign: "center",
            maxWidth: 720,
            margin: "0 auto var(--space-12)",
          }}
        >
          <p className="eyebrow" style={{ marginBottom: "var(--space-3)" }}>
            Patient stories
          </p>
          <h2 style={{ fontSize: "var(--text-h1)", marginBottom: "var(--space-4)" }}>
            Five stars, hundreds of times over.
          </h2>
          <p
            style={{
              color: "var(--color-ink-soft)",
              fontSize: "var(--text-body-lg)",
              lineHeight: "var(--leading-relaxed)",
            }}
          >
            A <strong style={{ color: "var(--color-ink)" }}>4.91-star average across 646 reviews</strong> —
            from the neighbors who know us best.
          </p>
        </header>

        <div
          className="grid"
          style={{
            gridTemplateColumns:
              variant === "strip"
                ? "repeat(auto-fit, minmax(320px, 1fr))"
                : "repeat(auto-fit, minmax(360px, 1fr))",
            gap: "var(--space-6)",
          }}
        >
          {items.map((t) => (
            <figure
              key={t.author}
              className="card"
              style={{
                background: "var(--color-cream-light)",
                position: "relative",
                display: "flex",
                flexDirection: "column",
                gap: "var(--space-4)",
              }}
            >
              <QuoteIcon
                size={28}
                style={{ color: "var(--color-terracotta)", opacity: 0.8 }}
              />
              <div
                className="flex items-center"
                style={{ gap: "2px", color: "var(--color-gold)" }}
                aria-label={`${t.rating} out of 5 stars`}
              >
                {Array.from({ length: t.rating }).map((_, i) => (
                  <StarIcon key={i} size={16} />
                ))}
              </div>
              <blockquote
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.125rem",
                  lineHeight: "var(--leading-snug)",
                  color: "var(--color-sage-900)",
                  fontWeight: 500,
                  margin: 0,
                }}
              >
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption
                className="flex items-center justify-between"
                style={{
                  marginTop: "auto",
                  paddingTop: "var(--space-4)",
                  borderTop: "1px solid var(--color-line)",
                }}
              >
                <span
                  style={{
                    fontWeight: 700,
                    color: "var(--color-ink)",
                  }}
                >
                  {t.author}
                </span>
                <span
                  style={{
                    fontSize: "var(--text-xs)",
                    color: "var(--color-ink-soft)",
                    letterSpacing: "var(--tracking-widest)",
                    textTransform: "uppercase",
                  }}
                >
                  via {t.source}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

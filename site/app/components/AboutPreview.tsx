export function AboutPreview() {
  return (
    <section id="about" className="section section-cream">
      <div
        className="page-container grid"
        style={{
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "var(--space-16)",
          alignItems: "center",
        }}
      >
        <div>
          <p className="eyebrow" style={{ marginBottom: "var(--space-3)" }}>
            Our Story
          </p>
          <h2
            style={{
              fontSize: "var(--text-h1)",
              marginBottom: "var(--space-6)",
            }}
          >
            Fifty years of care, still rooted on Hillsdale Avenue.
          </h2>
          <div
            style={{
              color: "var(--color-ink-soft)",
              lineHeight: "var(--leading-relaxed)",
              display: "flex",
              flexDirection: "column",
              gap: "var(--space-4)",
            }}
          >
            <p>
              Hillsdale Dental Care was founded in <strong style={{ color: "var(--color-ink)" }}>1975</strong>{" "}
              by Dr.&nbsp;Ralph Stanley, a San Jose dentist who believed that good dentistry
              begins with genuinely knowing your patients. That philosophy has guided the
              practice for five decades — and it still does.
            </p>
            <p>
              Today, the practice is led by <strong style={{ color: "var(--color-ink)" }}>Dr.&nbsp;Roge Jacob</strong>{" "}
              and <strong style={{ color: "var(--color-ink)" }}>Dr.&nbsp;Magdalena Azzarelli</strong>. Together they
              combine decades of clinical expertise with modern tools, quiet confidence, and
              the kind of unhurried bedside manner you remember. Generations of San Jose
              families have made Hillsdale Dental Care their dental home; we'd be honored to
              be yours.
            </p>
          </div>
        </div>

        <div
          aria-hidden="true"
          style={{
            background: "var(--gradient-about)",
            borderRadius: "var(--radius-lg)",
            aspectRatio: "4 / 5",
            position: "relative",
            overflow: "hidden",
            boxShadow: "var(--shadow-md)",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(circle at 30% 20%, rgba(251, 248, 241, 0.4) 0%, transparent 55%)",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "flex-end",
              padding: "var(--space-10)",
            }}
          >
            <blockquote
              style={{
                color: "var(--color-sage-900)",
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-h2)",
                lineHeight: "var(--leading-snug)",
                fontWeight: 500,
              }}
            >
              &ldquo;The same warmth that welcomed patients in 1975 still welcomes them
              today.&rdquo;
              <footer
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "var(--text-sm)",
                  fontWeight: 600,
                  letterSpacing: "var(--tracking-widest)",
                  textTransform: "uppercase",
                  color: "var(--color-sage-700)",
                  marginTop: "var(--space-4)",
                }}
              >
                — Hillsdale Dental Care
              </footer>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}

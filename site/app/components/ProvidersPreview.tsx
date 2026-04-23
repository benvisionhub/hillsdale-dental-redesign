const providers = [
  {
    name: "Dr. Roge Jacob, DDS",
    role: "Lead Dentist",
    bio: "Dr. Jacob leads general, cosmetic, and restorative care at Hillsdale Dental Care. Patients consistently describe his approach as calm, meticulous, and genuinely kind — the hallmarks of the practice for decades.",
    initials: "RJ",
  },
  {
    name: "Dr. Magdalena Azzarelli, DDS",
    role: "Dentist",
    bio: "Dr. Azzarelli focuses on preventive dentistry and gentle, conservative treatment planning. Fluent in both clinical detail and patient comfort, she's a favorite among families and first-time visitors.",
    initials: "MA",
  },
];

export function ProvidersPreview() {
  return (
    <section id="providers" className="section">
      <div className="page-container">
        <header
          style={{
            textAlign: "center",
            maxWidth: 640,
            margin: "0 auto var(--space-12)",
          }}
        >
          <p className="eyebrow" style={{ marginBottom: "var(--space-3)" }}>
            Meet your dentists
          </p>
          <h2 style={{ fontSize: "var(--text-h1)", marginBottom: "var(--space-4)" }}>
            Two trusted hands, one unhurried chair.
          </h2>
          <p
            style={{
              color: "var(--color-ink-soft)",
              fontSize: "var(--text-body-lg)",
              lineHeight: "var(--leading-relaxed)",
            }}
          >
            Every patient sees a doctor who takes the time to listen, explain, and plan care
            alongside you.
          </p>
        </header>

        <div
          className="grid"
          style={{
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "var(--space-8)",
          }}
        >
          {providers.map((p) => (
            <article
              key={p.name}
              className="card card-hoverable"
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: "var(--space-5)",
                background: "var(--color-cream-light)",
              }}
            >
              <div
                aria-hidden="true"
                className="flex items-center justify-center"
                style={{
                  width: 96,
                  height: 96,
                  borderRadius: "var(--radius-full)",
                  background: "var(--gradient-avatar)",
                  color: "var(--color-sage-900)",
                  fontFamily: "var(--font-display)",
                  fontSize: "1.75rem",
                  fontWeight: 600,
                  border: "1px solid var(--color-sage-200)",
                  boxShadow: "var(--shadow-xs)",
                }}
              >
                {p.initials}
              </div>
              <div>
                <h3
                  style={{
                    fontSize: "var(--text-h3)",
                    color: "var(--color-sage-900)",
                    marginBottom: "var(--space-1)",
                    fontWeight: 600,
                  }}
                >
                  {p.name}
                </h3>
                <p
                  style={{
                    fontSize: "var(--text-sm)",
                    letterSpacing: "var(--tracking-widest)",
                    textTransform: "uppercase",
                    color: "var(--color-sage-700)",
                    fontWeight: 700,
                  }}
                >
                  {p.role}
                </p>
              </div>
              <p
                style={{
                  color: "var(--color-ink-soft)",
                  lineHeight: "var(--leading-relaxed)",
                }}
              >
                {p.bio}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

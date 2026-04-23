import { EmergencyIcon, HeritageIcon, StarBadgeIcon } from "./Icons";

const signals = [
  {
    icon: HeritageIcon,
    metric: "50+ Years",
    label: "Serving San Jose families since 1975",
  },
  {
    icon: StarBadgeIcon,
    metric: "4.91 / 5",
    label: "Google & Yelp rating across 646 reviews",
  },
  {
    icon: EmergencyIcon,
    metric: "Same-Day",
    label: "Emergency appointments available",
  },
];

export function TrustSignalsStrip() {
  return (
    <section className="section-sage" style={{ paddingBlock: "var(--space-12)" }}>
      <div className="page-container">
        <ul
          className="grid"
          style={{
            listStyle: "none",
            padding: 0,
            margin: 0,
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "var(--space-8)",
          }}
        >
          {signals.map(({ icon: Icon, metric, label }) => (
            <li
              key={metric}
              className="flex items-start"
              style={{ gap: "var(--space-4)" }}
            >
              <span
                className="inline-flex items-center justify-center shrink-0"
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: "var(--radius-full)",
                  background: "var(--color-cream-light)",
                  color: "var(--color-sage-700)",
                  border: "1px solid var(--color-sage-200)",
                }}
              >
                <Icon size={22} />
              </span>
              <div>
                <p
                  className="font-display"
                  style={{
                    fontSize: "var(--text-h3)",
                    color: "var(--color-sage-900)",
                    marginBottom: "var(--space-1)",
                    fontWeight: 600,
                  }}
                >
                  {metric}
                </p>
                <p
                  style={{
                    color: "var(--color-ink-soft)",
                    fontSize: "var(--text-sm)",
                    lineHeight: "var(--leading-normal)",
                  }}
                >
                  {label}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

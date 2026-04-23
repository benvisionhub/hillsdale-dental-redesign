import { EmergencyIcon, HeritageIcon, PhoneIcon, StarBadgeIcon } from "./Icons";

export function Hero() {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        background: "var(--gradient-hero)",
        paddingBlock: "var(--space-20)",
        marginTop: "calc(-1 * var(--space-20))",
        paddingTop: "calc(var(--space-20) + 80px)",
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "-120px",
          right: "-160px",
          width: "440px",
          height: "440px",
          background:
            "radial-gradient(circle, rgba(122, 151, 129, 0.25) 0%, rgba(246, 241, 231, 0) 70%)",
          filter: "blur(4px)",
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "-180px",
          left: "-120px",
          width: "360px",
          height: "360px",
          background:
            "radial-gradient(circle, rgba(199, 125, 90, 0.15) 0%, rgba(246, 241, 231, 0) 70%)",
          filter: "blur(4px)",
        }}
      />

      <div className="page-container relative" style={{ zIndex: 1 }}>
        <div style={{ maxWidth: 760 }}>
          <p className="eyebrow" style={{ marginBottom: "var(--space-5)" }}>
            Family + Cosmetic Dentistry · San Jose since 1975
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
            Quality Care You Can <em style={{ color: "var(--color-sage-700)", fontStyle: "italic" }}>Smile</em> About
          </h1>
          <p
            style={{
              fontSize: "var(--text-body-lg)",
              color: "var(--color-ink-soft)",
              maxWidth: 620,
              marginBottom: "var(--space-10)",
              lineHeight: "var(--leading-relaxed)",
            }}
          >
            For fifty years, families across San Jose have trusted Hillsdale Dental Care for
            gentle, meticulous dentistry. Today, Dr.&nbsp;Roge Jacob and Dr.&nbsp;Magdalena
            Azzarelli carry that tradition forward with modern techniques, same-day emergency
            care, and a team that treats every patient like a neighbor.
          </p>

          <div
            className="flex flex-wrap"
            style={{ gap: "var(--space-4)", marginBottom: "var(--space-12)" }}
          >
            <a href="tel:+14082672550" className="btn btn-primary">
              Book an Appointment
            </a>
            <a href="tel:+14082672550" className="btn btn-ghost">
              <PhoneIcon size={18} /> Call 408-267-2550
            </a>
          </div>

          <ul
            className="flex flex-wrap"
            style={{ gap: "var(--space-3)", listStyle: "none", padding: 0, margin: 0 }}
          >
            <TrustChip
              icon={<StarBadgeIcon size={18} />}
              label="4.91 Stars"
              sub="646 reviews"
            />
            <TrustChip
              icon={<HeritageIcon size={18} />}
              label="50+ Years"
              sub="Since 1975"
            />
            <TrustChip
              icon={<EmergencyIcon size={18} />}
              label="Emergency Care"
              sub="Same-day appointments"
            />
          </ul>
        </div>
      </div>
    </section>
  );
}

function TrustChip({
  icon,
  label,
  sub,
}: {
  icon: React.ReactNode;
  label: string;
  sub: string;
}) {
  return (
    <li
      className="inline-flex items-center"
      style={{
        gap: "var(--space-3)",
        background: "var(--color-cream-light)",
        border: "1px solid var(--color-line)",
        borderRadius: "var(--radius-full)",
        padding: "var(--space-3) var(--space-5)",
        boxShadow: "var(--shadow-xs)",
      }}
    >
      <span style={{ color: "var(--color-sage-700)", display: "inline-flex" }}>{icon}</span>
      <span
        style={{
          fontFamily: "var(--font-body)",
          fontSize: "var(--text-sm)",
          color: "var(--color-ink)",
          fontWeight: 700,
          letterSpacing: "0.01em",
        }}
      >
        {label}
      </span>
      <span
        style={{
          fontSize: "var(--text-xs)",
          color: "var(--color-ink-soft)",
        }}
      >
        {sub}
      </span>
    </li>
  );
}

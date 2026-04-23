import { PhoneIcon } from "./Icons";

export function CTABanner() {
  return (
    <section
      id="contact"
      className="section"
      style={{
        background: "var(--gradient-cta)",
        color: "var(--color-cream-light)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "-160px",
          right: "-120px",
          width: "420px",
          height: "420px",
          background:
            "radial-gradient(circle, rgba(201, 215, 204, 0.15) 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "-180px",
          left: "-140px",
          width: "380px",
          height: "380px",
          background:
            "radial-gradient(circle, rgba(199, 125, 90, 0.18) 0%, transparent 70%)",
        }}
      />
      <div
        className="page-container"
        style={{
          position: "relative",
          zIndex: 1,
          textAlign: "center",
          maxWidth: 720,
        }}
      >
        <p
          className="eyebrow"
          style={{ color: "var(--color-sage-200)", marginBottom: "var(--space-4)" }}
        >
          Book your visit
        </p>
        <h2
          style={{
            fontSize: "var(--text-h1)",
            color: "var(--color-cream-light)",
            marginBottom: "var(--space-6)",
          }}
        >
          Ready to Smile? Book Your Visit Today.
        </h2>
        <p
          style={{
            color: "rgba(251, 248, 241, 0.85)",
            fontSize: "var(--text-body-lg)",
            marginBottom: "var(--space-10)",
            lineHeight: "var(--leading-relaxed)",
          }}
        >
          Whether it's a routine cleaning, a cosmetic consult, or a same-day emergency,
          our team is ready to welcome you.
        </p>
        <div
          className="flex flex-wrap justify-center"
          style={{ gap: "var(--space-4)" }}
        >
          <a href="tel:+14082672550" className="btn btn-cream">
            <PhoneIcon size={18} /> Call 408-267-2550
          </a>
          <a href="tel:+14082672550" className="btn btn-cream-ghost">
            Book Online
          </a>
        </div>
      </div>
    </section>
  );
}

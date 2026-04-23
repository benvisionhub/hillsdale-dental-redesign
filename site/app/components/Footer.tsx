import Link from "next/link";
import { ClockIcon, PhoneIcon } from "./Icons";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/#providers", label: "Providers" },
  { href: "/#reviews", label: "Reviews" },
  { href: "/#contact", label: "Contact" },
];

const insurances = [
  "Aetna",
  "Anthem",
  "Blue Cross Blue Shield",
  "Cigna",
  "Delta Dental",
  "Humana",
];

export function Footer() {
  return (
    <footer
      style={{
        background: "var(--color-cream)",
        borderTop: "1px solid var(--color-line)",
        paddingBlock: "var(--space-16)",
        marginTop: "auto",
      }}
    >
      <div className="page-container">
        <div
          className="grid"
          style={{
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "var(--space-12)",
            marginBottom: "var(--space-12)",
          }}
        >
          <div>
            <Link
              href="/"
              className="font-display"
              style={{
                fontSize: "1.375rem",
                fontWeight: 600,
                color: "var(--color-sage-900)",
                letterSpacing: "-0.01em",
                display: "inline-block",
                marginBottom: "var(--space-4)",
              }}
            >
              Hillsdale <span style={{ color: "var(--color-sage-700)" }}>Dental Care</span>
            </Link>
            <p
              style={{
                color: "var(--color-ink-soft)",
                fontSize: "var(--text-sm)",
                lineHeight: "var(--leading-relaxed)",
                marginBottom: "var(--space-5)",
                maxWidth: 280,
              }}
            >
              Family and cosmetic dentistry in San Jose since 1975.
            </p>
            <address
              style={{
                fontStyle: "normal",
                color: "var(--color-ink)",
                fontSize: "var(--text-sm)",
                lineHeight: "var(--leading-relaxed)",
                marginBottom: "var(--space-4)",
              }}
            >
              1660 Hillsdale Ave, Suite 130
              <br />
              San Jose, CA 95124
            </address>
            <a
              href="tel:+14082672550"
              className="inline-flex items-center"
              style={{
                gap: "var(--space-2)",
                color: "var(--color-sage-900)",
                fontWeight: 700,
                fontSize: "var(--text-body)",
              }}
            >
              <PhoneIcon size={18} /> 408-267-2550
            </a>
          </div>

          <div>
            <h3
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "var(--text-xs)",
                letterSpacing: "var(--tracking-widest)",
                textTransform: "uppercase",
                color: "var(--color-sage-700)",
                fontWeight: 700,
                marginBottom: "var(--space-4)",
              }}
            >
              Office Hours
            </h3>
            <ul
              className="flex flex-col"
              style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                gap: "var(--space-2)",
                color: "var(--color-ink)",
                fontSize: "var(--text-sm)",
              }}
            >
              <li className="flex items-center" style={{ gap: "var(--space-2)" }}>
                <ClockIcon size={16} />
                <span>Mon – Thu · 8:00 am – 4:50 pm</span>
              </li>
              <li style={{ color: "var(--color-ink-soft)", paddingLeft: "calc(16px + var(--space-2))" }}>
                Fri · Closed
              </li>
              <li style={{ color: "var(--color-ink-soft)", paddingLeft: "calc(16px + var(--space-2))" }}>
                Sat – Sun · Closed
              </li>
            </ul>
            <p
              style={{
                marginTop: "var(--space-4)",
                fontSize: "var(--text-sm)",
                color: "var(--color-ink-soft)",
                lineHeight: "var(--leading-relaxed)",
              }}
            >
              Same-day emergency appointments available. Call to arrange.
            </p>
          </div>

          <div>
            <h3
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "var(--text-xs)",
                letterSpacing: "var(--tracking-widest)",
                textTransform: "uppercase",
                color: "var(--color-sage-700)",
                fontWeight: 700,
                marginBottom: "var(--space-4)",
              }}
            >
              Explore
            </h3>
            <ul
              className="flex flex-col"
              style={{ listStyle: "none", padding: 0, margin: 0, gap: "var(--space-3)" }}
            >
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    style={{
                      color: "var(--color-ink)",
                      fontSize: "var(--text-sm)",
                    }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "var(--text-xs)",
                letterSpacing: "var(--tracking-widest)",
                textTransform: "uppercase",
                color: "var(--color-sage-700)",
                fontWeight: 700,
                marginBottom: "var(--space-4)",
              }}
            >
              Insurance Accepted
            </h3>
            <ul
              className="flex flex-wrap"
              style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                gap: "var(--space-2)",
              }}
            >
              {insurances.map((ins) => (
                <li
                  key={ins}
                  style={{
                    fontSize: "var(--text-xs)",
                    padding: "var(--space-1) var(--space-3)",
                    borderRadius: "var(--radius-full)",
                    background: "var(--color-cream-light)",
                    border: "1px solid var(--color-line)",
                    color: "var(--color-ink-soft)",
                  }}
                >
                  {ins}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <hr className="hairline" />

        <div
          className="flex flex-col md:flex-row md:items-center md:justify-between"
          style={{
            gap: "var(--space-4)",
            marginTop: "var(--space-6)",
            fontSize: "var(--text-xs)",
            color: "var(--color-ink-soft)",
          }}
        >
          <p>© {new Date().getFullYear()} Hillsdale Dental Care. All rights reserved.</p>
          <p>Powered by Tebra.</p>
        </div>
      </div>
    </footer>
  );
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CloseIcon, MenuIcon, PhoneIcon } from "./Icons";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/#providers", label: "Providers" },
  { href: "/#reviews", label: "Reviews" },
  { href: "/#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className="sticky top-0 z-50 transition-colors"
      style={{
        background: scrolled ? "rgba(251, 248, 241, 0.92)" : "transparent",
        boxShadow: scrolled ? "var(--shadow-sm)" : "none",
        backdropFilter: scrolled ? "saturate(1.2) blur(8px)" : "none",
        WebkitBackdropFilter: scrolled ? "saturate(1.2) blur(8px)" : "none",
      }}
    >
      <div className="page-container flex items-center justify-between" style={{ paddingBlock: "var(--space-4)" }}>
        <Link
          href="/"
          className="font-display"
          style={{
            fontSize: "1.375rem",
            fontWeight: 600,
            color: "var(--color-sage-900)",
            letterSpacing: "-0.01em",
          }}
          aria-label="Hillsdale Dental Care — home"
        >
          Hillsdale <span style={{ color: "var(--color-sage-700)" }}>Dental Care</span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden lg:flex"
          style={{ gap: "var(--space-8)" }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors"
              style={{
                fontSize: "0.9375rem",
                fontWeight: 500,
                color: "var(--color-ink)",
              }}
            >
              <span className="nav-link">{link.label}</span>
            </Link>
          ))}
        </nav>

        <div className="flex items-center" style={{ gap: "var(--space-3)" }}>
          <a
            href="tel:+14082672550"
            className="hidden md:inline-flex items-center transition-colors"
            style={{
              gap: "var(--space-2)",
              color: "var(--color-sage-900)",
              fontSize: "0.9375rem",
              fontWeight: 600,
            }}
            aria-label="Call Hillsdale Dental Care at 408-267-2550"
          >
            <PhoneIcon size={18} />
            <span>408-267-2550</span>
          </a>

          <a
            href="tel:+14082672550"
            className="btn btn-primary hidden sm:inline-flex"
            aria-label="Book an appointment"
          >
            Book Appointment
          </a>

          <button
            type="button"
            className="lg:hidden inline-flex items-center justify-center"
            style={{
              width: 44,
              height: 44,
              borderRadius: "var(--radius-full)",
              background: "transparent",
              color: "var(--color-sage-900)",
              border: "1px solid var(--color-line)",
            }}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          className="lg:hidden"
          style={{
            background: "var(--color-cream-light)",
            borderTop: "1px solid var(--color-line)",
            padding: "var(--space-6) var(--page-gutter) var(--space-8)",
          }}
        >
          <nav aria-label="Mobile" className="flex flex-col" style={{ gap: "var(--space-4)" }}>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                style={{
                  fontSize: "1.125rem",
                  fontWeight: 500,
                  color: "var(--color-ink)",
                  paddingBlock: "var(--space-2)",
                  borderBottom: "1px solid var(--color-line)",
                }}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="tel:+14082672550"
              className="btn btn-primary"
              style={{ marginTop: "var(--space-4)" }}
            >
              <PhoneIcon size={18} /> Call 408-267-2550
            </a>
          </nav>
        </div>
      )}

      <style>{`
        .nav-link {
          position: relative;
          padding-bottom: 2px;
        }
        .nav-link::after {
          content: "";
          position: absolute;
          left: 0;
          right: 0;
          bottom: -2px;
          height: 1px;
          background: var(--color-sage-700);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform var(--duration-base) var(--ease-out);
        }
        a:hover .nav-link::after,
        a:focus-visible .nav-link::after {
          transform: scaleX(1);
        }
      `}</style>
    </header>
  );
}

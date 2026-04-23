import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

const baseProps = (size: number): SVGProps<SVGSVGElement> => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
});

export function PhoneIcon({ size = 20, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size)} {...rest} aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.37 1.9.72 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.35 1.84.59 2.8.72A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

export function MenuIcon({ size = 24, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size)} {...rest} aria-hidden="true">
      <line x1="4" y1="7" x2="20" y2="7" />
      <line x1="4" y1="12" x2="20" y2="12" />
      <line x1="4" y1="17" x2="20" y2="17" />
    </svg>
  );
}

export function CloseIcon({ size = 24, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size)} {...rest} aria-hidden="true">
      <line x1="6" y1="6" x2="18" y2="18" />
      <line x1="18" y1="6" x2="6" y2="18" />
    </svg>
  );
}

export function ArrowRightIcon({ size = 16, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size)} {...rest} aria-hidden="true">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

export function StarIcon({ size = 16, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...rest}
    >
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

export function QuoteIcon({ size = 32, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...rest}
    >
      <path d="M7 7h4v4H7c0 2 1 3 3 3v2c-3 0-6-2-6-6V7zm9 0h4v4h-4c0 2 1 3 3 3v2c-3 0-6-2-6-6V7z" />
    </svg>
  );
}

export function ClockIcon({ size = 20, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size)} {...rest} aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <polyline points="12 7 12 12 15 14" />
    </svg>
  );
}

export function StarBadgeIcon({ size = 20, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size)} {...rest} aria-hidden="true">
      <path d="M12 3l2.5 5.1 5.6.8-4 3.9 1 5.6L12 15.8 6.9 18.4l1-5.6-4-3.9 5.6-.8z" />
    </svg>
  );
}

export function HeritageIcon({ size = 20, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size)} {...rest} aria-hidden="true">
      <path d="M4 21V10l8-6 8 6v11" />
      <path d="M9 21v-6h6v6" />
    </svg>
  );
}

export function EmergencyIcon({ size = 20, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size)} {...rest} aria-hidden="true">
      <path d="M12 2v6" />
      <circle cx="12" cy="14" r="8" />
      <path d="M12 10v5l3 2" />
    </svg>
  );
}

/* Service icons ---------------------------------------------------- */

export function ServiceIcon({
  name,
  size = 28,
}: {
  name: "implant" | "crown" | "perio" | "whitening" | "laser" | "rootcanal" | "exam";
  size?: number;
}) {
  const props = baseProps(size);
  const icons: Record<string, React.ReactNode> = {
    implant: (
      <>
        <path d="M12 3c2 0 3 1.5 3 3.5S14 10 12 14c-2-4-3-5.5-3-7.5S10 3 12 3z" />
        <line x1="12" y1="14" x2="12" y2="21" />
        <line x1="9" y1="17" x2="15" y2="17" />
      </>
    ),
    crown: (
      <>
        <path d="M3 10l3 8h12l3-8-4 3-5-7-5 7z" />
        <line x1="6" y1="21" x2="18" y2="21" />
      </>
    ),
    perio: (
      <>
        <path d="M12 3c3 3 5 5 5 9a5 5 0 1 1-10 0c0-4 2-6 5-9z" />
        <path d="M9 13c1 1 2 1 3 0" />
      </>
    ),
    whitening: (
      <>
        <path d="M12 3v3" />
        <path d="M5 8l2 2" />
        <path d="M19 8l-2 2" />
        <circle cx="12" cy="14" r="6" />
        <path d="M10 12c1-1 3-1 4 0" />
      </>
    ),
    laser: (
      <>
        <path d="M4 20l6-6" />
        <path d="M14 10l6-6" />
        <circle cx="12" cy="12" r="2" />
        <path d="M19 12h2" />
        <path d="M3 12h2" />
      </>
    ),
    rootcanal: (
      <>
        <path d="M12 3c3 0 5 2 5 5 0 3-2 5-2 8s-1 5-3 5-3-2-3-5-2-5-2-8c0-3 2-5 5-5z" />
        <line x1="12" y1="10" x2="12" y2="18" />
      </>
    ),
    exam: (
      <>
        <circle cx="11" cy="11" r="7" />
        <line x1="16" y1="16" x2="21" y2="21" />
        <line x1="11" y1="8" x2="11" y2="14" />
        <line x1="8" y1="11" x2="14" y2="11" />
      </>
    ),
  };
  return (
    <svg {...props} aria-hidden="true">
      {icons[name]}
    </svg>
  );
}

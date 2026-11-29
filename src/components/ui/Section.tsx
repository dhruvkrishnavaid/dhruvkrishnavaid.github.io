import type { ReactNode } from "react";

interface SectionProps {
  id?: string;
  label?: string;
  children: ReactNode;
  className?: string;
  tint?: boolean;
}

/** One wrapper for every page section: consistent rhythm, width and divider. */
export default function Section({
  id,
  label,
  children,
  className = "",
  tint = false,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-label={label}
      className={`relative isolate px-6 py-24 sm:px-10 sm:py-32 ${tint ? "bg-azure/[0.05]" : ""} ${className}`}
    >
      <div
        aria-hidden
        className="via-ice/30 absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent to-transparent"
      />
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}

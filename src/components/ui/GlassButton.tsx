import type { MouseEventHandler, ReactNode } from "react";

import { useMouseSpotlight } from "#/hooks/useMouseSpotlight";

interface GlassButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: MouseEventHandler<HTMLElement>;
  className?: string;
  variant?: "glass" | "solid";
  ariaLabel?: string;
}

const VARIANTS = {
  glass:
    "border-ice/15 bg-ice/[0.07] text-text backdrop-blur-md hover:border-ice/45 hover:bg-ice/[0.13] hover:shadow-[0_0_28px_rgba(60,100,134,0.45)]",
  solid:
    "border-white/80 bg-text text-ink hover:bg-white hover:shadow-[0_0_34px_rgba(134,169,201,0.5)]",
};

export default function GlassButton({
  children,
  href,
  onClick,
  className = "",
  variant = "glass",
  ariaLabel,
}: GlassButtonProps) {
  const { handleMouseMove } = useMouseSpotlight();

  const styles = `group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full border text-sm font-medium transition-all duration-300 ${VARIANTS[variant]} ${className}`;

  const content = (
    <>
      <span className="relative z-10">{children}</span>
      {variant === "glass" && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(200px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(134,169,201,0.2), transparent 80%)",
          }}
        />
      )}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        aria-label={ariaLabel}
        className={styles}
        onMouseMove={handleMouseMove}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className={styles}
      onMouseMove={handleMouseMove}
    >
      {content}
    </button>
  );
}

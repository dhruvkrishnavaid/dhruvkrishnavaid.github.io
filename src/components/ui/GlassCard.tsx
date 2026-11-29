import type { ElementType, ReactNode } from "react";

import { useMouseSpotlight } from "#/hooks/useMouseSpotlight";
import { cn } from "#/lib/utils";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  /** "ice" is the pale-blue tint used for results and outcomes. */
  tone?: "glass" | "ice";
}

const TONES = {
  glass:
    "border-ice/15 bg-ice/[0.04] shadow-[inset_0_1px_0_rgba(160,195,230,0.10)] backdrop-blur-md hover:border-ice/40 hover:bg-ice/[0.075] hover:shadow-[0_0_50px_rgba(60,100,134,0.28),inset_0_1px_0_rgba(160,195,230,0.18)]",
  ice: "border-azure/40 bg-azure/[0.14] hover:border-ice/55 hover:bg-azure/[0.22] hover:shadow-[0_0_40px_rgba(60,100,134,0.4)]",
};

const SPOTLIGHT = {
  glass: "rgba(134,169,201,0.14)",
  ice: "rgba(134,169,201,0.22)",
};

/** The site's one card: frosted glass that lights up under the cursor. */
export default function GlassCard({
  children,
  className = "",
  as: Tag = "div",
  tone = "glass",
}: GlassCardProps) {
  const { handleMouseMove } = useMouseSpotlight();

  return (
    <Tag
      className={cn(
        "group relative overflow-hidden rounded-3xl border transition-[border-color,background-color,box-shadow] duration-300",
        TONES[tone],
        className,
      )}
      onMouseMove={handleMouseMove}
    >
      {children}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(420px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), ${SPOTLIGHT[tone]}, transparent 80%)`,
        }}
      />
    </Tag>
  );
}

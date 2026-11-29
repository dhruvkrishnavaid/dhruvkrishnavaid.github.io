import type { ReactNode } from "react";

interface SectionHeadingProps {
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
}

export default function SectionHeading({
  title,
  intro,
  children,
}: SectionHeadingProps) {
  return (
    <header>
      <h2 className="font-display text-text text-5xl leading-[0.98] sm:text-6xl lg:text-7xl">
        {title}
      </h2>
      {intro && (
        <p className="text-dim mt-6 max-w-md text-lg leading-relaxed">
          {intro}
        </p>
      )}
      {children}
    </header>
  );
}

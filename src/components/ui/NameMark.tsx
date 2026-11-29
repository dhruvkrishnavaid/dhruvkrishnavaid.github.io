/**
 * The name, written with hero-banner.png (white on opaque black).
 * Used as a luminance mask over a flat colour, so the black becomes truly
 * transparent on any dark surface, even inside blurred or blended parents.
 */
export default function NameMark({ className = "" }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="Dhruv Krishna Vaid"
      className={`name-mark ${className}`}
    />
  );
}

import { BOOK_CALL_URL, NAV_ITEMS } from "#/data";
import { useMouseSpotlight } from "#/hooks/useMouseSpotlight";

import GlassButton from "../ui/GlassButton";
import NameMark from "../ui/NameMark";

interface NavbarProps {
  onNavigate: (target: string) => void;
  onOpenMenu: () => void;
}

export default function Navbar({ onNavigate, onOpenMenu }: NavbarProps) {
  const { handleMouseMove } = useMouseSpotlight();

  return (
    <nav
      aria-label="Primary"
      className="pointer-events-none fixed top-0 right-0 left-0 z-50"
    >
      <div
        aria-hidden
        className="from-ink via-ink/80 absolute inset-x-0 top-0 h-24 bg-gradient-to-b to-transparent"
      />
      <div className="relative grid grid-cols-[1fr_auto] items-center gap-4 px-5 pt-4 sm:px-8 lg:grid-cols-[1fr_auto_1fr]">
        <button
          type="button"
          onClick={() => onNavigate("#home")}
          className="pointer-events-auto -my-5 -ml-4 justify-self-start sm:-ml-5"
          aria-label="Dhruv Krishna Vaid, back to top"
        >
          <NameMark className="w-48 sm:w-56 xl:w-64" />
        </button>

        <div className="pointer-events-auto hidden lg:flex">
          <div
            className="group border-ice/15 bg-ice/[0.07] hover:border-ice/45 relative flex items-center gap-1 overflow-hidden rounded-full border px-2 py-2 backdrop-blur-xl transition-all duration-300"
            onMouseMove={handleMouseMove}
          >
            {NAV_ITEMS.map((item) => (
              <button
                type="button"
                key={item.label}
                onClick={() => onNavigate(item.href)}
                className="text-text/70 relative z-10 rounded-full px-3 py-1.5 text-sm transition-colors duration-300 hover:text-white xl:px-4"
              >
                {item.label}
              </button>
            ))}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{
                background:
                  "radial-gradient(200px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(134,169,201,0.2), transparent 80%)",
              }}
            />
          </div>
        </div>

        <div className="flex items-center gap-3 justify-self-end">
          <GlassButton
            href={BOOK_CALL_URL}
            className="pointer-events-auto px-5 py-2 whitespace-nowrap max-sm:hidden"
          >
            Book a call
          </GlassButton>

          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Open menu"
            className="border-ice/15 bg-ice/[0.07] hover:border-ice/45 pointer-events-auto relative flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full border backdrop-blur-xl transition-colors lg:hidden"
          >
            <span className="h-[1.5px] w-5 bg-white" />
            <span className="h-[1.5px] w-3.5 bg-white" />
          </button>
        </div>
      </div>
    </nav>
  );
}

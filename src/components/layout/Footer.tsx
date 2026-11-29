import { BOOK_CALL_URL, EMAIL, EMAIL_URL, SOCIAL_LINKS } from "#/data";

import GlassButton from "../ui/GlassButton";
import NameMark from "../ui/NameMark";
import ScrollReveal from "../ui/ScrollReveal";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="relative isolate overflow-hidden px-6 pt-24 pb-10 sm:px-10 sm:pt-32"
    >
      <div
        aria-hidden
        className="via-ice/30 absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent to-transparent"
      />
      <img
        src="/images/work/booking.jpg"
        alt=""
        aria-hidden
        loading="lazy"
        decoding="async"
        width={1280}
        height={720}
        className="pointer-events-none absolute top-0 right-0 -z-10 h-[520px] w-full object-cover opacity-35 lg:w-3/4"
        style={{
          maskImage:
            "radial-gradient(ellipse 80% 90% at 100% 0%, #000 10%, transparent 70%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 90% at 100% 0%, #000 10%, transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[480px]"
        style={{
          background:
            "radial-gradient(800px 380px at 50% 0%, rgba(60,100,134,0.25), transparent 70%)",
        }}
      />
      <div className="relative mx-auto max-w-6xl">
        <ScrollReveal>
          <h2 className="font-display text-text max-w-4xl text-5xl leading-[0.98] sm:text-6xl lg:text-7xl">
            Tell me what's slowing the business down.
          </h2>
          <p className="text-dim mt-6 max-w-xl text-lg leading-relaxed">
            Send a few lines about what you have today and what's getting in the
            way. I'll reply with whether I can help and what a first audit would
            look like.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <GlassButton
              href={BOOK_CALL_URL}
              variant="solid"
              className="px-7 py-3.5"
            >
              Book a call
            </GlassButton>
            <GlassButton href={EMAIL_URL} className="px-7 py-3.5">
              {EMAIL}
            </GlassButton>
          </div>
        </ScrollReveal>

        <div className="border-ice/15 mt-24 flex flex-col items-start justify-between gap-8 border-t pt-8 sm:flex-row sm:items-center">
          <NameMark className="-ml-6 w-80 sm:w-[30rem]" />
          <ul className="text-dim flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            {SOCIAL_LINKS.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <p className="text-faint mt-6 text-xs">
          © {new Date().getFullYear()} Dhruv Krishna Vaid. Noida, India. Hero
          photo by{" "}
          <a
            href="https://unsplash.com/photos/a-city-skyline-at-night-EZ_SHxykcgw"
            target="_blank"
            rel="noopener noreferrer"
            className="underline-offset-2 hover:text-white hover:underline"
          >
            Diane Picchiottino on Unsplash
          </a>
          .
        </p>
      </div>
    </footer>
  );
}

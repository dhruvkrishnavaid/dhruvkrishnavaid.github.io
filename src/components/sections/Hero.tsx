import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef } from "react";

import { BOOK_CALL_URL, CAPABILITIES, EMAIL_URL } from "#/data";

import GlassButton from "../ui/GlassButton";

const EASE = [0.22, 1, 0.36, 1] as const;

function rise(delay: number, reduce: boolean | null) {
  return {
    initial: reduce ? false : { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease: EASE },
  } as const;
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0.15]);
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 80]);

  // Cursor-lit grid: the grid is only visible near the pointer.
  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--sx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--sy", `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      className="relative isolate flex min-h-svh w-full flex-col justify-center overflow-hidden px-6 pt-20 pb-6 sm:px-10"
      style={{ ["--sx" as string]: "72%", ["--sy" as string]: "34%" }}
    >
      {/* Photo: fills the full hero height, darkened so the type stays crisp */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <motion.img
          src="/images/hero-bg.jpg"
          alt=""
          width={2200}
          height={1467}
          fetchPriority="high"
          decoding="async"
          style={reduce ? undefined : { y: imgY }}
          className="absolute -top-[6%] left-0 h-[112%] w-full object-cover object-[60%_85%] opacity-90"
        />
        <div className="bg-ink/60 absolute inset-0 lg:hidden" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, #050a11 0%, rgba(5,10,17,0.88) 32%, rgba(5,10,17,0.35) 68%, rgba(5,10,17,0.15) 100%), linear-gradient(to bottom, rgba(5,10,17,0.85) 0%, transparent 22%, transparent 70%, #050a11 100%)",
          }}
        />
      </div>

      {/* Lit grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "linear-gradient(rgba(134,169,201,0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(134,169,201,0.16) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(420px circle at var(--sx) var(--sy), #000, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(420px circle at var(--sx) var(--sy), #000, transparent 75%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-20"
        style={{
          background:
            "radial-gradient(900px 520px at 78% 18%, rgba(60,100,134,0.30), transparent 70%), radial-gradient(700px 500px at 0% 100%, rgba(18,60,103,0.35), transparent 70%)",
        }}
      />

      <div className="mx-auto w-full max-w-6xl">
        <motion.div
          style={reduce ? undefined : { y: copyY, opacity: fade }}
          className="max-w-4xl"
        >
          <motion.p
            {...rise(0.12, reduce)}
            className="text-dim text-sm sm:text-base"
          >
            Independent full-stack developer and API architect
          </motion.p>

          <motion.h1
            {...rise(0.22, reduce)}
            className="font-display text-text mt-4 max-w-[16ch] text-[clamp(3rem,min(8.4vw,11.5vh),7.5rem)] leading-[0.96]"
          >
            I build and run the tech your business depends on.
          </motion.h1>

          <motion.p
            {...rise(0.34, reduce)}
            className="text-dim mt-8 max-w-2xl text-lg leading-relaxed sm:text-xl"
          >
            Websites, online booking, automations and APIs, handled by one
            person from the first audit to the monthly check-up, so you don't
            need a developer on payroll.
          </motion.p>

          <motion.div
            {...rise(0.46, reduce)}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <GlassButton
              href={BOOK_CALL_URL}
              variant="solid"
              className="px-7 py-3.5"
            >
              Book a call
            </GlassButton>
            <GlassButton href={EMAIL_URL} className="px-7 py-3.5">
              Email me
            </GlassButton>
          </motion.div>
        </motion.div>
      </div>

      <motion.ul
        {...rise(0.7, reduce)}
        className="mx-auto mt-10 grid w-full max-w-6xl grid-cols-2 gap-x-8 gap-y-6 lg:mt-[min(3rem,5vh)] lg:grid-cols-4"
      >
        {CAPABILITIES.map((c) => (
          <li key={c.title} className="border-ice/20 border-t pt-4">
            <p className="text-text text-sm font-medium">{c.title}</p>
            <p className="text-faint mt-1 text-sm leading-relaxed">{c.line}</p>
          </li>
        ))}
      </motion.ul>
    </section>
  );
}

import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { useRef, useState } from "react";

import { PROCESS } from "#/data";

import GlassCard from "../ui/GlassCard";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

export default function Process() {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.35", "end 0.75"],
  });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const next = Math.min(
      PROCESS.length - 1,
      Math.max(0, Math.floor(v * PROCESS.length)),
    );
    setActive((prev) => (prev === next ? prev : next));
  });

  return (
    <Section id="process" label="How I work" tint>
      <img
        src="/images/work/api.jpg"
        alt=""
        aria-hidden
        loading="lazy"
        decoding="async"
        width={1280}
        height={720}
        className="pointer-events-none absolute top-0 right-0 -z-10 h-[420px] w-full object-cover opacity-30 lg:w-2/3"
        style={{
          maskImage:
            "radial-gradient(ellipse 80% 90% at 100% 0%, #000 10%, transparent 70%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 90% at 100% 0%, #000 10%, transparent 70%)",
        }}
      />
      <SectionHeading
        title="How I work."
        intro="Three steps, each with a clear deliverable, so you always know what you're paying for."
      />

      <div ref={ref} className="relative mt-16 grid gap-10 md:grid-cols-12">
        <div className="md:col-span-1">
          <div className="bg-ice/15 relative mx-3 h-full min-h-full w-px md:mx-auto">
            <motion.div
              aria-hidden
              className="from-ice via-ice/80 to-azure/20 absolute inset-x-0 top-0 h-full origin-top bg-gradient-to-b"
              style={{ scaleY: reduce ? 1 : fill }}
            />
          </div>
        </div>

        <ol className="space-y-16 md:col-span-11 md:space-y-28">
          {PROCESS.map((p, i) => {
            const on = reduce || i <= active;
            return (
              <li
                key={p.name}
                aria-current={i === active ? "step" : undefined}
                className={`grid gap-6 transition-opacity duration-500 md:grid-cols-11 md:gap-10 ${on ? "opacity-100" : "opacity-45"}`}
              >
                <div className="md:col-span-5">
                  <p className="text-faint text-sm">
                    Step {i + 1} of {PROCESS.length}
                  </p>
                  <h3 className="font-display text-text mt-2 text-4xl leading-none sm:text-5xl">
                    {p.name}
                  </h3>
                  <p className="text-dim mt-5 leading-relaxed">{p.summary}</p>
                </div>
                <div className="md:col-span-6">
                  <GlassCard className="rounded-2xl p-6 sm:p-7">
                    <ul className="text-dim space-y-2.5">
                      {p.points.map((pt) => (
                        <li key={pt} className="flex gap-3">
                          <span
                            aria-hidden
                            className="bg-ice/50 mt-[0.7em] h-px w-3 shrink-0"
                          />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="text-text/90 border-ice/15 mt-6 border-t pt-5">
                      <span className="text-faint">You get: </span>
                      {p.youGet}
                    </p>
                  </GlassCard>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}

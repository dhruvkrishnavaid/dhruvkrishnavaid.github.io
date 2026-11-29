import { CASE_STUDIES, TESTIMONIALS } from "#/data";

import GlassCard from "../ui/GlassCard";
import ScrollReveal from "../ui/ScrollReveal";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

export default function CaseStudies() {
  const count = CASE_STUDIES.length;

  return (
    <Section id="work" label="Selected work">
      <ScrollReveal>
        <SectionHeading
          title="Selected work."
          intro="Each project starts with the business problem, not the technology."
        />
      </ScrollReveal>

      {/*
        Grid: the first case study spans the full width, the rest sit two per
        row. If the last row would have a single card, it spans the full width.
        Paired cards share three subgrid rows (header, body, result), so their
        headings, body text and Result panels line up and match in height.
      */}
      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {CASE_STUDIES.map((c, i) => {
          const wide = i === 0 || (i === count - 1 && (count - 1) % 2 === 1);
          return (
            <ScrollReveal
              key={c.title}
              yOffset={16}
              className={
                wide ? "md:col-span-2" : "row-span-3 grid grid-rows-subgrid"
              }
            >
              <GlassCard
                as="article"
                className={`rounded-[1.75rem] p-6 sm:p-10 ${
                  wide
                    ? "flex h-full flex-col"
                    : "row-span-3 grid grid-rows-subgrid gap-y-8"
                }`}
              >
                <header className="max-w-3xl">
                  <p className="text-dim border-ice/15 bg-ice/[0.07] inline-block rounded-full border px-3 py-1 text-sm">
                    {c.kind}
                  </p>
                  <h3 className="font-display text-text mt-5 text-3xl leading-[1.05] sm:text-4xl lg:text-5xl">
                    {c.title}
                  </h3>
                </header>

                <div
                  className={
                    wide
                      ? "mt-8 grid flex-1 gap-8 md:grid-cols-12 md:gap-12"
                      : "contents"
                  }
                >
                  <div className={`space-y-8 ${wide ? "md:col-span-7" : ""}`}>
                    <div>
                      <h4 className="text-text text-sm font-medium">Problem</h4>
                      <p className="text-dim mt-3 leading-relaxed">
                        {c.problem}
                      </p>
                    </div>
                    <div>
                      <h4 className="text-text text-sm font-medium">
                        What I built
                      </h4>
                      <ul className="text-dim mt-3 space-y-2.5 leading-relaxed">
                        {c.built.map((b) => (
                          <li key={b} className="flex gap-3">
                            <span
                              aria-hidden
                              className="bg-ice/60 mt-[0.75em] h-px w-3 shrink-0"
                            />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <GlassCard
                    as="aside"
                    tone="ice"
                    className={`flex flex-col justify-between gap-8 rounded-2xl p-6 ${wide ? "md:col-span-5" : ""}`}
                  >
                    <div>
                      <h4 className="text-ice text-sm font-medium">Result</h4>
                      {c.metric && (
                        <>
                          <p className="font-display text-text mt-4 text-6xl leading-none">
                            {c.metric.value}
                          </p>
                          <p className="text-dim mt-2 text-sm">
                            {c.metric.label}
                          </p>
                        </>
                      )}
                      <p className="text-text/90 mt-4 leading-relaxed">
                        {c.result}
                      </p>
                    </div>
                    {c.stack && (
                      <p className="text-faint border-ice/15 border-t pt-4 text-sm">
                        {c.stack}
                      </p>
                    )}
                  </GlassCard>
                </div>
              </GlassCard>
            </ScrollReveal>
          );
        })}
      </div>

      {/* Renders nothing until you add real quotes in data/work.ts */}
      {TESTIMONIALS.length > 0 && (
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {TESTIMONIALS.map((t) => (
            <GlassCard as="figure" key={t.name} className="rounded-2xl p-8">
              <blockquote className="font-display text-text text-2xl leading-snug">
                {t.quote}
              </blockquote>
              <figcaption className="text-dim mt-5 text-sm">
                {t.name}, {t.role}
              </figcaption>
            </GlassCard>
          ))}
        </div>
      )}
    </Section>
  );
}

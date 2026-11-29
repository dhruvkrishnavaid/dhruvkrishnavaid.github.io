import { EXPERIENCE } from "#/data";

import GlassCard from "../ui/GlassCard";
import ScrollReveal from "../ui/ScrollReveal";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

export default function Experience() {
  return (
    <Section id="experience" label="Experience">
      <ScrollReveal>
        <SectionHeading
          title="Experience."
          intro="Where I've worked, what I was responsible for, and what changed as a result."
        />
      </ScrollReveal>

      <ol className="mt-14 space-y-4">
        {EXPERIENCE.map((e) => (
          <ScrollReveal key={`${e.company}-${e.period}`} yOffset={14}>
            <GlassCard as="li" className="p-6 sm:p-8">
              <div className="grid gap-8 md:grid-cols-12 md:gap-12">
                <header className="md:col-span-4">
                  <h3 className="font-display text-text text-3xl leading-[1.05]">
                    {e.role}
                  </h3>
                  <p className="text-text/90 mt-3">
                    {e.company}
                    {e.type && <span className="text-faint"> · {e.type}</span>}
                  </p>
                  <p className="text-dim mt-1 text-sm">{e.period}</p>
                  {e.place && (
                    <p className="text-faint mt-1 text-sm">{e.place}</p>
                  )}
                </header>

                <div className="space-y-6 md:col-span-8">
                  <ul className="text-dim space-y-3 leading-relaxed">
                    {e.points.map((p) => (
                      <li key={p.text} className="flex gap-3">
                        <span
                          aria-hidden
                          className="bg-ice/60 mt-[0.75em] h-px w-3 shrink-0"
                        />
                        <span>
                          {p.label && (
                            <span className="text-text">{p.label}. </span>
                          )}
                          {p.text}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {e.outcomes && (
                    <GlassCard tone="ice" className="rounded-2xl p-5">
                      <p className="text-ice text-sm font-medium">Outcomes</p>
                      <ul className="text-text/90 mt-3 space-y-2.5 leading-relaxed">
                        {e.outcomes.map((o) => (
                          <li key={o} className="flex gap-3">
                            <span
                              aria-hidden
                              className="bg-ice/60 mt-[0.75em] h-px w-3 shrink-0"
                            />
                            <span>{o}</span>
                          </li>
                        ))}
                      </ul>
                    </GlassCard>
                  )}

                  {e.stack && <p className="text-faint text-sm">{e.stack}</p>}
                </div>
              </div>
            </GlassCard>
          </ScrollReveal>
        ))}
      </ol>
    </Section>
  );
}

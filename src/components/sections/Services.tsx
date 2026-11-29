import { BOOK_CALL_URL, SERVICES } from "#/data";

import GlassButton from "../ui/GlassButton";
import GlassCard from "../ui/GlassCard";
import ScrollReveal from "../ui/ScrollReveal";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

export default function Services() {
  return (
    <Section id="services" label="Services">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
          <SectionHeading
            title="Problems I take off your plate."
            intro="If one of these sounds familiar, there's usually a practical fix."
          >
            <div className="mt-8">
              <GlassButton href={BOOK_CALL_URL} className="px-6 py-3">
                Talk it through
              </GlassButton>
            </div>
          </SectionHeading>
        </div>

        <ul className="space-y-4 lg:col-span-8">
          {SERVICES.map((s) => (
            <ScrollReveal key={s.problem} yOffset={14}>
              <GlassCard as="li" className="p-6 sm:p-8">
                <h3 className="font-display text-text text-3xl leading-[1.05] sm:text-4xl">
                  {s.problem}
                </h3>
                <div className="mt-6 grid gap-6 sm:grid-cols-2 sm:gap-8">
                  <div>
                    <p className="text-text text-sm font-medium">What I do</p>
                    <p className="text-dim mt-2 leading-relaxed">{s.fix}</p>
                  </div>
                  <GlassCard tone="ice" className="rounded-2xl p-5">
                    <p className="text-ice text-sm font-medium">What changes</p>
                    <p className="text-text/90 mt-2 leading-relaxed">
                      {s.outcome}
                    </p>
                  </GlassCard>
                </div>
              </GlassCard>
            </ScrollReveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}

import { CERTIFICATE_GROUPS, FEATURED_CERTIFICATES } from "#/data";

import GlassCard from "../ui/GlassCard";
import ScrollReveal from "../ui/ScrollReveal";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

const TOTAL = CERTIFICATE_GROUPS.reduce((n, g) => n + g.certificates.length, 0);

export default function Background() {
  return (
    <Section id="background" label="Background">
      <ScrollReveal>
        <SectionHeading title="Background." />
      </ScrollReveal>

      <div className="mt-12 grid gap-12 md:grid-cols-12">
        <div className="text-dim space-y-5 leading-relaxed md:col-span-8">
          <p>
            I'm Dhruv, a developer in Noida, India, with 5+ years building web
            and mobile software: React front ends, Java and Node.js back ends,
            cloud deployments and GenAI integrations.
          </p>
          <p>
            I work with a small number of clients at a time, so the person you
            talk to is the person who writes and maintains the code.
          </p>
        </div>
      </div>

      <GlassCard className="mt-16 rounded-2xl p-6 sm:p-8">
        <h3 className="text-text text-sm font-medium">Certifications</h3>
        <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED_CERTIFICATES.map((c) => (
            <li key={c.link}>
              <a
                href={c.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-dim text-sm transition-colors hover:text-white"
              >
                {c.title}
                <span className="text-faint"> · {c.provider}</span>
              </a>
            </li>
          ))}
        </ul>

        <details className="group border-ice/15 mt-6 border-t pt-5">
          <summary className="text-text/80 w-fit list-none text-sm transition-colors hover:text-white [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">
              Show all {TOTAL} certificates
            </span>
            <span className="hidden group-open:inline">Hide certificates</span>
          </summary>
          <div className="mt-6 grid gap-8 md:grid-cols-2">
            {CERTIFICATE_GROUPS.map((g) => (
              <div key={g.title}>
                <p className="text-text text-sm">{g.title}</p>
                <ul className="mt-3 space-y-2">
                  {g.certificates.map((c) => (
                    <li key={c.link}>
                      <a
                        href={c.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-dim text-sm transition-colors hover:text-white"
                      >
                        {c.title}
                        <span className="text-faint"> · {c.provider}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </details>
      </GlassCard>
    </Section>
  );
}

/*
 * Roles, newest first. Figures and wording come from your own LinkedIn
 * entries; edit freely.
 */

export interface ExperienceEntry {
  role: string;
  company: string;
  type?: string;
  period: string;
  place?: string;
  points: ReadonlyArray<{ label?: string; text: string }>;
  outcomes?: ReadonlyArray<string>;
  stack?: string;
}

export const EXPERIENCE: ReadonlyArray<ExperienceEntry> = [
  {
    // Your LinkedIn title adds "(Open to Internship & Developer Roles)" and an
    // "Availability" bullet seeking Summer 2027/2028 internships. Both are left
    // out here because they clash with the "take on new projects" positioning.
    // TODO: add them back if you want this page to double as a job search.
    role: "Full-Stack Engineer",
    company: "Freelance",
    type: "Self-employed",
    period: "Jan 2026 to present",
    place: "Noida, India · Hybrid",
    points: [
      {
        label: "Full-stack application engineering",
        text: "Designing and deploying scalable web applications, serverless microservices and AI-driven platforms using React, TypeScript, Node.js, Express, Python and GCP.",
      },
      {
        label: "Performance optimisation",
        text: "Specialising in web performance, bundle size reduction, database indexing (PostgreSQL and MongoDB) and automated end-to-end testing with Cypress.",
      },
    ],
  },
  {
    role: "Gemini Student Ambassador",
    company: "Google",
    period: "Aug 2025 to Dec 2025",
    place: "Ghaziabad, India · Hybrid",
    points: [
      {
        label: "Scope",
        text: "Selected to drive AI literacy, technical mentorship and developer tooling advocacy across university campus networks.",
      },
    ],
    outcomes: [
      "Facilitated 5+ technical workshops for 300+ student developers on building production-ready AI workflows.",
      "Mentored 50+ developers on cloud API integrations, resulting in a 27% increase in campus AI project submissions.",
    ],
    stack:
      "Google Workspace, Gemini API, Firebase Genkit, serverless cloud functions",
  },
  {
    role: "Software Engineer Intern",
    company: "Simplifii Labs Private Limited",
    type: "Internship",
    period: "Jun 2025 to Sep 2025",
    place: "Noida, India · Remote",
    points: [
      {
        label: "Scope",
        text: "Refactored core web portal architecture and integrated API state management in an Agile environment.",
      },
    ],
    outcomes: [
      "Reduced component bundle size by 35% and cut page load time from 4.2s to 2.7s (36% faster).",
      "Built automated Cypress end-to-end and unit testing pipelines, reducing regression defects by 30% and shortening release cycles from 10 to 8 days.",
    ],
    stack:
      "React.js, TypeScript, Express.js, Cypress, RESTful APIs, Git and GitHub",
  },
  {
    role: "Student Partner",
    company: "Internshala",
    period: "Nov 2024 to Jan 2025",
    place: "Ghaziabad, India · Hybrid",
    points: [
      {
        label: "Student outreach and growth",
        text: "Managed campus-wide technical marketing and outreach campaigns, increasing registrations for skill workshops from 150 to 210 (+40%).",
      },
      {
        label: "Event management and operations",
        text: "Used a data-driven promotional strategy and clear communication to build brand engagement across campus networks.",
      },
    ],
  },
  {
    role: "Project Leader & Full Stack Developer",
    company: "International Society for Krishna Consciousness (ISKCON)",
    type: "Volunteer",
    period: "Jun 2024 to present",
    points: [
      {
        label: "Scope",
        text: "Directed full-stack web architecture and custom Android and React digital kiosk engineering for community operations.",
      },
    ],
    outcomes: [
      "Re-engineered the primary web portal, taking monthly online donations from INR 50K to INR 500K.",
      "Wrote custom native React integration modules to work around legacy hardware limits, lifting kiosk frame rate by 45% (20 to 29 FPS).",
    ],
    stack:
      "React, TypeScript, Tailwind CSS, Node.js, Android native modules, Docker",
  },
];

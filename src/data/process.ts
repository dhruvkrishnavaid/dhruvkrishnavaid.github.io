/*
 * Anything marked TODO is a place where a real number, quote or detail from
 * you will make the page stronger. Nothing here is an invented metric,
 * client or testimonial.
 */

export interface ProcessStep {
  name: string;
  summary: string;
  points: ReadonlyArray<string>;
  youGet: string;
}

// TODO: add typical timeframes and starting prices if you want to publish them.
export const PROCESS: ReadonlyArray<ProcessStep> = [
  {
    name: "Audit",
    summary:
      "A short, focused look at what you have today: the site, bookings, tracking, backend and how the admin really gets done.",
    points: [
      "We talk through how the business runs.",
      "I review the systems, accounts and code involved.",
      "I rank what is worth fixing first.",
    ],
    youGet: "A written list of problems and fixes, in priority order.",
  },
  {
    name: "Fixed-scope build",
    summary:
      "I build the highest-value items against a written scope and a price agreed up front, so there are no open-ended hours.",
    points: [
      "A written scope with milestones.",
      "Working versions to try along the way.",
      "Handover with documentation.",
    ],
    youGet: "A finished, tested system and a clear price.",
  },
  {
    name: "Monthly care plan",
    summary:
      "I stay on as your developer, so the thing I built keeps working and keeps improving.",
    points: [
      "Updates, backups and monitoring.",
      "Bug fixes and small changes each month.",
      "One person who already knows how it all fits together.",
    ],
    youGet:
      "A monthly retainer instead of a scramble every time something breaks.",
  },
];

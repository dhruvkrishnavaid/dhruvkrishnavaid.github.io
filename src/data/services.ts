/*
 * Anything marked TODO is a place where a real number, quote or detail from
 * you will make the page stronger. Nothing here is an invented metric,
 * client or testimonial.
 */

export interface ServiceItem {
  problem: string;
  fix: string;
  outcome: string;
}

export const SERVICES: ReadonlyArray<ServiceItem> = [
  {
    problem: "No website, or no way to book online",
    fix: "A fast, mobile-first site with online booking, confirmation emails and reminders, connected to the calendar you already use.",
    outcome:
      "Customers book at any hour without calling, and you stop trading messages to find a time.",
  },
  {
    problem: "You can't tell which ads or channels bring customers",
    fix: "I audit and repair your tracking: analytics, tag manager, conversion events and ad-platform attribution, so a booking is tied back to where it came from.",
    outcome: "You see which spend produces bookings and can cut what doesn't.",
  },
  {
    problem: "Invoicing and admin are done by hand",
    fix: "Automations that turn a booking into an invoice, send it, record payment status and update your records, with a person reviewing the exceptions.",
    outcome:
      "Fewer copy-paste errors and hours of weekly admin handed to software.",
  },
  {
    problem: "The backend is slow, flaky or nobody understands it",
    fix: "I profile the system, fix the slow queries and failure points, add logging and monitoring, and document how it fits together.",
    outcome:
      "A system that stays up, is quicker to use, and can be changed without fear.",
  },
  {
    problem: "You don't have an in-house developer",
    fix: "I act as your developer on a monthly plan: updates, fixes, small changes and a person who already knows how everything is wired.",
    outcome:
      "Someone to call when something breaks, and steady improvement instead of one-off projects that rot.",
  },
];

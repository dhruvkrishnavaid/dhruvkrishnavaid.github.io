/*
 * Anything marked TODO is a place where a real number, quote or detail from
 * you will make the page stronger. Nothing here is an invented metric,
 * client or testimonial.
 */

export const EMAIL = "dhruvkrishnavaid@gmail.com";

// TODO: replace with your real booking link (Cal.com, Calendly, Google
// Appointment Schedules...). Until then "Book a call" opens a pre-filled email.
//
// The message is complete as it stands, so the sender can hit send straight
// away. The lines under "Optional" are there to be filled in or deleted.
const INTRO_CALL_SUBJECT = "Intro call request";

const INTRO_CALL_BODY = [
  "Hi Dhruv,",
  "",
  "I'd like to set up an intro call to talk about my business and what I need help with.",
  "",
  "Optional details (fill in what's useful, delete the rest):",
  "",
  "Name:",
  "Business and website:",
  "What I need help with (website, online booking, automations, API or backend, ongoing care, not sure yet):",
  "Preferred days, times and time zone:",
  "",
  "Thanks!",
].join("\r\n");

export const BOOK_CALL_URL = `mailto:${EMAIL}?subject=${encodeURIComponent(INTRO_CALL_SUBJECT)}&body=${encodeURIComponent(INTRO_CALL_BODY)}`;
export const EMAIL_URL = `mailto:${EMAIL}`;

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: ReadonlyArray<NavItem> = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Experience", href: "#experience" },
  { label: "Background", href: "#background" },
  { label: "Contact", href: "#contact" },
];

export const SOCIAL_LINKS: ReadonlyArray<{ label: string; href: string }> = [
  { label: "GitHub", href: "https://github.com/dhruvkrishnavaid" },
  { label: "LinkedIn", href: "https://linkedin.com/in/dhruvkrishnavaid" },
  { label: "Telegram", href: "https://t.me/dhruvkrishnavaid" },
  {
    label: "Google Developers",
    href: "https://developers.google.com/profile/u/108430102073000785511",
  },
];

export const CAPABILITIES: ReadonlyArray<{ title: string; line: string }> = [
  {
    title: "Websites and booking",
    line: "Fast sites customers can book from.",
  },
  { title: "Automations", line: "Invoices and admin that run themselves." },
  {
    title: "APIs and backends",
    line: "Reliable services behind your product.",
  },
  { title: "Care plans", line: "Ongoing fixes, updates and changes." },
];

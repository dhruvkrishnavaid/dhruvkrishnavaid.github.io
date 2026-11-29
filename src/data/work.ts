/*
 * Anything marked TODO is a place where a real number, quote or detail from
 * you will make the page stronger. Nothing here is an invented metric,
 * client or testimonial.
 */

export interface CaseStudy {
  kind: string;
  title: string;
  stack?: string;
  problem: string;
  built: ReadonlyArray<string>;
  result: string;
  // Shown only when you have a real figure. Leave undefined until then.
  metric?: { value: string; label: string };
}

export const CASE_STUDIES: ReadonlyArray<CaseStudy> = [
  {
    kind: "Service business, client details withheld",
    title: "Booking, invoicing and a staff dashboard in one system",
    // TODO: add the real stack for this build (e.g. stack: "React, Node.js, Postgres").
    // TODO: confirm this Problem line matches the real situation and edit freely.
    problem:
      "Bookings, invoices and customer records were handled separately and mostly by hand, so staff spent their time on admin and customers had no way to check their own bookings.",
    built: [
      "Online booking, so customers can reserve a slot themselves.",
      "Customer login so people can see and manage their own bookings and invoices.",
      "Invoicing tied directly to each booking.",
      "A staff dashboard for schedules, customers and payment status.",
    ],
    result:
      "Bookings, invoices and customer records now live in one system that staff work from every day.",
    // TODO: add one real number, e.g. admin hours saved per week, booking
    // volume, or invoice turnaround. Example shape:
    // metric: { value: "X hrs / week", label: "admin time saved" },
  },
  {
    kind: "E-commerce backend",
    title: "A Spring Boot API for an online store",
    stack: "Java, Spring Boot, REST",
    problem:
      "A storefront needs a backend it can trust: products, carts, orders and accounts that behave the same way for every client, web or mobile.",
    // TODO: confirm each item below matches what this API actually covers
    // (auth method, payments, database) and edit freely.
    built: [
      "A REST API in Spring Boot covering the catalog, customer accounts, cart and orders.",
      "Clear endpoints so a web or mobile front end can plug straight in.",
      "Input validation and consistent error responses.",
    ],
    result:
      "A backend a storefront can build on, structured so new features can be added without rewrites.",
    // TODO: add a real number, e.g. endpoints shipped, response time under
    // load, or test coverage.
  },
  {
    kind: "Community organisation",
    title: "ISKCON Noida: a donation portal and a digital kiosk",
    stack:
      "React, TypeScript, Tailwind CSS, Node.js, Android native modules, Docker",
    problem:
      "The organisation's main web page wasn't helping people give online, and community operations ran on legacy hardware that held back a digital kiosk.",
    built: [
      "A re-engineered, mobile-first web portal with a clear donation path.",
      "A custom Android and React digital kiosk, with native integration modules written to work around legacy hardware limits.",
      "Full-stack architecture across the web platform and its APIs, as project lead since June 2024.",
    ],
    result:
      "Monthly online donations grew from INR 50K to INR 500K, and the kiosk now renders about 45% faster (20 to 29 FPS).",
    metric: { value: "10x", label: "growth in monthly online donations" },
  },
  {
    kind: "Healthcare services",
    title: "Chaitanya Diagnostics: appointments and reports online",
    stack: "React, TypeScript, Node.js",
    problem:
      "Patients had to arrange tests and collect results by hand, which took time on both sides of the counter.",
    built: [
      "A modern site presenting the diagnostic services clearly.",
      "Online appointment requests for patients.",
      "Digital delivery of medical reports.",
    ],
    result:
      "Patients can book tests and receive their reports online, and the front desk has less to coordinate by phone.",
    // TODO: add a real number or a one-line quote from the lab.
  },
];

// TODO: add 1 or 2 real client or colleague quotes here once you have
// permission. Leave this empty rather than inventing any.
export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}
export const TESTIMONIALS: ReadonlyArray<Testimonial> = [];

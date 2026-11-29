export const STACK: ReadonlyArray<{
  group: string;
  items: ReadonlyArray<string>;
}> = [
  {
    group: "Front end",
    items: ["TypeScript", "React", "TanStack Start", "Next.js", "Tailwind CSS"],
  },
  {
    group: "Back end",
    items: ["Java", "Spring Boot", "Node.js", "Python", "FastAPI"],
  },
  {
    group: "Data and cloud",
    items: [
      "Postgres",
      "MySQL",
      "MongoDB",
      "Supabase",
      "Firebase",
      "AWS",
      "GCP",
    ],
  },
  { group: "Tooling", items: ["Docker", "Linux", "Git", "Gemini API"] },
];

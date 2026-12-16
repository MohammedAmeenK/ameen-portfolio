export type JournalEntry = {
  date: string; // YYYY-MM-DD
  title: string;
  note?: string;
};

export const journal: JournalEntry[] = [
  { date: "2026-12-01", title: "Started the portfolio", note: "Set up Next.js and Tailwind." },
  { date: "2026-12-03", title: "Flutter practice", note: "Built a login screen." },
  { date: "2026-12-08", title: "Django API", note: "Finished the CRUD endpoints." },
  { date: "2026-12-16", title: "Portfolio design", note: "Just created Portfoloi" },
  { date: "2027-01-16", title: "Industrial Visit", note: "Had a chance to explore DELhi and beutiful village Grahan " },
];
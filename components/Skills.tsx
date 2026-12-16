import { skills } from "@/data/portfolio";

export default function Skills() {
  return (
    <section id="skills" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-3xl font-bold mb-8">Skills</h2>
        <div className="flex flex-wrap gap-3">
          {skills.map((s) => (
            <span key={s} className="rounded-full bg-white/10 px-4 py-2 text-sm">
              {s}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
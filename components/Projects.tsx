import { projects } from "@/data/portfolio";

export default function Projects() {
  return (
    <section id="projects" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-3xl font-bold mb-10">Projects</h2>
        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((p) => (
            <article key={p.title} className="rounded-xl border border-white/10 p-6 hover:border-emerald-400/50 transition">
              <h3 className="text-xl font-semibold">{p.title}</h3>
              <p className="mt-2 text-white/70">{p.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="text-xs rounded-full bg-white/10 px-3 py-1">{t}</span>
                ))}
              </div>
              <div className="mt-5 flex gap-4 text-sm">
                <a href={p.live} target="_blank" className="text-emerald-400">Live</a>
                <a href={p.repo} target="_blank" className="text-white/60">Code</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
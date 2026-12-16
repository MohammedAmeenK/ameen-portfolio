import { education } from "@/data/portfolio";

export default function Education() {
  return (
    <section id="education" className="px-6 py-24">
      <div className="mx-auto grid max-w-6xl gap-10 border-t border-slate-200 pt-20 md:grid-cols-2">
        <h2 className="text-6xl font-bold tracking-tighter sm:text-7xl">
          Education<span className="text-blue-600">.</span>
        </h2>

        <div>
          {education.map((e, i) => (
            <div
              key={e.title}
              className={`py-6 ${i !== education.length - 1 ? "border-b border-slate-200" : ""}`}
            >
              <h3 className="text-xl font-bold">{e.title}</h3>
              <p className="mt-2 text-slate-500">{e.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
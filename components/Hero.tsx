import { profile } from "@/data/portfolio";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center px-6">
      <div className="mx-auto max-w-5xl">
        <p className="text-emerald-400 mb-2">Hi, I'm</p>
        <h1 className="text-5xl sm:text-7xl font-bold">{profile.name}</h1>
        <h2 className="text-2xl sm:text-3xl text-white/60 mt-2">{profile.title}</h2>
        <p className="mt-6 max-w-xl text-white/70">{profile.intro}</p>
        <div className="mt-8 flex gap-4">
          <a href="#projects" className="rounded-lg bg-emerald-500 px-5 py-2.5 font-medium text-black">View work</a>
          <a href="/resume.pdf" className="rounded-lg border border-white/20 px-5 py-2.5">Resume</a>
        </div>
      </div>
    </section>
  );
}
import Image from "next/image";
import { skills } from "@/data/portfolio";

/* ---------- small SVG symbols ---------- */
function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M12 0c.8 6.5 5.5 11.2 12 12-6.5.8-11.2 5.5-12 12-.8-6.5-5.5-11.2-12-12C6.5 11.2 11.2 6.5 12 0z" />
    </svg>
  );
}

function Asterisk({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
      <path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7" />
    </svg>
  );
}

function Plus({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round">
      <path d="M12 3v18M3 12h18" />
    </svg>
  );
}

function Squiggle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 24" className={className} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round">
      <path d="M4 12c10-14 20 14 30 0s20 14 30 0 20 14 30 0 10-8 22-4" />
    </svg>
  );
}

const dots = "radial-gradient(#94a3b8 1.3px, transparent 1.3px)";

export default function Hero() {
  return (
    <>
      <section className="relative isolate overflow-hidden px-6 pt-36 pb-28">
        {/* ---------- BACKGROUND ---------- */}
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[#fafaff]">
          {/* color blobs */}
          <div className="absolute -top-32 -left-32 h-[28rem] w-[28rem] rounded-full bg-blue-300/40 blur-3xl" />
          <div className="absolute top-10 right-0 h-[26rem] w-[26rem] rounded-full bg-lime-200/60 blur-3xl" />
          <div className="absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-pink-200/50 blur-3xl" />

          {/* dotted patches */}
          <div
            className="absolute left-6 top-40 h-32 w-32 opacity-60"
            style={{ backgroundImage: dots, backgroundSize: "16px 16px" }}
          />
          <div
            className="absolute bottom-24 right-10 h-40 w-40 opacity-60"
            style={{ backgroundImage: dots, backgroundSize: "16px 16px" }}
          />

          {/* scattered symbols */}
          <Sparkle className="float absolute left-[6%] top-[28%] h-7 w-7 text-blue-500" />
          <Asterisk className="spin-slow absolute left-[44%] top-[14%] h-8 w-8 text-orange-400" />
          <Plus className="twinkle absolute left-[3%] bottom-[18%] h-6 w-6 text-pink-500" />
          <Squiggle className="float-slow absolute left-[38%] bottom-[8%] h-6 w-28 text-lime-500" />
          <div className="float absolute right-[44%] top-[34%] h-6 w-6 rounded-full border-4 border-pink-400" />
          <Sparkle className="twinkle absolute right-[5%] top-[18%] h-6 w-6 text-orange-400" />
          <Plus className="float-slow absolute right-[48%] bottom-[16%] h-5 w-5 text-blue-500" />
        </div>

        <div className="mx-auto max-w-6xl grid items-center gap-16 lg:grid-cols-2">
          {/* ---------- TEXT ---------- */}
          <div>
            <div className="flex items-center gap-3 text-sm font-bold text-blue-600">
              <span className="h-0.5 w-9 bg-blue-600" />
              App &amp; Web Developer
              <span className="rounded-full bg-lime-300 px-3 py-1 text-xs text-slate-900">
                Open to work
              </span>
            </div>

            <h1 className="mt-6 text-6xl sm:text-8xl font-bold tracking-tighter leading-[0.95]">
              Mohammed
              <span className="relative block w-fit font-serif italic font-normal text-blue-600">
                Ameen.
                <Squiggle className="absolute -bottom-3 left-0 h-4 w-full text-lime-400" />
              </span>
            </h1>

            <p className="mt-10 max-w-md text-xl leading-relaxed text-slate-600">
              I build mobile apps with{" "}
              <b className="rounded bg-blue-100 px-1.5 text-[#12172e]">Flutter</b> and web
              backends with{" "}
              <b className="rounded bg-lime-200 px-1.5 text-[#12172e]">Django</b>.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="rounded-xl bg-blue-600 px-7 py-4 font-semibold text-white shadow-lg shadow-blue-600/30 hover:-translate-y-0.5 hover:bg-blue-700 transition"
              >
                View my projects
              </a>
              <a
                href="#contact"
                className="rounded-xl border-2 border-slate-900 bg-white px-7 py-4 font-semibold shadow-[4px_4px_0_#bef264] hover:-translate-y-0.5 transition"
              >
                Get in touch
              </a>
            </div>
          </div>

          {/* ---------- PHOTO ---------- */}
          <div className="relative mx-auto aspect-square w-full max-w-md">
            {/* dotted halo */}
            <div
              className="absolute -inset-10 opacity-50"
              style={{ backgroundImage: dots, backgroundSize: "18px 18px" }}
            />

            {/* layered colored cards */}
            <div className="absolute inset-0 rotate-[10deg] rounded-[2.5rem] bg-pink-400" />
            <div className="absolute inset-0 rotate-[5deg] rounded-[2.5rem] bg-blue-600" />

            {/* main card */}
            <div className="absolute inset-0 -rotate-3 overflow-hidden rounded-[2.5rem] bg-slate-600 shadow-2xl">
              {/* lime cutout shape */}
              <div
                className="absolute inset-x-[8%] top-[8%] bottom-0 bg-lime-300"
                style={{
                  clipPath:
                    "polygon(50% 0, 66% 8%, 72% 28%, 88% 46%, 100% 100%, 0 100%, 12% 46%, 28% 28%, 34% 8%)",
                }}
              />
              <Image
                src="/profile.png"
                alt="Mohammed Ameen"
                fill
                priority
                className="object-cover object-bottom grayscale"
              />
            </div>

            {/* sparkles on card */}
            <Sparkle className="twinkle absolute left-[6%] top-[14%] h-8 w-8 text-white drop-shadow" />
            <Sparkle className="float absolute right-[2%] bottom-[24%] h-12 w-12 text-white drop-shadow-lg" />
            <Asterisk className="spin-slow absolute left-[2%] bottom-[22%] h-7 w-7 text-lime-300" />
            <Plus className="twinkle absolute right-[12%] top-[6%] h-6 w-6 text-orange-300" />

            {/* floating chips */}
            <div className="float absolute -left-8 top-[40%] flex items-center gap-2 rounded-2xl bg-white px-4 py-2.5 text-sm font-bold shadow-xl">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-sky-100">📱</span>
              Flutter
            </div>
            <div className="float-slow absolute -right-6 top-[22%] flex items-center gap-2 rounded-2xl bg-white px-4 py-2.5 text-sm font-bold shadow-xl">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-lime-100">🐍</span>
              Django
            </div>
            <div className="float absolute -bottom-4 left-[18%] flex items-center gap-2 rounded-2xl bg-white px-4 py-2.5 text-sm font-bold shadow-xl">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-pink-100">⚡</span>
              REST APIs
            </div>
          </div>
        </div>
      </section>

      {/* ---------- SKILLS STRIP ---------- */}
      <div className="border-y border-slate-200 bg-[#eef2ff] px-6 py-8">
        <div className="mx-auto max-w-6xl flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm font-bold text-slate-600">
          {skills.map((s, i) => (
            <span key={s} className="flex items-center gap-8">
              {s}
              {i < skills.length - 1 && <Sparkle className="h-3 w-3 text-blue-500" />}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
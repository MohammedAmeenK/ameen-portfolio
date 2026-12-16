import { profile } from "@/data/portfolio";

const details = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: "✉️", bg: "bg-blue-100" },
  { label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}`, icon: "📞", bg: "bg-lime-200" },
  { label: "Location", value: profile.location, href: undefined, icon: "📍", bg: "bg-pink-100" },
];

const socials = [
  { label: "GitHub", href: profile.github },
  { label: "LinkedIn", href: profile.linkedin },
  { label: "Instagram", href: profile.instagram },
  { label: "WhatsApp", href: profile.whatsapp },
];

export default function Contact() {
  return (
    <section id="contact" className="bg-[#eef2ff] px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-bold text-blue-600">Contact</p>
        <h2 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
          Let's work{" "}
          <span className="font-serif italic font-normal text-blue-600">together.</span>
        </h2>
        <p className="mt-4 max-w-xl text-slate-600">
          Have a project or an idea? Send me a message and I'll get back to you.
        </p>

        {/* Detail cards */}
        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {details.map((d) => {
            const card = (
              <div className="flex h-full items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl text-xl ${d.bg}`}>
                  {d.icon}
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-500">{d.label}</p>
                  <p className="truncate font-semibold">{d.value}</p>
                </div>
              </div>
            );
            return d.href ? (
              <a key={d.label} href={d.href}>{card}</a>
            ) : (
              <div key={d.label}>{card}</div>
            );
          })}
        </div>

        {/* Social buttons */}
        <div className="mt-8 flex flex-wrap gap-3">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border-2 border-slate-900 bg-white px-5 py-3 text-sm font-semibold shadow-[3px_3px_0_#bef264] transition hover:-translate-y-0.5"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
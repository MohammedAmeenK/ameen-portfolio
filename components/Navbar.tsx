const links = ["about", "projects", "skills", "contact"];

export default function Navbar() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 backdrop-blur bg-neutral-950/70 border-b border-white/10">
      <nav className="mx-auto max-w-5xl flex items-center justify-between px-6 h-14">
        <a href="#" className="font-semibold">Ameen</a>
        <ul className="flex gap-6 text-sm">
          {links.map((l) => (
            <li key={l}>
              <a href={`#${l}`} className="capitalize hover:text-white/70">{l}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
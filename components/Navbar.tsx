"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      if (y > lastY && y > 80) {
        setHidden(true);
      } else if (y < lastY) {
        setHidden(false);
      }
      lastY = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 border-b border-slate-200 bg-white/90 text-[#12172e] backdrop-blur transition-transform duration-300 ${
        hidden ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <nav className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-600 text-xl font-bold text-white">
            A
          </span>
          <span className="text-2xl font-bold tracking-tight">
            Ameen<span className="text-blue-600">.</span>
          </span>
        </Link>

        <ul className="flex items-center gap-8 text-sm font-semibold">
          <li><Link href="/#projects" className="transition hover:text-blue-600">Work</Link></li>
          <li><Link href="/#skills" className="transition hover:text-blue-600">Frameworks</Link></li>
          <li><Link href="/journal" className="transition hover:text-blue-600">Journal</Link></li>
        </ul>
      </nav>
    </header>
  );
}
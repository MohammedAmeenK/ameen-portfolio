"use client";

import { useEffect, useRef, useState } from "react";
import { journal } from "@/data/journal";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const DAYS = ["S", "M", "T", "W", "T", "F", "S"];

const pad = (n: number) => String(n).padStart(2, "0");
const toKey = (y: number, m: number, d: number) => `${y}-${pad(m + 1)}-${pad(d)}`;
const entries = Object.fromEntries(journal.map((e) => [e.date, e]));

/* Month range: from the earliest entry's month to 12 months after the latest */
const sorted = journal.map((e) => e.date).sort();
const first = sorted[0] ?? "2026-01-01";
const last = sorted[sorted.length - 1] ?? "2026-12-01";
const startY = Number(first.slice(0, 4));
const startM = Number(first.slice(5, 7)) - 1;
const endIndex = Number(last.slice(0, 4)) * 12 + (Number(last.slice(5, 7)) - 1) + 12;

const months: { y: number; m: number }[] = [];
for (let i = startY * 12 + startM; i <= endIndex; i++) {
  months.push({ y: Math.floor(i / 12), m: i % 12 });
}

export default function Journal() {
  const [today, setToday] = useState("");
  const [selected, setSelected] = useState<string | null>(null);

  const scroller = useRef<HTMLDivElement>(null);
  const drag = useRef({ down: false, startX: 0, startLeft: 0, moved: false });

  // Read the date in the browser only, then scroll to the current month
  useEffect(() => {
    const n = new Date();
    const key = toKey(n.getFullYear(), n.getMonth(), n.getDate());
    setToday(key);

    const el = scroller.current;
    const card = document.getElementById(`m-${key.slice(0, 7)}`);
    if (el && card) el.scrollTo({ left: card.offsetLeft - el.offsetLeft });
  }, []);

  /* Mouse drag to slide (touch and trackpad scroll natively) */
  const onDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !scroller.current) return;
    drag.current = {
      down: true,
      startX: e.clientX,
      startLeft: scroller.current.scrollLeft,
      moved: false,
    };
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d.down || !scroller.current) return;
    const dx = e.clientX - d.startX;
    if (Math.abs(dx) > 5) d.moved = true;
    scroller.current.scrollLeft = d.startLeft - dx;
  };
  const onUp = () => {
    drag.current.down = false;
  };

  const active = selected ? entries[selected] : null;

  return (
    <section id="journal" className="px-6 py-10">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Journal<span className="text-blue-600">.</span>
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Every filled box is a day I wrote an entry. Slide left or right to see more months.
        </p>

        {/* sliding months */}
        <div
          ref={scroller}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerLeave={onUp}
          className="mt-8 flex cursor-grab snap-x snap-proximity gap-4 overflow-x-auto pb-4 select-none active:cursor-grabbing"
        >
          {months.map(({ y, m }) => {
            const offset = new Date(y, m, 1).getDay();
            const total = new Date(y, m + 1, 0).getDate();
            const cells: (string | null)[] = [
              ...Array(offset).fill(null),
              ...Array.from({ length: total }, (_, i) => toKey(y, m, i + 1)),
            ];
            const count = cells.filter((c) => c && entries[c]).length;

            return (
              <div
                key={`${y}-${m}`}
                id={`m-${y}-${pad(m + 1)}`}
                className="w-full shrink-0 snap-start rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:w-[calc((100%-2rem)/3)]"
              >
                <div className="mb-3 flex items-baseline justify-between">
                  <h2 className="font-bold">
                    {MONTHS[m]} <span className="text-slate-400">{y}</span>
                  </h2>
                  <span className="text-xs text-slate-500">{count} entries</span>
                </div>

                <div className="mb-1.5 grid grid-cols-7 gap-1.5 text-center text-[10px] font-semibold text-slate-400">
                  {DAYS.map((d, i) => (
                    <span key={i}>{d}</span>
                  ))}
                </div>

                <div className="grid grid-cols-7 gap-1.5">
                  {cells.map((k, i) => {
                    if (!k) return <div key={`e${i}`} />;
                    const has = !!entries[k];
                    const isToday = k === today;
                    const isSel = k === selected;

                    return (
                      <button
                        key={k}
                        title={has ? `${k} - ${entries[k].title}` : k}
                        onClick={() => {
                          if (drag.current.moved) return;
                          if (has) setSelected(isSel ? null : k);
                        }}
                        className={[
                          "aspect-square rounded-md border transition",
                          has
                            ? "cursor-pointer border-blue-600 bg-blue-600 hover:bg-blue-700"
                            : "cursor-default border-slate-200 bg-white",
                          isToday ? "ring-2 ring-lime-400 ring-offset-1" : "",
                          isSel ? "outline outline-2 outline-offset-1 outline-slate-900" : "",
                        ].join(" ")}
                      />
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* selected entry */}
        {active && (
          <div className="mt-4 max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold text-blue-600">{selected}</p>
            <h3 className="mt-1 text-lg font-bold">{active.title}</h3>
            {active.note && <p className="mt-2 text-sm text-slate-600">{active.note}</p>}
          </div>
        )}
      </div>
    </section>
  );
}
"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";

type Props = {
  id: string;
  title: string;
  note?: string;
  action?: { href: string; label: string };
  children: ReactNode;
  empty?: string;
};

/** Only the controls need client state. The cards are rendered on the server. */
export function Shelf({ id, title, note, action, children, empty }: Props) {
  const rail = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ back: false, next: false });

  useEffect(() => {
    const list = rail.current;
    if (!list) return;
    const measure = () => {
      const back = list.scrollLeft > 2;
      const next = list.scrollLeft + list.clientWidth < list.scrollWidth - 2;
      setEdges((old) => old.back === back && old.next === next ? old : { back, next });
    };
    const resize = new ResizeObserver(measure);
    resize.observe(list);
    measure();
    list.addEventListener("scroll", measure, { passive: true });
    return () => {
      list.removeEventListener("scroll", measure);
      resize.disconnect();
    };
  }, [children, empty]);

  function move(direction: number) {
    const list = rail.current;
    if (!list || list.children.length < 2) return;
    const step = list.children[1].getBoundingClientRect().left - list.children[0].getBoundingClientRect().left;
    if (step <= 0) return;
    const count = Math.max(1, Math.round(list.clientWidth / step));
    list.scrollBy({ left: direction * count * step });
  }

  return (
    <section id={id} aria-labelledby={id + "-title"} className="scroll-mt-28">
      <div className="rule" aria-hidden />
      <header className="mb-4 mt-3 flex flex-wrap items-center gap-x-3 sm:mb-5">
        <div className="min-w-0 flex-1">
          <h2 id={id + "-title"} className="font-semibold leading-tight text-ink text-[clamp(1.25rem,5.7vw,1.875rem)]">
            {title}
          </h2>
        </div>
        {action && (
          <Link href={action.href} className="inline-flex min-h-11 shrink-0 items-center gap-1.5 text-sm font-semibold text-ink-2 hover:text-accent">
            {action.label} <span aria-hidden>→</span>
          </Link>
        )}
        {!empty && (edges.back || edges.next) && (
          <div className="hidden items-center border-l border-line-strong pl-2 sm:flex">
            {([-1, 1] as const).map((d) => (
              <button type="button" key={d} aria-controls={id + "-list"}
                aria-label={title + (d < 0 ? ", öncekiler" : ", sonrakiler")}
                disabled={d < 0 ? !edges.back : !edges.next} onClick={() => move(d)}
                className="grid size-10 cursor-pointer place-items-center text-ink hover:text-accent disabled:cursor-default disabled:opacity-30">
                <svg aria-hidden width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <path d={d < 0 ? "m12.5 4-6 6 6 6" : "m7.5 4 6 6-6 6"} />
                </svg>
              </button>
            ))}
          </div>
        )}
        {note && !empty && <p className="w-full text-sm leading-snug text-muted">{note}</p>}
      </header>
      {empty ? <p className="text-sm text-muted">{empty}</p> : (
        <ul id={id + "-list"} ref={rail} className="home-rail" aria-labelledby={id + "-title"}>
          {children}
        </ul>
      )}
    </section>
  );
}

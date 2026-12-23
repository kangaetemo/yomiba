"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SectionLink } from "@/components/SectionLink";

const sections = [
  { id: "populer", label: "Popüler" },
  { id: "indirimler", label: "İndirimler" },
  { id: "yeni", label: "Yeni çıkanlar" },
  { id: "one-shot", label: "One shot" },
] as const;
const pages = [
  { href: "/seriler", label: "Tüm seriler" },
] as const;

export function SectionNav() {
  const pathname = usePathname();
  const [active, setActive] = useState("");
  const [hasOneShots, setHasOneShots] = useState(false);

  useEffect(() => {
    if (pathname !== "/") return;
    let frame = 0;
    const update = () => {
      frame = 0;
      // SectionLink leaves 7rem above a section after a jump.
      const line = parseFloat(getComputedStyle(document.documentElement).fontSize) * 7 + 8;
      setHasOneShots(Boolean(document.getElementById("one-shot")));
      const blocks = document.querySelectorAll("main > div > section");
      let id = "";
      for (const block of blocks) {
        if (block.getBoundingClientRect().top > line) break;
        id = block.id;
      }
      setActive(id === "ara" && document.getElementById("populer") ? "populer" : id);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    // The header can mount before the streamed home page.
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return (
    <nav aria-label="Bölümler" className="section-nav">
      {sections.map(({ id, label }) => id === "one-shot" && (pathname !== "/" || !hasOneShots) ? (
        <Link key={id} href="/one-shot" aria-current={pathname === "/one-shot" ? "page" : undefined}>
          {label}
        </Link>
      ) : (
        <SectionLink key={id} href={`/#${id}`}
          current={pathname === "/" ? active === id || (id === "yeni" && active === "yeni-seriler") : pathname === "/" + id}>
          {label}
        </SectionLink>
      ))}
      {pages.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          aria-current={pathname === href ? "page" : undefined}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}

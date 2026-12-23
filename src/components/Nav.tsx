"use client";

import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/data/portfolio";

function toggleTheme() {
  const root = document.documentElement;
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const current = root.dataset.theme ?? (systemDark ? "dark" : "light");
  const next = current === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {
    // Storage can be blocked; the choice still applies to this visit.
  }
}

export function Nav() {
  const [active, setActive] = useState("");
  const progress = useRef<SVGPathElement>(null);

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("header[id], section[id], footer[id]");

    // The current section is the last one to pass a line a third of the way down.
    // The footer is too short to reach it, so the end of the page counts as the footer.
    function update() {
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const passed = [...sections].filter((el) => el.getBoundingClientRect().top <= window.innerHeight / 3);
      const current = atEnd ? sections[sections.length - 1] : passed[passed.length - 1];
      setActive(current ? `#${current.id}` : "");

      // The curve in the logo fills in as the page is read.
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      if (progress.current) progress.current.style.strokeDashoffset = String(1 - Math.min(1, window.scrollY / Math.max(1, distance)));
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div className="sticky top-0 z-10 border-b border-white/10 bg-hero">
      <div className="mx-auto flex max-w-6xl items-center gap-x-2 px-5 sm:gap-x-5 py-2 sm:px-8">
        <a href="#top" aria-label={`${site.name}, back to top`} className="mr-auto shrink-0 py-2">
          <svg viewBox="0 0 40 24" className="w-9 sm:w-11" fill="none" strokeWidth="5" strokeLinecap="round" aria-hidden="true">
            <path d="M4 6Q20 30 36 6" stroke="#5a6d97" />
            <path ref={progress} d="M4 6Q20 30 36 6" stroke="#ffa23e" pathLength={1} strokeDasharray="1 2" strokeDashoffset={1} />
          </svg>
        </a>
        <nav aria-label="Main" className="min-w-0">
          <ul className="flex gap-x-2.5 text-[0.85rem] sm:gap-x-6 sm:text-[0.95rem]">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} aria-current={active === item.href ? "true" : undefined} className="nav-link">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <button type="button" onClick={toggleTheme} aria-label="Switch between light and dark theme" className="theme-button">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" />
          </svg>
        </button>
      </div>
    </div>
  );
}

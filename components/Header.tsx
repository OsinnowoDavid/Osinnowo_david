"use client";

import { useEffect, useRef, useState } from "react";

const links = [
  ["Experience", "#experience"],
  ["Projects", "#projects"],
  ["Skills", "#skills"],
  ["Contact", "#contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(scrollY > 8);
      const h = document.documentElement.scrollHeight - innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${h > 0 ? Math.min(scrollY / h, 1) : 0})`;
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => {
    const d = document.documentElement;
    const dark = d.dataset.theme === "dark";
    d.dataset.theme = dark ? "light" : "dark";
  };

  return (
    <header className={`nav${scrolled ? " sc" : ""}`}>
      <div className="wrap">
        <a className="logo" href="#top">DAVID OSINNOWO</a>
        <nav id="nav" aria-label="Sections" className={open ? "show" : undefined}>
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <span className="rt">
          <button className="icon-btn" id="theme" aria-label="Switch colour theme" onClick={toggleTheme}>◐</button>
          <button id="menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen((o) => !o)}>MENU</button>
        </span>
      </div>
      <i className="bar" ref={bar} />
    </header>
  );
}

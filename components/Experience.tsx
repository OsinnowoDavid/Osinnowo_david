"use client";

import { useState } from "react";
import { roles } from "@/lib/data";
import { useFilter } from "./FilterContext";
import Tags from "./Tags";

export default function Experience() {
  const { active } = useFilter();
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));
  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (!next.delete(i)) next.add(i);
      return next;
    });

  return (
    <section id="experience">
      <h2>Experience</h2>
      <p className="sub">Select a role to see what I did there.</p>
      <ol className="timeline">
        {roles.map((r, i) => {
          const match = !active || r.tags.includes(active);
          const isOpen = open.has(i);
          return (
            <li key={`${r.company}-${i}`} className={`role${match ? "" : " dim"}${isOpen ? " open" : ""}`}>
              <button className="head" aria-expanded={isOpen} onClick={() => toggle(i)}>
                <span className="who">
                  <span className="ini">{r.company[0]}</span>
                  <span>
                    <span className="t">{r.title}</span>
                    <span className="co">{r.company}</span>
                  </span>
                </span>
                <span className="when">{r.period}<span className="chev">›</span></span>
              </button>
              <div className="detail">
                <ul>{r.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
                <Tags tags={r.tags} />
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

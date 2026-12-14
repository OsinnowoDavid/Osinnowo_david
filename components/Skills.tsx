"use client";

import { useState } from "react";
import { filterable, groups } from "@/lib/data";
import { useFilter } from "./FilterContext";
import SkillsScene from "./SkillsScene";

export default function Skills() {
  const { active, toggle } = useFilter();
  const [noWebGL, setNoWebGL] = useState(false);
  return (
    <section id="skills">
      <h2>Skills</h2>
      <p className="sub">
        Pick a category and I’ll walk you through it. Select a skill to filter
        my experience and projects.
      </p>
      {!noWebGL && <SkillsScene onFail={() => setNoWebGL(true)} />}
      <details className="lv" open={noWebGL || undefined}>
        <summary>View skills as a list</summary>
        <div className="skills">
          {Object.entries(groups).map(([group, list]) => (
            <div key={group}>
              <h3>{group}</h3>
              <div className="tags">
                {list.map((s) =>
                  filterable.includes(s) ? (
                    <button
                      key={s}
                      className="chip"
                      aria-pressed={active === s}
                      onClick={() => toggle(s)}
                    >
                      {s}
                    </button>
                  ) : (
                    <span key={s} className="tag">
                      {s}
                    </span>
                  ),
                )}
              </div>
            </div>
          ))}
        </div>
      </details>
    </section>
  );
}

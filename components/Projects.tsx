"use client";

import { projects } from "@/lib/data";
import { useFilter } from "./FilterContext";

import Tags from "./Tags";

export default function Projects() {
  const { active } = useFilter();
  return (
    <section id="projects">
      <h2>Projects</h2>
      <p className="sub">Products I have built or maintained.</p>
      <div className="grid">
        {projects.map((p) => (
          <article key={p.name} className={`card${!active || p.tags.includes(active) ? "" : " dim"}`}>
            <svg className="cover" viewBox="0 0 300 140" preserveAspectRatio="xMidYMid slice" aria-hidden="true" dangerouslySetInnerHTML={{ __html: p.cover }} />
            <div className="cb">
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              <Tags tags={p.tags} />
              {p.links.length > 0 && (
                <div className="links">
                  {p.links.map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>
                  ))}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

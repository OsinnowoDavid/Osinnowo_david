"use client";

import { filterable, projects, roles } from "@/lib/data";
import { useFilter } from "./FilterContext";

export default function FilterBar() {
  const { active, toggle } = useFilter();
  const uses = (tags: string[]) => !active || tags.includes(active);
  const r = roles.filter((x) => uses(x.tags)).length;
  const p = projects.filter((x) => uses(x.tags)).length;
  return (
    <div className="filter" role="group" aria-label="Filter by skill">
      <div className="chips">
        {filterable.map((s) => (
          <button key={s} className="chip" aria-pressed={active === s} onClick={() => toggle(s)}>{s}</button>
        ))}
        <span className="count" aria-live="polite">
          {active ? `${r} roles, ${p} projects use ${active}` : "Showing everything"}
        </span>
      </div>
    </div>
  );
}

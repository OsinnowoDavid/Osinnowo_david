"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

type Filter = { active: string | null; toggle: (skill: string) => void };

const FilterCtx = createContext<Filter>({ active: null, toggle: () => {} });

/** Shares the selected skill between the filter bar, experience, projects and the 3D scene. */
export function FilterProvider({ children }: { children: ReactNode }) {
  const [active, setActive] = useState<string | null>(null);
  const toggle = (skill: string) => setActive((a) => (a === skill ? null : skill));
  return <FilterCtx.Provider value={{ active, toggle }}>{children}</FilterCtx.Provider>;
}

export const useFilter = () => useContext(FilterCtx);

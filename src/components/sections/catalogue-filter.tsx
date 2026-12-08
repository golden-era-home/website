"use client";

import { useState, type ReactNode } from "react";

type Filter = "all" | "home" | "plot";

const OPTIONS: { value: Filter; label: string; noun: string }[] = [
  { value: "all", label: "All", noun: "properties" },
  { value: "home", label: "Homes", noun: "homes" },
  { value: "plot", label: "Plots", noun: "plots" },
];

/**
 * Filter chips for the property catalogue. The cards stay server-rendered: this component only
 * sets data-filter on the grid, and CSS hides the cards whose data-cat does not match.
 */
export function CatalogueFilter({ counts, children }: { counts: Record<Filter, number>; children: ReactNode }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [announcement, setAnnouncement] = useState("");

  const choose = (option: (typeof OPTIONS)[number]) => {
    setFilter(option.value);
    setAnnouncement(`Showing ${counts[option.value]} ${option.noun}`);
  };

  return (
    <>
      <div className="filters" role="group" aria-label="Filter properties">
        {OPTIONS.map((option) => (
          <button
            key={option.value}
            className="filter-chip"
            type="button"
            aria-pressed={filter === option.value}
            onClick={() => choose(option)}
          >
            {option.label} <span className="count">{counts[option.value]}</span>
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>
      <div className="catalogue" id="catalogue-grid" data-reveal-group data-filter={filter}>
        {children}
      </div>
    </>
  );
}

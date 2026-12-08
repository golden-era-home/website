import type { ReactNode } from "react";

import { Icon } from "./icon";

export function Checklist({ items, light, className }: { items: ReactNode[]; light?: boolean; className?: string }) {
  const cls = ["checklist", light && "checklist--light", className].filter(Boolean).join(" ");
  return (
    <ul className={cls}>
      {items.map((item, i) => (
        <li key={i}>
          <span className="tick">
            <Icon name="check" />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

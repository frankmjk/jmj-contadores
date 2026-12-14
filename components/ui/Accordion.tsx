"use client";

import { ChevronDown } from "lucide-react";
import { useId, useState } from "react";
import { cn } from "@/lib/utils";

type Item = { q: string; a: string };

/**
 * Acordeón de apertura única. La altura se anima con grid-template-rows (transición CSS
 * interrumpible): si el usuario abre y cierra rápido, retoma desde donde estaba.
 */
export function Accordion({ items, defaultOpen = 0 }: { items: Item[]; defaultOpen?: number | null }) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const baseId = useId();

  return (
    <div className="divide-y divide-[rgb(202_154_86/0.2)] border-y border-[rgb(202_154_86/0.2)]">
      {items.map((item, i) => {
        const isOpen = open === i;
        const btnId = `${baseId}-b${i}`;
        const panelId = `${baseId}-p${i}`;
        return (
          <div key={item.q} className="group relative">
            <h3 className="relative font-sans">
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left"
              >
                <span
                  className={cn(
                    "text-base font-semibold leading-snug transition-colors duration-200",
                    isOpen ? "text-accent-text" : "text-fg group-hover:text-accent-text",
                  )}
                >
                  {item.q}
                </span>
                <ChevronDown
                  aria-hidden
                  strokeWidth={1.75}
                  className={cn(
                    "size-5 shrink-0 text-accent-text transition-transform duration-300 ease-[var(--ease-out)]",
                    isOpen && "rotate-180",
                  )}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              data-open={isOpen}
              className="collapse-panel relative"
              inert={!isOpen}
            >
              <div className="min-h-0 overflow-hidden">
                <p className="pb-5 text-sm leading-relaxed text-muted">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

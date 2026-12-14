"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useId, useRef, useState } from "react";
import { Chapter } from "@/components/ui/Chapter";
import { Container } from "@/components/ui/SectionHeading";
import { PayrollFlowSchema, TAccountSchema, TaxPlanningSchema } from "@/components/services/Schemas";
import { useFinePointer } from "@/hooks/useMediaQuery";
import { ease } from "@/lib/motion";
import { setSceneMode } from "@/lib/scene-store";
import { services } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Capítulo 03 · Índice editorial interactivo + panel de esquema técnico. */
export function Services() {
  const uid = useId();
  const reduce = useReducedMotion();
  const fine = useFinePointer();
  const [active, setActive] = useState(0);
  const hoverTimer = useRef<number | undefined>(undefined);

  useEffect(() => setSceneMode(active), [active]);
  useEffect(() => () => window.clearTimeout(hoverTimer.current), []);

  // Hover con intención: 80 ms para no cambiar al cruzar el índice de pasada
  const onEnter = (i: number) => {
    if (!fine) return;
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setActive(i), 80);
  };
  const onLeave = () => window.clearTimeout(hoverTimer.current);

  function onKey(e: React.KeyboardEvent) {
    const d = ["ArrowDown", "ArrowRight"].includes(e.key) ? 1 : ["ArrowUp", "ArrowLeft"].includes(e.key) ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = (active + d + services.length) % services.length;
    setActive(next);
    document.getElementById(`${uid}-tab${next}`)?.focus();
  }

  const s = services[active];
  const schema = active === 0 ? <TaxPlanningSchema /> : active === 1 ? <TAccountSchema /> : <PayrollFlowSchema active />;

  return (
    <section id="servicios" aria-labelledby="servicios-title" className="py-20 sm:py-28">
      <Container>
        <Chapter n="03" label="Índice de práctica profesional" className="mb-12" />
        <h2 id="servicios-title" className="sr-only">
          Servicios
        </h2>

        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* Índice editorial */}
          <div
            role="tablist"
            aria-orientation="vertical"
            aria-label="Servicios"
            onKeyDown={onKey}
            className="flex flex-col divide-y divide-[rgb(202_154_86/0.25)] border-y border-[rgb(202_154_86/0.25)] lg:col-span-7"
          >
            {services.map((sv, i) => {
              const on = i === active;
              return (
                <button
                  key={sv.id}
                  id={`${uid}-tab${i}`}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  aria-controls={`${uid}-panel`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => setActive(i)}
                  onPointerEnter={() => onEnter(i)}
                  onPointerLeave={onLeave}
                  className="group relative flex items-baseline justify-between gap-4 py-7 text-left sm:py-8"
                >
                  {/* Filete dorado que se desliza al ítem activo */}
                  {on && (
                    <motion.span
                      layoutId={`${uid}-rule`}
                      aria-hidden
                      className="absolute inset-x-0 -bottom-px h-px bg-accent"
                      transition={{ type: "spring", duration: 0.45, bounce: 0.1 }}
                    />
                  )}
                  <span className="flex items-baseline gap-4 sm:gap-6">
                    <span
                      className={cn(
                        "shrink-0 whitespace-nowrap font-mono text-lg font-medium tabular-nums transition-colors duration-200 sm:text-[1.625rem]",
                        on ? "text-accent-text" : "text-muted group-hover:text-accent-text",
                      )}
                    >
                      0{i + 1} /
                    </span>
                    <span
                      className={cn(
                        "font-serif text-[1.75rem] font-semibold leading-tight transition-colors duration-200 sm:text-[2.5rem]",
                        on ? "text-fg" : "text-muted group-hover:text-fg",
                      )}
                    >
                      {sv.title}
                    </span>
                  </span>
                  <span
                    className={cn(
                      "hidden shrink-0 font-mono text-[0.8125rem] uppercase transition-colors duration-200 sm:inline",
                      on ? "text-accent-text" : "text-muted group-hover:text-accent-text",
                    )}
                  >
                    {on ? "Activo →" : "Explorar →"}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Panel de detalle */}
          <div
            id={`${uid}-panel`}
            role="tabpanel"
            aria-labelledby={`${uid}-tab${active}`}
            className="hud overflow-hidden rounded-sm border border-[rgb(202_154_86/0.3)] p-6 sm:p-8 lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:col-span-5"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: reduce ? 0 : 8, filter: reduce ? "none" : "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.26, ease: ease.out } }}
                exit={{ opacity: 0, y: reduce ? 0 : -6, filter: reduce ? "none" : "blur(4px)", transition: { duration: 0.16, ease: ease.out } }}
                className="flex flex-col gap-6"
              >
                <div className="flex items-center justify-between border-b border-[rgb(202_154_86/0.2)] pb-4">
                  <span className="font-mono text-[0.8125rem] uppercase tabular-nums text-accent-text">Esquema técnico · 0{active + 1}</span>
                </div>
                <div className="grid min-h-[11rem] items-center">{schema}</div>
                <h3 className="font-serif text-[1.625rem] font-semibold leading-tight text-fg">{s.title}</h3>
                <p className="text-pretty leading-relaxed text-muted">{s.description}</p>
                <ul className="flex flex-col gap-2.5 border-t border-[rgb(202_154_86/0.2)] pt-5 text-sm text-fg">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start gap-3">
                      <span aria-hidden className="text-accent-text">
                        —
                      </span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
}

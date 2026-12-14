"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useId, useRef, useState } from "react";
import { buttonClasses } from "@/components/ui/Button";
import { Chapter } from "@/components/ui/Chapter";
import { Container } from "@/components/ui/SectionHeading";
import { useFinePointer } from "@/hooks/useMediaQuery";
import { SELECT_TOPIC_EVENT } from "@/lib/events";
import { ease } from "@/lib/motion";
import { pulseScene } from "@/lib/scene-store";
import { handleAnchorClick } from "@/lib/scroll";
import { plans, pricingNote } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Lleva al formulario y preselecciona el plan elegido. */
function choosePlan(planId: string) {
  window.dispatchEvent(new CustomEvent(SELECT_TOPIC_EVENT, { detail: `plan:${planId}` }));
}

/** Capítulo 04 · Conmutador de régimen tributario. */
export function Pricing() {
  const uid = useId();
  const reduce = useReducedMotion();
  const fine = useFinePointer();
  const [active, setActive] = useState(Math.max(0, plans.findIndex((p) => p.featured)));
  const hoverTimer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(hoverTimer.current), []);

  const select = (i: number) => {
    setActive((cur) => {
      if (cur !== i) pulseScene();
      return i;
    });
  };
  const onEnter = (i: number) => {
    if (!fine) return;
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => select(i), 120);
  };

  function onKey(e: React.KeyboardEvent) {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = (active + d + plans.length) % plans.length;
    select(next);
    document.getElementById(`${uid}-tab${next}`)?.focus();
  }

  const plan = plans[active];

  return (
    <section id="planes" aria-labelledby="planes-title" className="py-20 sm:py-28">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -12% 0px" }}
          transition={{ duration: 0.8, ease: ease.out }}
          className="hud rounded-sm border border-[rgb(202_154_86/0.3)] p-6 sm:p-8 lg:p-12"
        >
          <div className="flex flex-col justify-between gap-6 border-b border-[rgb(202_154_86/0.2)] pb-8 lg:flex-row lg:items-end">
            <div>
              <Chapter n="04" label="Conmutador de régimen" className="mb-3" />
              <h2 id="planes-title" className="text-balance font-serif text-[1.75rem] font-semibold leading-tight text-fg sm:text-[2.5rem]">
                Planes según tu régimen tributario
              </h2>
            </div>

            <div role="tablist" aria-label="Selector de régimen tributario" onKeyDown={onKey} className="flex flex-wrap gap-2 lg:shrink-0 lg:flex-nowrap">
              {plans.map((p, i) => {
                const on = i === active;
                return (
                  <button
                    key={p.id}
                    id={`${uid}-tab${i}`}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    aria-controls={`${uid}-panel`}
                    tabIndex={on ? 0 : -1}
                    onClick={() => select(i)}
                    onPointerEnter={() => onEnter(i)}
                    onPointerLeave={() => window.clearTimeout(hoverTimer.current)}
                    className={cn(
                      "pressable relative min-h-11 rounded-sm border px-4 py-2 text-sm font-semibold",
                      on ? "border-accent text-on-accent" : "border-[rgb(202_154_86/0.3)] text-muted hover:text-fg",
                    )}
                  >
                    {on && (
                      <motion.span
                        layoutId={`${uid}-pill`}
                        className="absolute inset-0 rounded-[1px] bg-accent"
                        transition={{ type: "spring", duration: 0.4, bounce: 0.12 }}
                      />
                    )}
                    <span className="relative">
                      {p.name}
                      {p.featured && <span className={cn("ml-1.5 font-normal", on ? "text-on-accent/75" : "text-accent-text")}>· Recomendado</span>}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab${active}`} className="pt-8">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: reduce ? 0 : 8, filter: reduce ? "none" : "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.26, ease: ease.out } }}
                exit={{ opacity: 0, y: reduce ? 0 : -6, filter: reduce ? "none" : "blur(4px)", transition: { duration: 0.16, ease: ease.out } }}
                className="grid items-center gap-8 lg:grid-cols-12"
              >
                <div className="flex flex-col gap-4 lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-[0.8125rem] uppercase text-accent-text">{plan.regime}</span>
                    {plan.featured && (
                      <span className="rounded-sm bg-accent px-2 py-0.5 text-xs font-semibold uppercase tracking-[0.08em] text-on-accent">
                        Recomendado
                      </span>
                    )}
                  </div>
                  <h3 className="font-serif text-[2rem] font-semibold leading-tight text-fg sm:text-[2.5rem]">Plan {plan.name}</h3>
                  <p className="type-lead max-w-prose text-muted">{plan.audience}</p>
                  <ul className="grid gap-3 pt-2 text-sm text-fg sm:grid-cols-2">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-3">
                        <span aria-hidden className="text-accent-text">
                          —
                        </span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-6 lg:col-span-5 lg:border-l lg:border-[rgb(202_154_86/0.2)] lg:pl-8">
                  <div>
                    <span className="mb-1.5 block font-mono text-[0.8125rem] uppercase text-muted">Honorario mensual</span>
                    <p className="font-serif text-xl font-semibold text-fg">A medida según tu volumen de operaciones</p>
                  </div>
                  <a
                    href="#contacto"
                    data-magnetic
                    onClick={(e) => {
                      choosePlan(plan.id);
                      handleAnchorClick(e);
                    }}
                    className={buttonClasses("primary", "lg", "w-full sm:w-auto lg:w-full")}
                  >
                    Consultar plan
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-subtle">{pricingNote}</p>
      </Container>
    </section>
  );
}

"use client";

import { animate, AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BellRing } from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Chapter } from "@/components/ui/Chapter";
import { Container } from "@/components/ui/SectionHeading";
import { ease } from "@/lib/motion";
import { pulseScene } from "@/lib/scene-store";
import { demoBoard } from "@/lib/site";
import { cn } from "@/lib/utils";

/* Fechas solo en el cliente: el servidor no conoce el "hoy" del visitante */
const WD = ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"];
const pad = (n: number) => String(n).padStart(2, "0");

/** Vencimiento ilustrativo del mes siguiente; si cae en fin de semana pasa al lunes. */
function dueFor(digit: number, today: Date) {
  const date = new Date(today.getFullYear(), today.getMonth() + 1, demoBoard.dueDayByDigit[digit]);
  while (date.getDay() === 0 || date.getDay() === 6) date.setDate(date.getDate() + 1);
  const t = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  return { date, daysLeft: Math.round((date.getTime() - t.getTime()) / 86_400_000) };
}

function Ticker({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const prev = useRef(value);
  const reduce = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduce) {
      el.textContent = String(value);
      prev.current = value;
      return;
    }
    const c = animate(prev.current, value, { duration: 0.55, ease: ease.out, onUpdate: (v) => (el.textContent = String(Math.round(v))) });
    prev.current = value;
    return () => c.stop();
  }, [value, reduce]);
  return <span ref={ref}>{value}</span>;
}

/** Capítulo 02 · Consola de cumplimiento SUNAT (datos de ejemplo). */
export function SunatConsole() {
  const uid = useId();
  const reduce = useReducedMotion();
  const [digit, setDigit] = useState(0);
  const [today, setToday] = useState<Date | null>(null);
  useEffect(() => setToday(new Date()), []);
  const due = useMemo(() => (today ? dueFor(digit, today) : null), [digit, today]);

  function choose(d: number) {
    if (d === digit) return;
    setDigit(d);
    pulseScene();
  }

  function onKey(e: React.KeyboardEvent) {
    const d = ["ArrowRight", "ArrowDown"].includes(e.key) ? 1 : ["ArrowLeft", "ArrowUp"].includes(e.key) ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = (digit + d + 10) % 10;
    choose(next);
    document.getElementById(`${uid}-d${next}`)?.focus();
  }

  const dateLabel = due ? `${WD[due.date.getDay()]} ${pad(due.date.getDate())}/${pad(due.date.getMonth() + 1)}/${due.date.getFullYear()}` : "";

  return (
    <section id="sunat" aria-labelledby="sunat-title" className="py-20 sm:py-28">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -12% 0px" }}
          transition={{ duration: 0.8, ease: ease.out }}
          className="hud border-y border-[rgb(202_154_86/0.3)] px-5 py-8 sm:px-8"
        >
          {/* Franja superior */}
          <div className="flex flex-col justify-between gap-4 border-b border-[rgb(202_154_86/0.2)] pb-6 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-4">
              <Chapter n="02" />
              <h2 id="sunat-title" className="font-serif text-[1.625rem] font-semibold leading-tight text-fg">
                Consola de cumplimiento SUNAT
              </h2>
            </div>
            <span className="self-start rounded-sm border border-[rgb(202_154_86/0.25)] px-3 py-1 font-mono text-[0.8125rem] text-muted sm:self-auto">
              Datos de ejemplo
            </span>
          </div>

          {/* Selector de dígito + cuenta regresiva */}
          <div className="grid items-center gap-8 border-b border-[rgb(202_154_86/0.2)] py-8 lg:grid-cols-12">
            <div className="flex flex-col gap-3 lg:col-span-6">
              <span id={`${uid}-ruc`} className="font-mono text-[0.8125rem] uppercase text-muted">
                Último dígito del RUC
              </span>
              <div role="radiogroup" aria-labelledby={`${uid}-ruc`} onKeyDown={onKey} className="grid grid-cols-5 gap-2 sm:grid-cols-10">
                {Array.from({ length: 10 }, (_, d) => {
                  const on = d === digit;
                  return (
                    <button
                      key={d}
                      id={`${uid}-d${d}`}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      tabIndex={on ? 0 : -1}
                      onClick={() => choose(d)}
                      className={cn(
                        "pressable relative h-11 rounded-sm border font-mono text-sm font-semibold tabular-nums",
                        on ? "border-accent text-on-accent" : "border-[rgb(202_154_86/0.25)] text-muted hover:border-accent hover:text-fg",
                      )}
                    >
                      {on && (
                        <motion.span
                          layoutId={`${uid}-sel`}
                          className="absolute inset-0 rounded-[1px] bg-accent"
                          transition={{ type: "spring", duration: 0.35, bounce: 0.12 }}
                        />
                      )}
                      <span className="relative">{d}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-1.5 lg:col-span-6 lg:border-l lg:border-[rgb(202_154_86/0.2)] lg:pl-8">
              <span className="font-mono text-[0.8125rem] uppercase text-muted">Próxima declaración mensual</span>
              <p className="font-mono text-[1.625rem] font-medium leading-tight tracking-[-0.02em] tabular-nums text-accent-text md:text-[2.25rem]" aria-live="polite">
                {due ? (
                  <>
                    <Ticker value={due.daysLeft} /> días <span className="text-subtle">·</span> Vence{" "}
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={dateLabel}
                        initial={{ opacity: 0, y: reduce ? 0 : 8, filter: "blur(2px)" }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        exit={{ opacity: 0, y: reduce ? 0 : -8, filter: "blur(2px)" }}
                        transition={{ duration: 0.25, ease: ease.out }}
                        className="inline-block"
                      >
                        {dateLabel}
                      </motion.span>
                    </AnimatePresence>
                  </>
                ) : (
                  "-- días"
                )}
              </p>
            </div>
          </div>

          {/* Telemetría horizontal */}
          <ul className="grid divide-y divide-[rgb(202_154_86/0.2)] pt-6 md:grid-cols-3 md:divide-x md:divide-y-0" aria-label="Estado de obligaciones (ejemplo)">
            {demoBoard.obligations.map((o, i) => (
              <li
                key={o.form}
                className={cn("flex items-center justify-between gap-4 py-4 md:py-0", i === 0 ? "md:pr-6" : i === 1 ? "md:px-6" : "md:pl-6")}
              >
                <div>
                  <span className="block font-mono text-sm tabular-nums text-fg">{o.form}</span>
                  <span className="text-[0.8125rem] text-muted">{o.name}</span>
                </div>
                <span className="flex items-center gap-2 font-mono text-[0.8125rem] text-[var(--ok)]">
                  <span aria-hidden className="size-1.5 rounded-full bg-[var(--ok)]" />
                  {o.status}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-col gap-2 border-t border-[rgb(202_154_86/0.2)] pt-4 text-xs text-subtle sm:flex-row sm:items-center sm:justify-between">
            <span className="flex items-center gap-2">
              <BellRing className="size-3.5 text-accent-text" strokeWidth={2} aria-hidden />
              Te avisamos 5 días antes de cada vencimiento por WhatsApp.
            </span>
            <span>Fechas ilustrativas: el cronograma oficial lo publica SUNAT cada año.</span>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

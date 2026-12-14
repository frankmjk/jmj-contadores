"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ease } from "@/lib/motion";
import { cn } from "@/lib/utils";

/* Esquemas ilustrativos, trazados con línea fina dorada. Se dibujan una vez al entrar en pantalla. */

const draw = (reduce: boolean | null, delay = 0) => ({
  initial: { pathLength: reduce ? 1 : 0, opacity: reduce ? 1 : 0 },
  whileInView: { pathLength: 1, opacity: 1 },
  viewport: { once: true, margin: "0px 0px -10% 0px" },
  transition: { pathLength: { duration: 1.4, ease: ease.inOut, delay }, opacity: { duration: 0.2, delay } },
});

const fade = (reduce: boolean | null, delay = 0) => ({
  initial: { opacity: 0, y: reduce ? 0 : 4 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "0px 0px -10% 0px" },
  transition: { duration: 0.5, ease: ease.out, delay },
});

/* ─────────── 01 · Planeamiento tributario: carga acumulada con y sin planeamiento ─────────── */
export function TaxPlanningSchema({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const months = ["E", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
  const x = (i: number) => 22 + i * 26;
  // Curvas acumuladas (ilustrativas)
  const base = months.map((_, i) => 112 - (i + 1) * 7.6);
  const plan = months.map((_, i) => 112 - (i + 1) * 5.4 - Math.sin(i / 2) * 1.5);
  const toPath = (ys: number[]) => ys.map((y, i) => `${i ? "L" : "M"}${x(i)},${y.toFixed(1)}`).join(" ");

  return (
    <svg viewBox="0 0 330 142" className={cn("w-full", className)} role="img" aria-label="Esquema ilustrativo: la carga tributaria acumulada crece menos con planeamiento que sin él">
      {[32, 62, 92].map((y) => (
        <line key={y} x1="16" x2="318" y1={y} y2={y} stroke="rgb(202 154 86 / 0.12)" strokeWidth="1" />
      ))}
      <line x1="16" x2="318" y1="114" y2="114" stroke="var(--line-gold)" strokeWidth="1" />
      {months.map((m, i) => (
        <text key={i} x={x(i)} y="131" textAnchor="middle" fontSize="10.5" className="fill-[var(--subtle)]" style={{ fontFamily: "var(--font-sans)" }}>
          {m}
        </text>
      ))}
      <motion.path d={toPath(base)} fill="none" stroke="var(--subtle)" strokeWidth="0.75" strokeDasharray="3 4" {...draw(reduce, 0.1)} />
      <motion.path d={toPath(plan)} fill="none" stroke="var(--accent)" strokeWidth="1.25" strokeLinecap="round" {...draw(reduce, 0.3)} />
      {/* Diferencia al cierre del ejercicio */}
      <motion.g {...fade(reduce, 1.5)}>
        <line x1={x(11)} x2={x(11)} y1={base[11]} y2={plan[11]} stroke="var(--accent)" strokeWidth="1" />
        <line x1={x(11) - 4} x2={x(11) + 4} y1={base[11]} y2={base[11]} stroke="var(--accent)" strokeWidth="1" />
        <line x1={x(11) - 4} x2={x(11) + 4} y1={plan[11]} y2={plan[11]} stroke="var(--accent)" strokeWidth="1" />
        <rect x={x(11) - 2.5} y={plan[11] - 2.5} width="5" height="5" fill="var(--accent)" />
      </motion.g>
      <motion.g {...fade(reduce, 1.2)} style={{ fontFamily: "var(--font-sans)" }} fontSize="11">
        <text x="20" y="14" className="fill-[var(--muted)]">Sin planeamiento</text>
        <line x1="112" x2="126" y1="10" y2="10" stroke="var(--subtle)" strokeDasharray="3 3" />
        <text x="140" y="14" className="fill-[var(--accent-text)]">Con planeamiento</text>
        <line x1="236" x2="250" y1="10" y2="10" stroke="var(--accent)" strokeWidth="1.25" />
      </motion.g>
    </svg>
  );
}

/* ─────────── 02 · Cuenta T: Debe / Haber que cuadran con doble subrayado ─────────── */
const DEBE = ["20,000.00", "18,500.00", "9,700.00"];
const HABER = ["12,300.00", "19,450.00"];
const SALDO = "16,450.00";
const TOTAL = "48,200.00";

export function TAccountSchema({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const cell = "tabular font-serif text-[0.8125rem] text-fg/85";
  return (
    <figure className={cn("select-none", className)} aria-label="Esquema ilustrativo de una cuenta T con Debe y Haber cuadrados">
      <motion.p {...fade(reduce, 0.1)} className="text-center font-serif text-sm font-semibold text-fg">
        Caja y bancos
      </motion.p>
      <div className="relative mt-2 grid grid-cols-2">
        {/* La T */}
        <motion.span
          aria-hidden
          className="absolute inset-x-0 top-0 h-px origin-center bg-[var(--accent)]"
          initial={{ scaleX: reduce ? 1 : 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: ease.inOut }}
        />
        <motion.span
          aria-hidden
          className="absolute bottom-0 left-1/2 top-0 w-px origin-top bg-[var(--accent)]"
          initial={{ scaleY: reduce ? 1 : 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: ease.inOut, delay: 0.35 }}
        />
        <div className="pr-4 pt-2">
          <p className="pb-1.5 text-xs text-subtle">Debe</p>
          {DEBE.map((v, i) => (
            <motion.p key={v} {...fade(reduce, 0.7 + i * 0.12)} className={cn(cell, "py-0.5 text-right")}>
              {v}
            </motion.p>
          ))}
          <p className={cn(cell, "invisible py-0.5")} aria-hidden>
            0
          </p>
        </div>
        <div className="pl-4 pt-2">
          <p className="pb-1.5 text-right text-xs text-subtle">Haber</p>
          {HABER.map((v, i) => (
            <motion.p key={v} {...fade(reduce, 0.76 + i * 0.12)} className={cn(cell, "py-0.5 text-right")}>
              {v}
            </motion.p>
          ))}
          <motion.p {...fade(reduce, 1.15)} className={cn(cell, "flex justify-between py-0.5 text-accent-text")}>
            <span className="font-sans text-xs text-subtle">Saldo</span>
            {SALDO}
          </motion.p>
        </div>
      </div>
      {/* Totales iguales: la cuenta cuadra */}
      <motion.div {...fade(reduce, 1.4)} className="mt-1 grid grid-cols-2">
        <div className="pr-4">
          <p className={cn(cell, "pt-1.5 text-right font-semibold text-fg")}>{TOTAL}</p>
          <span aria-hidden className="double-rule ml-auto mt-1 w-[5.5rem]" />
        </div>
        <div className="pl-4">
          <p className={cn(cell, "pt-1.5 text-right font-semibold text-fg")}>{TOTAL}</p>
          <span aria-hidden className="double-rule ml-auto mt-1 w-[5.5rem]" />
        </div>
      </motion.div>
    </figure>
  );
}

/* ─────────── 03 · Flujo de planillas: T-Registro → Planilla → PLAME → Boletas ─────────── */
const PAYROLL = [
  { k: "T-Registro", v: "Altas y bajas" },
  { k: "Planilla", v: "Cálculo mensual" },
  { k: "PLAME", v: "Declaración" },
  { k: "Boletas", v: "Pago y constancias" },
];

export function PayrollFlowSchema({ className, active = false }: { className?: string; active?: boolean }) {
  const reduce = useReducedMotion();
  return (
    <ol className={cn("relative grid gap-4", className)} aria-label="Flujo de planillas">
      {/* Conector vertical con un punto que recorre el flujo al pasar el cursor por la columna */}
      <span aria-hidden className="absolute bottom-[1.125rem] left-[1.125rem] top-[1.125rem] w-px bg-line-gold" />
      {!reduce && (
        <motion.span
          aria-hidden
          className="absolute left-[1.125rem] size-1.5 -translate-x-1/2 -translate-y-1/2 bg-[var(--accent-hover)] shadow-[0_0_10px_2px_rgb(226_185_121/0.55)]"
          initial={{ top: "1.125rem", opacity: 0 }}
          animate={active ? { top: ["1.125rem", "calc(100% - 1.125rem)"], opacity: [0, 1, 1, 0] } : { top: "1.125rem", opacity: 0 }}
          transition={active ? { duration: 1.8, ease: ease.inOut, repeat: Infinity, repeatDelay: 0.4 } : { duration: 0.2 }}
        />
      )}
      {PAYROLL.map((s, i) => (
        <motion.li key={s.k} {...fade(reduce, 0.2 + i * 0.12)} className="relative flex items-center gap-4">
          <span className="relative z-10 grid size-9 shrink-0 place-items-center border border-accent bg-surface font-mono text-xs tabular-nums text-accent-text">
            {String(i + 1).padStart(2, "0")}
          </span>
          <span className="flex min-w-0 flex-1 items-baseline justify-between gap-3 border-b border-line pb-2">
            <span className="font-serif text-[0.9375rem] font-semibold text-fg">{s.k}</span>
            <span className="text-right text-xs text-muted">{s.v}</span>
          </span>
        </motion.li>
      ))}
    </ol>
  );
}

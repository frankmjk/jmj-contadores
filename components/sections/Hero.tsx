"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ButtonLink } from "@/components/ui/Button";
import { Chapter } from "@/components/ui/Chapter";
import { Counter } from "@/components/ui/Counter";
import { Container } from "@/components/ui/SectionHeading";
import { ease } from "@/lib/motion";
import { handleAnchorClick } from "@/lib/scroll";

const rise = (delay: number, reduce: boolean | null) => ({
  initial: { opacity: 0, y: reduce ? 0 : 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, ease: ease.out, delay },
});

/** Capítulo 01 · Hero monumental sobre el astrolabio 3D (que vive a la derecha, en el fondo). */
export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] flex-col justify-between pb-12 pt-[calc(var(--header-h)+env(safe-area-inset-top)+3.5rem)]"
    >
      <Container className="my-auto">
        <div className="flex max-w-4xl flex-col gap-6">
          <motion.div {...rise(0.1, reduce)}>
            <Chapter n="01" label="Firma contable y tributaria · Perú" />
          </motion.div>

          <motion.h1 {...rise(0.2, reduce)} id="hero-title" className="type-display text-balance font-serif font-semibold text-fg">
            Tu contabilidad,{" "}
            <motion.span
              initial={{ opacity: 0, filter: reduce ? "none" : "blur(8px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 1.1, ease: ease.out, delay: 0.45 }}
              className="italic text-accent-text"
            >
              en manos expertas.
            </motion.span>
          </motion.h1>

          <motion.p {...rise(0.35, reduce)} className="type-lead max-w-2xl text-pretty text-muted">
            Asesoría tributaria, outsourcing contable y outsourcing de planillas para pymes y emprendedores en Perú que
            quieren crecer sin sorpresas ni multas de SUNAT.
          </motion.p>

          <motion.div {...rise(0.5, reduce)} className="flex flex-wrap items-center gap-x-8 gap-y-5 pt-2">
            <ButtonLink href="#contacto" size="lg" data-magnetic className="px-8">
              Agendar diagnóstico
            </ButtonLink>
            <a
              href="#servicios"
              onClick={handleAnchorClick}
              className="inline-flex min-h-11 items-center border-b border-[rgb(202_154_86/0.4)] font-mono text-[0.8125rem] uppercase tracking-[0.02em] text-fg transition-colors hover:border-accent hover:text-accent-text"
            >
              Explorar servicios →
            </a>
          </motion.div>
        </div>
      </Container>

      {/* Barra de 1px con las 3 métricas */}
      <Container className="pt-12">
        <motion.dl
          {...rise(0.7, reduce)}
          className="hud grid grid-cols-1 divide-y divide-[rgb(202_154_86/0.2)] border-y border-[rgb(202_154_86/0.25)] md:grid-cols-3 md:divide-x md:divide-y-0"
        >
          {[
            { n: "01", node: <><Counter value={10} /> años de experiencia</> },
            { n: "02", node: <><Counter value={100} suffix="%" /> atención remota</> },
            { n: "03", node: <>Vencimiento de obligaciones tributarias - SUNAT</> },
          ].map((m) => (
            <div key={m.n} className="flex items-baseline justify-between gap-4 px-6 py-6">
              <dt className="sr-only">Dato {m.n}</dt>
              <dd className="font-serif text-xl font-semibold text-fg">{m.node}</dd>
              <span aria-hidden className="font-mono text-[0.8125rem] tabular-nums text-accent-text">
                {m.n}
              </span>
            </div>
          ))}
        </motion.dl>
      </Container>
    </section>
  );
}

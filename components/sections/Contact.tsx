"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ContactForm } from "@/components/forms/ContactForm";
import { Accordion } from "@/components/ui/Accordion";
import { Chapter } from "@/components/ui/Chapter";
import { Container } from "@/components/ui/SectionHeading";
import { ease } from "@/lib/motion";
import { faqs, steps } from "@/lib/site";
import { ContactChannels } from "./ContactChannels";

/** Capítulo 05 · Cómo trabajamos, preguntas frecuentes, atención directa y formulario. */
export function Contact() {
  const reduce = useReducedMotion();
  const rise = (delay = 0) => ({
    initial: { opacity: 0, y: reduce ? 0 : 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -10% 0px" },
    transition: { duration: 0.8, ease: ease.out, delay },
  });

  return (
    <section aria-labelledby="cierre-title" className="pb-24 pt-20 sm:pb-32 sm:pt-28">
      <Container className="flex flex-col gap-16 sm:gap-20">
        <h2 id="cierre-title" className="sr-only">
          Cómo trabajamos, preguntas y contacto
        </h2>

        {/* Cómo trabajamos: línea de 3 pasos */}
        <motion.ol
          id="proceso"
          {...rise()}
          aria-label="Cómo trabajamos"
          className="hud grid divide-y divide-[rgb(202_154_86/0.2)] border-y border-[rgb(202_154_86/0.25)] md:grid-cols-3 md:divide-x md:divide-y-0"
        >
          {steps.map((st, i) => (
            <li key={st.title} className="flex flex-col gap-2 p-6 sm:p-8">
              <span className="font-mono text-[0.8125rem] tabular-nums text-accent-text">PASO 0{i + 1}</span>
              <h3 className="font-serif text-xl font-semibold text-fg">{st.title}</h3>
              <p className="text-sm leading-relaxed text-muted">{st.text}</p>
              <p className="mt-2 text-xs text-subtle">
                Entregable: <span className="text-fg/85">{st.deliverable}</span>
              </p>
            </li>
          ))}
        </motion.ol>

        {/* FAQ + atención directa · formulario */}
        <div id="contacto" className="grid items-start gap-8 lg:grid-cols-12">
          <motion.div
            id="faq"
            {...rise()}
            className="hud flex flex-col gap-8 rounded-sm border border-[rgb(202_154_86/0.25)] p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <Chapter n="05" label="Preguntas y contacto" className="mb-3" />
              <h3 className="mb-5 font-serif text-[1.625rem] font-semibold leading-tight text-fg">Oficina Online y atención directa</h3>
              <Accordion items={faqs} defaultOpen={2} />
            </div>
            <ContactChannels />
          </motion.div>

          <motion.div {...rise(0.08)} className="hud rounded-sm border border-[rgb(202_154_86/0.25)] p-5 sm:p-8 lg:col-span-7">
            <h3 className="font-serif text-[1.625rem] font-semibold leading-tight text-fg">Agenda tu diagnóstico gratuito</h3>
            <p className="mb-7 mt-2 text-sm text-muted">Cuéntanos sobre tu empresa y te respondemos en menos de 24 horas hábiles.</p>
            <ContactForm />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

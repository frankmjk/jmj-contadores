"use client";

import { MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { site, whatsappHref } from "@/lib/site";
import { cn } from "@/lib/utils";

/** ¿El estudio atiende ahora? Siempre en hora de Lima, sin importar la zona del visitante. */
function isOpenNow(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Lima",
    weekday: "short",
    hour: "numeric",
    hour12: false,
  }).formatToParts(now);
  const wd = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 0) % 24;
  const day = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].indexOf(wd) + 1;
  const { days, open, close } = site.contact.hours;
  return (days as readonly number[]).includes(day) && hour >= open && hour < close;
}

function useOpenNow() {
  // null hasta montar: el servidor no conoce la hora del visitante
  const [open, setOpen] = useState<boolean | null>(null);
  useEffect(() => {
    const tick = () => setOpen(isOpenNow());
    tick();
    const id = window.setInterval(tick, 60_000);
    return () => window.clearInterval(id);
  }, []);
  return open;
}

/** Bloque de atención directa: Oficina Online, estado en vivo de WhatsApp y reuniones. */
export function ContactChannels() {
  const { contact } = site;
  const open = useOpenNow();

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 border-b border-[rgb(202_154_86/0.2)] pb-3">
        <span className="text-sm font-semibold text-fg">{contact.office}</span>
        <span className="flex items-center gap-2 font-mono text-[0.8125rem]" aria-live="polite">
          <span className="relative flex size-2">
            {open && <span className="absolute inset-0 animate-ping rounded-full bg-[var(--ok)] opacity-60 [animation-duration:2.2s] motion-reduce:hidden" />}
            <span className={cn("relative size-2 rounded-full", open ? "bg-[var(--ok)]" : "bg-subtle")} />
          </span>
          <span className={open ? "text-[var(--ok)]" : "text-muted"}>
            {open === null ? contact.hours.label : open ? `Disponible ahora · ${contact.hours.label}` : `Fuera de horario · ${contact.hours.label}`}
          </span>
        </span>
      </div>

      <dl className="grid gap-3 text-sm">
        <div>
          <dt className="text-subtle">Cobertura</dt>
          <dd className="text-fg">{contact.officeDetail}</dd>
        </div>
        <div>
          <dt className="text-subtle">Reuniones presenciales</dt>
          <dd className="text-fg">{contact.inPerson}</dd>
        </div>
        <div>
          <dt className="text-subtle">Tiempo de respuesta</dt>
          <dd className="text-fg">{contact.responseTime}</dd>
        </div>
      </dl>

      <a
        href={whatsappHref()}
        target="_blank"
        rel="noopener noreferrer"
        className="pressable mt-1 inline-flex min-h-12 items-center justify-center gap-2.5 rounded-sm border border-accent px-6 text-sm font-semibold text-accent-text hover:bg-accent hover:text-on-accent"
      >
        <MessageCircle className="size-[18px]" strokeWidth={1.75} aria-hidden />
        <span className="whitespace-nowrap">
          WhatsApp · <span className="tabular-nums">{contact.phoneDisplay}</span>
        </span>
      </a>
    </div>
  );
}

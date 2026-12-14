"use client";

import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { ease } from "@/lib/motion";
import { handleAnchorClick } from "@/lib/scroll";
import { nav, site, type SectionId } from "@/lib/site";
import { cn } from "@/lib/utils";
import { MobileSheet } from "./MobileSheet";
import { Monogram } from "./Monogram";
import { ThemeToggle } from "./ThemeToggle";

function useActiveSection() {
  const [active, setActive] = useState<SectionId | null>(null);
  useEffect(() => {
    const els = nav.map((n) => document.getElementById(n.id)).filter((el): el is HTMLElement => !!el);
    // Una sección está "activa" cuando cruza la franja central de la pantalla
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id as SectionId);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const active = useActiveSection();
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: ease.out, delay: 0.1 }}
        className={cn(
          // Barra HUD de Stitch: vidrio azul noche con filete dorado al 20 %
          "fixed inset-x-0 top-0 z-50 border-b border-[rgb(202_154_86/0.2)] pt-[env(safe-area-inset-top)] backdrop-blur-2xl transition-[background-color] duration-300",
          scrolled
            ? "bg-[rgb(6_16_33/0.78)] [.light_&]:bg-[rgb(248_247_244/0.88)]"
            : "bg-[rgb(6_16_33/0.5)] [.light_&]:bg-[rgb(248_247_244/0.6)]",
        )}
      >
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex h-[var(--header-h)] items-center justify-between gap-3">
            <a href="#main" onClick={handleAnchorClick} className="flex min-h-11 items-center gap-3 pr-2" aria-label={`${site.name}, inicio`}>
              <Monogram />
              <span className="hidden font-serif text-[1.0625rem] font-semibold tracking-tight text-fg min-[360px]:inline">
                JMJ <span className="text-accent-text">Contadores</span>
              </span>
            </a>

            <nav aria-label="Principal" className="hidden lg:block">
              <ul className="flex items-center gap-2">
                {nav.map((item) => {
                  const isActive = active === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={handleAnchorClick}
                        aria-current={isActive ? "true" : undefined}
                        className={cn(
                          "relative flex h-[var(--header-h)] items-center px-3 font-mono text-[0.8125rem] uppercase tabular-nums tracking-[0.02em] transition-colors duration-200",
                          isActive ? "text-accent-text" : "text-muted hover:text-accent-text",
                        )}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="nav-rule"
                            // Indicador: filete dorado que se apoya sobre el borde inferior de la barra
                            className="absolute inset-x-4 -bottom-px h-px bg-accent"
                            transition={{ type: "spring", duration: 0.45, bounce: 0.1 }}
                          />
                        )}
                        <span className="relative">
                          {item.n} / {item.label}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex items-center gap-1">
              <ThemeToggle />
              <ButtonLink href="#contacto" size="sm" data-magnetic className="hidden sm:inline-flex">
                Agenda una consulta
              </ButtonLink>
              <button
                ref={menuBtn}
                type="button"
                onClick={() => setOpen(true)}
                aria-label="Abrir menú"
                aria-expanded={open}
                aria-controls="mobile-sheet"
                className="pressable grid size-11 place-items-center rounded-sm text-fg lg:hidden"
              >
                <Menu className="size-5" strokeWidth={1.75} />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <MobileSheet
        open={open}
        onClose={() => {
          setOpen(false);
          menuBtn.current?.focus({ preventScroll: true });
        }}
        active={active}
      />
    </>
  );
}

"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { useFinePointer } from "@/hooks/useMediaQuery";

const INTERACTIVE = "a, button, [role='tab'], [role='radio'], summary, select, label";

/**
 * Cursor espacial (anillo dorado que sigue al puntero con spring) + botones magnéticos.
 * Decorativo: solo con mouse y sin reduced-motion. El cursor del sistema se mantiene.
 */
export function SpatialCursor() {
  const fine = useFinePointer();
  const reduce = useReducedMotion();
  const enabled = fine && !reduce;

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 900, damping: 60, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 900, damping: 60, mass: 0.4 });
  const [active, setActive] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    let magnet: HTMLElement | null = null;

    const release = () => {
      if (magnet) magnet.style.translate = "";
      magnet = null;
    };

    function onMove(e: PointerEvent) {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX);
      y.set(e.clientY);
      setShown(true);
      const target = e.target as Element | null;
      setActive(!!target?.closest?.(INTERACTIVE));

      // Botón magnético: se desplaza un 16 % hacia el puntero (propiedad `translate`,
      // independiente del `transform: scale(.97)` de :active)
      const m = target?.closest?.("[data-magnetic]") as HTMLElement | null;
      if (m !== magnet) release();
      if (m) {
        magnet = m;
        const r = m.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.16;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.16;
        m.style.translate = `${dx.toFixed(1)}px ${dy.toFixed(1)}px`;
      }
    }
    const onLeave = () => {
      setShown(false);
      release();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      release();
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[80] rounded-full border border-[rgb(202_154_86/0.75)]"
      style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
      animate={{
        width: active ? 40 : 20,
        height: active ? 40 : 20,
        backgroundColor: active ? "rgba(202,154,86,0.12)" : "rgba(202,154,86,0)",
        borderColor: active ? "rgba(202,154,86,1)" : "rgba(202,154,86,0.75)",
        opacity: shown ? 1 : 0,
      }}
      transition={{ duration: 0.18, ease: "easeOut" }}
    />
  );
}

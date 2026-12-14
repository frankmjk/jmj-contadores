"use client";

import { useReducedMotion } from "framer-motion";
import dynamic from "next/dynamic";
import { useTheme } from "next-themes";
import { useMediaQuery } from "@/hooks/useMediaQuery";

// Three.js se descarga solo en el cliente y después del contenido
const AstrolabeScene = dynamic(() => import("./AstrolabeScene"), { ssr: false });

/**
 * Capa 3D ambiental de toda la página: fija, detrás del contenido y sin recibir clics.
 * Mientras carga (o sin WebGL) queda el degradado estático de fondo.
 */
export function SceneBackground() {
  const { resolvedTheme } = useTheme();
  const reduced = useReducedMotion();
  const mobile = useMediaQuery("(max-width: 767px)");

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 bg-bg">
      <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_70%_40%,rgb(11_30_61/0.9),transparent)] [.light_&]:opacity-0" />
      <AstrolabeScene light={resolvedTheme === "light"} reduced={!!reduced} mobile={mobile} />
      {/* Velo de legibilidad: el texto vive a la izquierda; en móvil, velo uniforme */}
      <div className="absolute inset-0 bg-[rgb(6_14_29/0.5)] md:bg-[linear-gradient(90deg,rgb(6_14_29/0.82)_0%,rgb(6_14_29/0.55)_38%,transparent_68%)] [.light_&]:bg-[rgb(248_247_244/0.55)] [.light_&]:md:bg-[linear-gradient(90deg,rgb(248_247_244/0.85)_0%,rgb(248_247_244/0.55)_38%,transparent_68%)]" />
    </div>
  );
}

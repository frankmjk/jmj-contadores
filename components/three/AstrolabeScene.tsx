"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { sceneState } from "@/lib/scene-store";

type Props = { light: boolean; reduced: boolean; mobile: boolean };

const GOLD = "#CA9A56";
const GOLD_PALE = "#E2B979";
const BRONZE = "#9A7032";

/** Generador determinista: la misma constelación en cada carga. */
function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Scroll y cursor normalizados, leídos por la escena en cada fotograma (sin re-render). */
function useInputs(mobile: boolean, reduced: boolean) {
  const input = useRef({ scroll: 0, mx: 0, my: 0 });
  useEffect(() => {
    const onScroll = () => {
      const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      input.current.scroll = Math.min(Math.max(window.scrollY / max, 0), 1);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      input.current.mx = (e.clientX / window.innerWidth - 0.5) * 0.9;
      input.current.my = (e.clientY / window.innerHeight - 0.5) * 0.6;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    if (!mobile && !reduced) window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
    };
  }, [mobile, reduced]);
  return input;
}

/**
 * Resolución adaptativa: si los fotogramas superan ~20 ms de forma sostenida, baja el DPR
 * en pasos (hasta 0.6); si hay margen de sobra, lo vuelve a subir. Así un equipo modesto
 * mantiene la fluidez a cambio de un fondo algo menos nítido (es ambiental, no contenido).
 */
function AdaptiveResolution({ max }: { max: number }) {
  const setDpr = useThree((s) => s.setDpr);
  const acc = useRef({ t: 0, n: 0, dpr: max, good: 0 });
  useFrame((_, dt) => {
    const a = acc.current;
    a.t += Math.min(dt, 0.1);
    a.n += 1;
    if (a.t < 1) return; // evalúa cada segundo
    const avg = a.t / a.n;
    let next = a.dpr;
    // Histéresis: baja de inmediato, pero solo sube tras 3 s seguidos con margen
    // (evita el vaivén reposo → sube → scroll → se atasca → baja)
    if (avg > 0.02) {
      next = Math.max(0.6, +(a.dpr - 0.2).toFixed(2));
      a.good = 0;
    } else if (avg < 0.0135 && ++a.good >= 3) {
      next = Math.min(max, +(a.dpr + 0.1).toFixed(2));
      a.good = 0;
    }
    if (next !== a.dpr) {
      a.dpr = next;
      setDpr(next);
    }
    a.t = 0;
    a.n = 0;
  });
  return null;
}

function Astrolabe({ light, reduced, mobile }: Props) {
  const group = useRef<THREE.Group>(null);
  const prism = useRef<THREE.Mesh>(null);
  const wire = useRef<THREE.LineSegments>(null);
  const r1 = useRef<THREE.Mesh>(null);
  const r2 = useRef<THREE.Mesh>(null);
  const r3 = useRef<THREE.Mesh>(null);
  const dust = useRef<THREE.Points>(null);
  const smooth = useRef({ scroll: 0, mx: 0, my: 0, speed: 1 });
  const input = useInputs(mobile, reduced);
  const { camera } = useThree();

  const { prismGeo, edgesGeo, dustGeo } = useMemo(() => {
    const prismGeo = new THREE.OctahedronGeometry(1.65, 0);
    const edgesGeo = new THREE.EdgesGeometry(prismGeo);
    const rand = rng(11);
    const count = mobile ? 80 : 180;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (rand() - 0.5) * 18;
      arr[i * 3 + 1] = (rand() - 0.5) * 12;
      arr[i * 3 + 2] = (rand() - 0.5) * 14;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    return { prismGeo, edgesGeo, dustGeo };
  }, [mobile]);

  useEffect(() => () => [prismGeo, edgesGeo, dustGeo].forEach((g) => g.dispose()), [prismGeo, edgesGeo, dustGeo]);

  // Posición base: a la derecha en escritorio (el texto vive a la izquierda); arriba y más lejos en móvil
  const base = mobile ? new THREE.Vector3(2.2, 2.6, -5) : new THREE.Vector3(2.7, 0, 0);

  useFrame((_, dt) => {
    const s = smooth.current;
    const k = 1 - Math.exp(-dt * 3.6); // amortiguación independiente de los fps
    s.scroll += (input.current.scroll - s.scroll) * k;
    s.mx += (input.current.mx - s.mx) * k;
    s.my += (input.current.my - s.my) * k;

    // Cámara coreografiada por los 5 capítulos
    const sc = s.scroll;
    camera.position.set(1.6 - Math.sin(sc * Math.PI * 2) * 2.2 + s.mx * 0.6, 0.2 - sc * 0.8 - s.my * 0.5, 8.2 - sc * 3.4);
    camera.lookAt(base.x * 0.4, base.y * 0.5, 0);

    // Velocidad según el servicio activo + pulso al cambiar de plan/servicio
    const target = 1 + sceneState.mode * 0.45 + sceneState.pulse * 2.2;
    s.speed += (target - s.speed) * k;
    sceneState.pulse = Math.max(0, sceneState.pulse - dt * 1.4);
    const v = dt * 60 * s.speed;

    if (prism.current && wire.current) {
      prism.current.rotation.y += 0.004 * v;
      prism.current.rotation.x += 0.002 * v;
      wire.current.rotation.copy(prism.current.rotation);
    }
    if (r1.current) r1.current.rotation.z += 0.003 * v;
    if (r2.current) r2.current.rotation.x += 0.0025 * v;
    if (r3.current) r3.current.rotation.y -= 0.002 * v;
    if (dust.current) dust.current.rotation.y += 0.0005 * dt * 60;
    if (group.current) group.current.scale.setScalar(1 + sceneState.pulse * 0.035);
  });

  const ringColor = light ? BRONZE : GOLD;

  return (
    <>
      <group ref={group} position={base}>
        <mesh ref={prism} geometry={prismGeo}>
          <meshStandardMaterial
            color={light ? "#dfe5ef" : "#0B1E3D"}
            metalness={0.15}
            roughness={0.2}
            // Sin mapa de entorno un cristal oscuro se ve negro: brillo propio zafiro
            emissive={light ? "#000000" : "#16336a"}
            emissiveIntensity={light ? 0 : 0.55}
            transparent
            opacity={light ? 0.7 : 0.85}
          />
        </mesh>
        <lineSegments ref={wire} geometry={edgesGeo} scale={1.01}>
          <lineBasicMaterial color={light ? BRONZE : GOLD_PALE} transparent opacity={0.9} />
        </lineSegments>
        <mesh ref={r1} rotation={[Math.PI * 0.38, 0, 0]}>
          <torusGeometry args={[2.35, 0.025, 16, 120]} />
          <meshStandardMaterial color={ringColor} metalness={0.7} roughness={0.28} emissive={ringColor} emissiveIntensity={0.22} />
        </mesh>
        <mesh ref={r2} rotation={[0, Math.PI * 0.42, 0]}>
          <torusGeometry args={[2.85, 0.018, 16, 120]} />
          <meshStandardMaterial color={ringColor} metalness={0.7} roughness={0.28} emissive={ringColor} emissiveIntensity={0.22} />
        </mesh>
        <mesh ref={r3} rotation={[-Math.PI * 0.25, 0, 0]}>
          <torusGeometry args={[3.3, 0.01, 12, 120]} />
          <meshStandardMaterial color={ringColor} metalness={0.7} roughness={0.28} emissive={ringColor} emissiveIntensity={0.22} />
        </mesh>
      </group>
      <points ref={dust} geometry={dustGeo}>
        <pointsMaterial color={ringColor} size={0.04} transparent opacity={0.6} depthWrite={false} />
      </points>
    </>
  );
}

export default function AstrolabeScene({ light, reduced, mobile }: Props) {
  const [visible, setVisible] = useState(true);
  const maxDpr = Math.min(typeof window !== "undefined" ? window.devicePixelRatio : 1, mobile ? 1.5 : 2);
  const [ready, setReady] = useState(false);

  // Pestaña oculta: la escena se detiene por completo
  useEffect(() => {
    const onVis = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const bg = light ? "#F8F7F4" : "#060E1D";

  return (
    <div className="absolute inset-0 transition-opacity duration-[1200ms] ease-out" style={{ opacity: ready ? 1 : 0 }}>
      <Canvas
        dpr={maxDpr}
        frameloop={reduced ? "demand" : visible ? "always" : "never"}
        camera={{ position: [1.6, 0.2, 8.2], fov: 45, near: 0.1, far: 100 }}
        // Antialias solo en pantallas de densidad 1 (en retina no se nota y cuesta)
        gl={{ antialias: !mobile && maxDpr < 1.5, alpha: false, powerPreference: "high-performance" }}
        onCreated={() => setReady(true)}
        style={{ pointerEvents: "none" }}
        aria-hidden
      >
        <color attach="background" args={[bg]} />
        <fogExp2 attach="fog" args={[bg, 0.042]} />
        <ambientLight color="#9FB0CC" intensity={light ? 1.1 : 0.6} />
        <directionalLight color="#F0D78C" intensity={2.6} position={[5, 6, 7]} />
        <directionalLight color="#1D4ED8" intensity={light ? 0.6 : 1.5} position={[-6, -4, -3]} />
        <Astrolabe light={light} reduced={reduced} mobile={mobile} />
        {!reduced && <AdaptiveResolution max={maxDpr} />}
      </Canvas>
    </div>
  );
}

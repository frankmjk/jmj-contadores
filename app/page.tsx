import { SpatialCursor } from "@/components/fx/SpatialCursor";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Pricing } from "@/components/sections/Pricing";
import { Services } from "@/components/sections/Services";
import { SunatConsole } from "@/components/sections/SunatConsole";
import { SceneBackground } from "@/components/three/SceneBackground";

export default function Home() {
  return (
    // overflow-x-clip: ninguna animación ni elemento flotante genera scroll lateral
    <div className="relative min-h-[100dvh] overflow-x-clip">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-sm focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent"
      >
        Saltar al contenido
      </a>
      {/* Capa 3D ambiental: fija, detrás de todo y sin recibir clics */}
      <SceneBackground />
      <SpatialCursor />
      <ScrollProgress />
      <Header />
      <main id="main" className="relative">
        <Hero />
        <SunatConsole />
        <Services />
        <Pricing />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

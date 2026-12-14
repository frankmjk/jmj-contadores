import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Providers } from "@/components/Providers";
import { site } from "@/lib/site";
import "./globals.css";

/* Lora e Inter (Google Fonts) autoalojadas: sin peticiones externas ni saltos de layout */
const lora = localFont({
  src: [
    { path: "./fonts/lora-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/lora-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "./fonts/lora-latin-600-italic.woff2", weight: "600", style: "italic" },
  ],
  variable: "--font-lora",
  display: "swap",
  fallback: ["Georgia", "serif"],
});

/* IBM Plex Mono: solo para cifras y códigos de la consola de cumplimiento */
const plexMono = localFont({
  src: [
    { path: "./fonts/ibm-plex-mono-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/ibm-plex-mono-latin-500-normal.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-plex-mono",
  display: "swap",
  fallback: ["ui-monospace", "Menlo", "Consolas", "monospace"],
});

const inter = localFont({
  src: [
    { path: "./fonts/inter-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/inter-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/inter-latin-600-normal.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-inter",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "JMJ Contadores | Estudio contable y asesoría tributaria en Perú",
    template: "%s | JMJ Contadores",
  },
  description: site.description,
  keywords: [
    "estudio contable Lima",
    "contador para pymes",
    "asesoría tributaria SUNAT",
    "Nuevo RUS",
    "Régimen MYPE Tributario",
    "RER",
    "outsourcing contable",
    "outsourcing de planillas",
    "planillas PLAME",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_PE",
    siteName: site.name,
    title: "JMJ Contadores · Estudio contable",
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#071122" },
    { media: "(prefers-color-scheme: light)", color: "#F8F7F4" },
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AccountingService",
  name: site.name,
  description: site.description,
  url: site.url,
  telephone: site.contact.phoneDisplay.replace(/\s/g, ""),
  areaServed: { "@type": "Country", name: "Perú" },
  // Estudio 100% online: sin dirección física
  availableLanguage: "es",
  knowsAbout: ["Asesoría tributaria", "Outsourcing contable", "Outsourcing de planillas"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-PE" className={`${lora.variable} ${inter.variable} ${plexMono.variable} dark`} suppressHydrationWarning>
      <body>
        <Providers>{children}</Providers>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}

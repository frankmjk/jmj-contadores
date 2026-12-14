import { Container } from "@/components/ui/SectionHeading";
import { nav, site } from "@/lib/site";
import { Monogram } from "./Monogram";

/** Pie mínimo de Stitch: monograma, capítulos y datos de la Oficina Online. */
export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="hud relative border-t border-[rgb(202_154_86/0.2)] pb-28 pt-10 sm:pb-10">
      <Container className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <Monogram />
          <div>
            <p className="font-serif text-lg font-semibold text-fg">{site.name}</p>
            <p className="text-xs text-muted">{site.tagline}</p>
          </div>
        </div>
        <nav aria-label="Capítulos">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {nav.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className="inline-flex min-h-9 items-center font-mono text-[0.8125rem] uppercase tabular-nums text-muted transition-colors hover:text-accent-text">
                  {n.n} / {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="font-mono text-[0.8125rem] tabular-nums text-muted">
          © {year} {site.name} · {site.contact.office}
        </p>
      </Container>
    </footer>
  );
}

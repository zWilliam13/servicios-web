import Link from "next/link";
import { HeroVisual } from "@/components/marketing/HeroVisual";

const garantias = ["Diagnóstico sin tecnicismos", "Alcance por escrito", "Contenido administrable"];

const metricas = [
  ["1ra", "versión funcional"],
  ["48 h", "respuesta inicial"],
  ["0", "software innecesario"],
];

export function HomeHero() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-16 pt-14 sm:pb-24 sm:pt-20">
      <div className="grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr]">
        <div>
          <p className="w-fit rounded-full border border-border bg-surface px-3 py-1 text-xs font-semibold text-accent">
            Webs claras + automatización útil
          </p>
          <h1 className="mt-6 max-w-4xl text-balance font-serif text-5xl font-semibold leading-[0.95] text-foreground sm:text-6xl lg:text-7xl">
            Tu negocio puede responder mejor sin vivir pegado al WhatsApp.
          </h1>
          <p className="mt-7 max-w-2xl text-pretty text-lg leading-8 text-muted">
            Creamos páginas web, formularios y flujos simples para ordenar consultas, cotizaciones
            y seguimiento. Primero resolvemos lo que te quita tiempo; después escalamos con calma.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              href="/contacto"
              className="rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground shadow-[0_14px_34px_rgba(148,71,31,0.24)] transition hover:-translate-y-0.5 hover:bg-accent/95 active:translate-y-0"
            >
              Solicitar cotización
            </Link>
            <Link
              href="/portafolio"
              className="rounded-xl border border-border bg-surface px-5 py-3 text-sm font-semibold text-foreground transition hover:-translate-y-0.5 hover:border-accent/40 active:translate-y-0"
            >
              Ver ejemplos
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap gap-2 text-xs font-medium text-muted">
            {garantias.map((item) => (
              <span key={item} className="rounded-xl border border-border bg-surface px-3 py-2">
                {item}
              </span>
            ))}
          </div>

          <dl className="mt-10 grid max-w-2xl grid-cols-3 gap-4 border-t border-border pt-6">
            {metricas.map(([valor, label]) => (
              <div key={label}>
                <dt className="text-2xl font-semibold text-foreground">{valor}</dt>
                <dd className="mt-1 text-xs leading-5 text-muted">{label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { AccentTile } from "@/components/marketing/AccentTile";
import { listPortafolioActivo } from "@/modules/contenido/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Portafolio",
  description: "Proyectos de ejemplo y proyectos internos.",
};

const ETIQUETA_ESTADO: Record<string, string> = {
  DEMO_INTERNO: "Proyecto interno / demostrativo",
  EN_PROGRESO: "En progreso",
  COMPLETADO: "Completado",
};

export default async function PortafolioPage() {
  const proyectos = await listPortafolioActivo();

  return (
    <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
      <p className="text-sm font-semibold text-accent">Portafolio</p>
      <h1 className="mt-3 text-balance font-serif text-5xl font-semibold leading-tight text-foreground">
        Ejemplos de soluciones que explican el tipo de trabajo que hacemos.
      </h1>
      <p className="mt-5 max-w-2xl text-pretty text-lg leading-8 text-muted">
        Estamos empezando, así que mostramos proyectos internos o demostrativos con honestidad.
        Sirven para ver el enfoque, la claridad y el tipo de sistemas que podemos construir.
      </p>

      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        {proyectos.map((proyecto, index) => (
          <Link
            key={proyecto.id}
            href={`/portafolio/${proyecto.slug}`}
            className="group flex min-h-72 flex-col rounded-3xl bg-surface p-6 shadow-[inset_0_0_0_1px_var(--border)] transition hover:-translate-y-1 hover:shadow-[0_18px_44px_rgba(86,55,29,0.12)] active:translate-y-0"
          >
            <div className="flex items-start justify-between gap-4">
              <AccentTile index={index} />
              <p className="max-w-44 text-right text-xs font-semibold leading-5 text-muted">
                {ETIQUETA_ESTADO[proyecto.estadoProyecto] ?? proyecto.estadoProyecto}
              </p>
            </div>
            <h2 className="mt-10 text-2xl font-semibold leading-8 text-foreground">{proyecto.nombre}</h2>
            <p className="mt-3 text-sm leading-6 text-muted">{proyecto.tipoSolucion}</p>
            <span className="mt-auto pt-8 text-sm font-semibold text-accent transition group-hover:translate-x-1">
              Ver caso →
            </span>
          </Link>
        ))}
      </div>

      {proyectos.length === 0 && (
        <p className="mt-10 rounded-3xl bg-surface p-6 text-sm text-muted shadow-[inset_0_0_0_1px_var(--border)]">
          Todavía no hay proyectos publicados.
        </p>
      )}
    </div>
  );
}

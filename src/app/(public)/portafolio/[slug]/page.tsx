import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/marketing/Breadcrumbs";
import { WarmVisual } from "@/components/marketing/WarmVisual";
import { getProyectoPortafolioPorSlug } from "@/modules/contenido/queries";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ slug: string }>;
};

const ETIQUETA_ESTADO: Record<string, string> = {
  DEMO_INTERNO: "Proyecto interno / demostrativo",
  EN_PROGRESO: "En progreso",
  COMPLETADO: "Completado",
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const proyecto = await getProyectoPortafolioPorSlug(slug);
  if (!proyecto) return {};
  return {
    title: proyecto.nombre,
    description: proyecto.tipoSolucion,
  };
}

export default async function ProyectoDetallePage({ params }: Props) {
  const { slug } = await params;
  const proyecto = await getProyectoPortafolioPorSlug(slug);

  if (!proyecto) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
      <Breadcrumbs
        items={[
          { label: "Inicio", href: "/" },
          { label: "Portafolio", href: "/portafolio" },
          { label: proyecto.nombre },
        ]}
      />

      <div className="mt-10 grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="w-fit rounded-xl bg-surface px-3 py-1 text-xs font-semibold text-muted shadow-[inset_0_0_0_1px_var(--border)]">
            {ETIQUETA_ESTADO[proyecto.estadoProyecto] ?? proyecto.estadoProyecto}
          </p>
          <h1 className="mt-5 text-balance font-serif text-5xl font-semibold leading-tight text-foreground">
            {proyecto.nombre}
          </h1>
          <p className="mt-4 text-lg leading-8 text-muted">{proyecto.tipoSolucion}</p>
        </div>

        {proyecto.capturas.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {proyecto.capturas.map((captura, i) => (
              <div
                key={captura + "-" + i}
                className="aspect-[16/10] overflow-hidden rounded-3xl bg-terracota-soft shadow-[inset_0_0_0_1px_var(--border)]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- URLs libres cargadas por el admin, fuera de dominios conocidos */}
                <img
                  src={captura}
                  alt={
                    proyecto.capturas.length > 1
                      ? `Captura ${i + 1} de ${proyecto.nombre}`
                      : proyecto.nombre
                  }
                  className="h-full w-full object-cover object-top"
                  loading={i === 0 ? "eager" : "lazy"}
                  decoding="async"
                  fetchPriority={i === 0 ? "high" : undefined}
                />
              </div>
            ))}
          </div>
        ) : (
          <WarmVisual className="min-h-[360px]" />
        )}
      </div>

      <div className="mt-14 grid gap-4 lg:grid-cols-3">
        <section className="rounded-3xl bg-surface p-7 shadow-[inset_0_0_0_1px_var(--border)]">
          <h2 className="text-sm font-semibold text-accent">Problema identificado</h2>
          <p className="mt-3 text-sm leading-6 text-muted">{proyecto.problemaIdentificado}</p>
        </section>
        <section className="rounded-3xl bg-surface p-7 shadow-[inset_0_0_0_1px_var(--border)] lg:col-span-2">
          <h2 className="text-sm font-semibold text-accent">Solución desarrollada</h2>
          <p className="mt-3 text-sm leading-6 text-muted">{proyecto.solucionDesarrollada}</p>
        </section>
        <section className="rounded-3xl bg-foreground p-7 text-background lg:col-span-3">
          <h2 className="text-sm font-semibold text-background/80">Tecnologías utilizadas</h2>
          <p className="mt-3 text-sm leading-6 text-background/70">{proyecto.tecnologias.join(" · ")}</p>
        </section>
      </div>
    </div>
  );
}

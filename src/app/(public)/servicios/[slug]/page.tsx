import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AccentTile } from "@/components/marketing/AccentTile";
import { Breadcrumbs } from "@/components/marketing/Breadcrumbs";
import { getServicioPorSlug } from "@/modules/contenido/queries";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const servicio = await getServicioPorSlug(slug);
  if (!servicio) return {};
  return {
    title: servicio.nombre,
    description: servicio.descripcion,
  };
}

export default async function ServicioDetallePage({ params }: Props) {
  const { slug } = await params;
  const servicio = await getServicioPorSlug(slug);

  if (!servicio) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
      <Breadcrumbs
        items={[
          { label: "Inicio", href: "/" },
          { label: "Servicios", href: "/servicios" },
          { label: servicio.nombre },
        ]}
      />

      <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_22rem]">
        <article>
          <AccentTile />
          <h1 className="mt-6 text-balance font-serif text-5xl font-semibold leading-tight text-foreground">
            {servicio.nombre}
          </h1>
          <p className="mt-5 max-w-3xl text-pretty text-lg leading-8 text-muted">{servicio.descripcion}</p>

          <section className="mt-12 rounded-3xl bg-surface p-7 shadow-[inset_0_0_0_1px_var(--border)]">
            <h2 className="text-sm font-semibold text-accent">Problema que ayuda a resolver</h2>
            <p className="mt-3 text-sm leading-6 text-muted">{servicio.problemaResuelve}</p>
          </section>

          <section className="mt-4 rounded-3xl bg-surface p-7 shadow-[inset_0_0_0_1px_var(--border)]">
            <h2 className="text-sm font-semibold text-accent">Qué incluye</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {servicio.incluye.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-6 text-foreground">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </article>

        <aside className="h-fit rounded-[1.75rem] bg-foreground p-7 text-background shadow-[0_18px_54px_rgba(36,29,23,0.18)] lg:sticky lg:top-28">
          <p className="text-sm text-background/60">Referencia</p>
          <p className="mt-2 text-2xl font-semibold">{servicio.precioReferencial ?? "Cotización según alcance"}</p>
          <p className="mt-4 text-sm leading-6 text-background/70">
            Revisamos tu caso antes de cerrar alcance para que no pagues por piezas que no necesitas.
          </p>
          <Link
            href="/contacto"
            className="mt-7 block rounded-xl bg-accent px-4 py-3 text-center text-sm font-semibold text-accent-foreground transition hover:-translate-y-0.5 hover:bg-accent/95 active:translate-y-0"
          >
            Solicitar cotización
          </Link>
        </aside>
      </div>
    </div>
  );
}

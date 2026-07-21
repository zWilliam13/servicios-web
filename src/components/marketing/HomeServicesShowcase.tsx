import Link from "next/link";
import { AccentTile } from "@/components/marketing/AccentTile";
import { FadeIn } from "@/components/marketing/FadeIn";

type ServicioResumen = {
  id: string;
  slug: string;
  nombre: string;
  descripcion: string;
};

export function HomeServicesShowcase({ servicios }: { servicios: ServicioResumen[] }) {
  const [principal, ...resto] = servicios;

  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <FadeIn>
        <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr]">
          <div>
            <p className="text-sm font-semibold text-accent">Servicios principales</p>
            <h2 className="mt-3 text-balance font-serif text-4xl font-semibold leading-tight text-foreground">
              Piezas concretas para convertir intención en contacto.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-6 text-muted">
              No vendemos un paquete inflado. Armamos la combinación justa según lo que el negocio
              necesita ordenar primero.
            </p>
            <Link href="/servicios" className="mt-7 inline-block text-sm font-semibold text-accent hover:underline">
              Ver todos →
            </Link>
          </div>

          {principal ? (
            <div className="grid gap-4 md:grid-cols-2">
              <Link
                href={`/servicios/${principal.slug}`}
                className="group flex min-h-[25rem] flex-col rounded-[1.75rem] bg-foreground p-7 text-background shadow-[0_22px_70px_rgba(36,29,23,0.18)] transition hover:-translate-y-1 active:translate-y-0 md:row-span-2"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="rounded-xl bg-background/12 px-3 py-1 text-xs font-semibold text-background/72">
                    Servicio de entrada
                  </span>
                  <span className="text-background/55 transition group-hover:translate-x-1 group-hover:text-background">
                    →
                  </span>
                </div>
                <h3 className="mt-auto text-balance text-3xl font-semibold leading-tight">{principal.nombre}</h3>
                <p className="mt-4 text-sm leading-6 text-background/68">{principal.descripcion}</p>
              </Link>

              {resto.map((servicio, index) => (
                <Link
                  key={servicio.id}
                  href={`/servicios/${servicio.slug}`}
                  className="group flex min-h-48 flex-col rounded-[1.75rem] bg-surface p-6 shadow-[inset_0_0_0_1px_var(--border)] transition hover:-translate-y-1 hover:shadow-[0_18px_44px_rgba(86,55,29,0.12)] active:translate-y-0"
                >
                  <div className="flex items-start justify-between gap-4">
                    <AccentTile index={index + 1} />
                    <span className="text-sm text-muted transition group-hover:translate-x-1 group-hover:text-accent">
                      →
                    </span>
                  </div>
                  <h3 className="mt-7 text-lg font-semibold leading-6 text-foreground">{servicio.nombre}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted">{servicio.descripcion}</p>
                </Link>
              ))}
            </div>
          ) : (
            <div className="rounded-[1.75rem] bg-surface p-7 shadow-[inset_0_0_0_1px_var(--border)]">
              <p className="font-semibold text-foreground">Todavía no hay servicios publicados.</p>
              <p className="mt-2 text-sm leading-6 text-muted">
                Cuando publiques servicios desde el panel, aparecerán aquí.
              </p>
            </div>
          )}
        </div>
      </FadeIn>
    </section>
  );
}

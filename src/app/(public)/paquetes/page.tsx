import type { Metadata } from "next";
import Link from "next/link";
import { AccentTile } from "@/components/marketing/AccentTile";
import { listPaquetesActivos } from "@/modules/contenido/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Paquetes",
  description: "Paquetes referenciales para empezar tu proyecto web.",
};

const FONDOS = ["bg-terracota-soft", "bg-mostaza-soft", "bg-salvia-soft"];

export default async function PaquetesPage() {
  const paquetes = await listPaquetesActivos();

  return (
    <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
      <p className="text-sm font-semibold text-accent">Paquetes</p>
      <h1 className="mt-3 text-balance font-serif text-5xl font-semibold leading-tight text-foreground">
        Puntos de partida para conversar con números claros.
      </h1>
      <p className="mt-5 max-w-2xl text-pretty text-lg leading-8 text-muted">
        Estos paquetes no son una lista cerrada de precios. Sirven para ordenar alcance,
        prioridades y una primera versión que tenga sentido para tu negocio hoy.
      </p>

      {paquetes.length > 0 ? (
        <>
          <div className="mt-14 grid gap-4 lg:grid-cols-3">
            {paquetes.map((paquete, index) => {
              const esRecomendado = paquetes.length === 3 && index === 1;
              return (
                <article
                  key={paquete.id}
                  className={`relative flex min-h-[34rem] flex-col rounded-[1.75rem] p-7 shadow-[inset_0_0_0_1px_rgba(36,29,23,0.08)] ${FONDOS[index % FONDOS.length]} ${
                    esRecomendado ? "ring-2 ring-accent lg:-translate-y-4" : ""
                  }`}
                >
                  {esRecomendado && (
                    <span className="absolute -top-3 left-7 rounded-lg bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                      Recomendado
                    </span>
                  )}
                  <AccentTile index={index} onColor />
                  <h2 className="mt-6 text-2xl font-semibold leading-8 text-foreground">{paquete.nombre}</h2>
                  <p className="mt-3 min-h-12 text-sm leading-6 text-muted">{paquete.dirigidoA}</p>
                  <p className="mt-6 text-sm leading-6 text-muted">{paquete.descripcion}</p>

                  <ul className="mt-8 flex-1 space-y-3">
                    {paquete.incluye.map((item) => (
                      <li key={item} className="flex gap-3 text-sm leading-6 text-foreground">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-8 text-lg font-semibold text-foreground">
                    {paquete.precioReferencial ?? "Cotización según alcance"}
                  </p>
                  <Link
                    href="/contacto"
                    className={
                      esRecomendado
                        ? "mt-5 rounded-xl bg-accent px-4 py-3 text-center text-sm font-semibold text-accent-foreground shadow-[0_14px_34px_rgba(148,71,31,0.22)] transition hover:-translate-y-0.5 active:translate-y-0"
                        : "mt-5 rounded-xl border border-accent/35 bg-background/50 px-4 py-3 text-center text-sm font-semibold text-accent transition hover:-translate-y-0.5 hover:bg-background active:translate-y-0"
                    }
                  >
                    Solicitar cotización
                  </Link>
                </article>
              );
            })}
          </div>

          <p className="mt-8 max-w-2xl text-sm leading-6 text-muted">
            El precio final depende del alcance, las funcionalidades, el contenido disponible y el
            nivel de personalización del proyecto.
          </p>
        </>
      ) : (
        <p className="mt-10 text-sm text-muted">
          Todavía no tenemos paquetes publicados.{" "}
          <Link href="/contacto" className="font-semibold text-accent underline underline-offset-4">
            Escríbenos
          </Link>{" "}
          y te contamos en qué podemos ayudarte.
        </p>
      )}
    </div>
  );
}

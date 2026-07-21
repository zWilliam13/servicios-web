import type { Metadata } from "next";
import Link from "next/link";
import { AccentTile } from "@/components/marketing/AccentTile";
import { listServiciosActivos } from "@/modules/contenido/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Servicios",
  description: "Servicios de desarrollo web y automatización para pequeños negocios.",
};

export default async function ServiciosPage() {
  const servicios = await listServiciosActivos();

  return (
    <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
      <p className="text-sm font-semibold text-accent">Servicios</p>
      <h1 className="mt-3 text-balance font-serif text-5xl font-semibold leading-tight text-foreground">
        Soluciones digitales para ordenar, vender y responder mejor.
      </h1>
      <p className="mt-5 max-w-2xl text-pretty text-lg leading-8 text-muted">
        Estos son los servicios en los que solemos ayudar a negocios como el tuyo. Si tu necesidad
        no calza exactamente con alguno, cuéntanos igual: la mayoría de proyectos combinan varias
        de estas partes.
      </p>

      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        {servicios.map((servicio, index) => (
          <Link
            key={servicio.id}
            href={`/servicios/${servicio.slug}`}
            className="group flex min-h-64 flex-col rounded-3xl bg-surface p-6 shadow-[inset_0_0_0_1px_var(--border)] transition hover:-translate-y-1 hover:shadow-[0_18px_44px_rgba(86,55,29,0.12)] active:translate-y-0"
          >
            <div className="flex items-start justify-between gap-4">
              <AccentTile index={index} />
              <p className="whitespace-nowrap rounded-xl bg-background px-3 py-1 text-sm font-semibold text-accent">
                {servicio.precioReferencial ?? "Cotizar"}
              </p>
            </div>
            <p className="mt-8 text-xl font-semibold leading-7 text-foreground">{servicio.nombre}</p>
            <p className="mt-3 text-sm leading-6 text-muted">{servicio.descripcion}</p>
            <span className="mt-auto pt-8 text-sm font-semibold text-accent transition group-hover:translate-x-1">
              Ver detalle →
            </span>
          </Link>
        ))}
      </div>

      {servicios.length === 0 && (
        <p className="mt-10 text-sm text-muted">
          Todavía no tenemos servicios publicados en esta sección.{" "}
          <Link href="/contacto" className="font-semibold text-accent underline underline-offset-4">
            Escríbenos
          </Link>{" "}
          y te contamos en qué podemos ayudarte.
        </p>
      )}
    </div>
  );
}

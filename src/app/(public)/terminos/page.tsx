import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Términos de servicio",
  description: "Condiciones generales para solicitar servicios y cotizaciones.",
};

const SECCIONES = [
  {
    titulo: "Cotizaciones",
    texto:
      "Las cotizaciones son referenciales hasta que el alcance, los tiempos, entregables y condiciones queden confirmados por escrito.",
  },
  {
    titulo: "Contenido y materiales",
    texto:
      "El cliente es responsable de entregar textos, imágenes, datos de productos y accesos necesarios para avanzar con el proyecto.",
  },
  {
    titulo: "Cambios de alcance",
    texto:
      "Si aparecen nuevas funcionalidades o cambios relevantes durante el desarrollo, se revisan tiempos y costos antes de implementarlos.",
  },
  {
    titulo: "Soporte",
    texto:
      "El soporte y las mejoras posteriores se coordinan según el acuerdo específico de cada proyecto.",
  },
];

export default function TerminosPage() {
  return (
    <article className="mx-auto max-w-4xl px-6 py-20 sm:py-24">
      <p className="text-sm font-semibold text-accent">Legal</p>
      <h1 className="mt-3 text-balance font-serif text-5xl font-semibold leading-tight text-foreground">
        Términos de servicio
      </h1>
      <p className="mt-5 max-w-2xl text-pretty text-lg leading-8 text-muted">
        Estos términos describen las condiciones generales bajo las que {siteConfig.nombre} recibe
        solicitudes y coordina proyectos digitales.
      </p>

      <div className="mt-12 grid gap-4">
        {SECCIONES.map((seccion) => (
          <section key={seccion.titulo} className="rounded-3xl bg-surface p-7 shadow-[inset_0_0_0_1px_var(--border)]">
            <h2 className="font-semibold text-foreground">{seccion.titulo}</h2>
            <p className="mt-3 text-sm leading-6 text-muted">{seccion.texto}</p>
          </section>
        ))}
      </div>
    </article>
  );
}

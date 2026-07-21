import type { Metadata } from "next";
import Link from "next/link";
import { AccentTile } from "@/components/marketing/AccentTile";

export const metadata: Metadata = {
  title: "Cómo trabajamos",
  description: "Nuestro proceso de trabajo, paso a paso.",
};

const PASOS = [
  { titulo: "Escuchamos la necesidad", descripcion: "Conversamos sobre lo que buscas resolver, sin tecnicismos." },
  { titulo: "Revisamos el proceso actual", descripcion: "Entendemos cómo trabajas hoy antes de proponer nada." },
  { titulo: "Proponemos una solución inicial", descripcion: "Te mostramos una idea concreta de por dónde empezar." },
  { titulo: "Definimos alcance, tiempo y costo", descripcion: "Todo queda claro antes de comenzar." },
  { titulo: "Desarrollamos una primera versión", descripcion: "Construimos lo acordado, priorizando lo esencial." },
  { titulo: "Realizamos pruebas", descripcion: "Revisamos que todo funcione como se planeó." },
  { titulo: "Publicamos la solución", descripcion: "Tu proyecto queda disponible y en funcionamiento." },
  { titulo: "Brindamos soporte y mejoras", descripcion: "Seguimos disponibles para ajustes y siguientes etapas." },
];

export default function ComoTrabajamosPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
      <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr]">
        <aside>
          <p className="text-sm font-semibold text-accent">Cómo trabajamos</p>
          <h1 className="mt-3 text-balance font-serif text-5xl font-semibold leading-tight text-foreground">
            Un proceso visible para que cada decisión tenga contexto.
          </h1>
          <p className="mt-5 text-pretty text-lg leading-8 text-muted">
            Preferimos avanzar con claridad: primero entendemos, luego priorizamos y después
            construimos una versión útil que se pueda probar.
          </p>
          <Link
            href="/contacto"
            className="mt-8 inline-block rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground shadow-[0_14px_34px_rgba(148,71,31,0.22)] transition hover:-translate-y-0.5 hover:bg-accent/95 active:translate-y-0"
          >
            Empecemos a conversar
          </Link>
        </aside>

        <ol className="grid gap-4 sm:grid-cols-2">
          {PASOS.map((paso, index) => (
            <li key={paso.titulo} className="rounded-3xl bg-surface p-6 shadow-[inset_0_0_0_1px_var(--border)]">
              <AccentTile index={index} numero={index + 1} />
              <h2 className="mt-5 font-semibold text-foreground">{paso.titulo}</h2>
              <p className="mt-2 text-sm leading-6 text-muted">{paso.descripcion}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

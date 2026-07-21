import Link from "next/link";
import { FadeIn } from "@/components/marketing/FadeIn";

const pasos = [
  ["01", "Diagnóstico", "Entendemos el negocio, los canales actuales y dónde se pierde tiempo."],
  ["02", "Alcance", "Priorizamos una primera versión con entregables, tiempos y costo definidos."],
  ["03", "Construcción", "Desarrollamos, probamos y ajustamos con revisiones concretas."],
  ["04", "Publicación", "Dejamos la solución funcionando y preparada para mejoras posteriores."],
];

export function HomeProcessSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <FadeIn className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr]">
        <div>
          <p className="text-sm font-semibold text-accent">Proceso</p>
          <h2 className="mt-3 text-balance font-serif text-4xl font-semibold leading-tight text-foreground">
            Avanzamos con decisiones pequeñas, visibles y bien explicadas.
          </h2>
          <p className="mt-5 max-w-md text-sm leading-6 text-muted">
            Cada etapa deja una decisión tomada o un entregable revisable. Así el proyecto no se
            vuelve una caja negra.
          </p>
          <Link href="/como-trabajamos" className="mt-7 inline-block text-sm font-semibold text-accent hover:underline">
            Ver el proceso completo →
          </Link>
        </div>

        <div className="rounded-[1.75rem] bg-surface p-5 shadow-[inset_0_0_0_1px_var(--border)] sm:p-6">
          <ol className="grid gap-3">
            {pasos.map(([numero, titulo, descripcion], index) => (
              <li
                key={numero}
                className={`grid gap-4 rounded-3xl p-5 sm:grid-cols-[4rem_1fr] ${
                  index === 1 ? "bg-mostaza-soft" : "bg-background/72"
                }`}
              >
                <span className="font-serif text-3xl font-semibold leading-none text-accent">{numero}</span>
                <div>
                  <h3 className="font-semibold text-foreground">{titulo}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{descripcion}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </FadeIn>
    </section>
  );
}

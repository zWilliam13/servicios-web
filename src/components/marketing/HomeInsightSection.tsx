import { FadeIn } from "@/components/marketing/FadeIn";

const antes = [
  "Mensajes mezclados con consultas personales",
  "Cotizaciones que se pierden entre chats",
  "Información repetida en hojas distintas",
  "Clientes esperando la misma respuesta",
];

const despues = [
  "Formulario con datos mínimos bien ordenados",
  "Seguimiento claro de cada solicitud",
  "Página que explica servicios y precios base",
  "Respuestas iniciales más rápidas y consistentes",
];

export function HomeInsightSection() {
  return (
    <section className="border-y border-border bg-surface/72">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <FadeIn className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-semibold text-accent">Dónde empieza el problema</p>
            <h2 className="mt-3 text-balance font-serif text-4xl font-semibold leading-tight text-foreground">
              No necesitas más herramientas; necesitas que la información deje de escapar.
            </h2>
            <p className="mt-5 max-w-xl text-pretty text-sm leading-6 text-muted">
              La mayoría de negocios pequeños no fallan por falta de esfuerzo. Fallan porque las
              consultas, precios, pedidos y seguimientos viven en lugares separados.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <article className="rounded-[1.75rem] bg-background p-6 shadow-[inset_0_0_0_1px_var(--border)]">
              <p className="text-sm font-semibold text-rosa-texto">Hoy suele pasar</p>
              <ul className="mt-5 space-y-3">
                {antes.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-6 text-muted">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rosa" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-[1.75rem] bg-foreground p-6 text-background shadow-[0_18px_54px_rgba(36,29,23,0.16)]">
              <p className="text-sm font-semibold text-mostaza-soft">Lo dejamos listo para operar</p>
              <ul className="mt-5 space-y-3">
                {despues.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-6 text-background/72">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-mostaza" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

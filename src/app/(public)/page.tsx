import Link from "next/link";
import {
  listFaqsActivas,
  listPaquetesActivos,
  listServiciosActivos,
} from "@/modules/contenido/queries";
import { AccentTile } from "@/components/marketing/AccentTile";
import { FadeIn } from "@/components/marketing/FadeIn";
import { HomeHero } from "@/components/marketing/HomeHero";

export const dynamic = "force-dynamic";

const PASOS_PROCESO = [
  "Entendemos tu operación real",
  "Priorizamos lo que mueve el negocio",
  "Construimos una primera versión útil",
  "Medimos, ajustamos y seguimos",
];

const FONDOS_PAQUETE = ["bg-terracota-soft", "bg-mostaza-soft", "bg-salvia-soft"];

export default async function InicioPage() {
  const [servicios, paquetes, faqs] = await Promise.all([
    listServiciosActivos(),
    listPaquetesActivos(),
    listFaqsActivas(),
  ]);

  const serviciosDestacados = servicios.slice(0, 6);
  const faqsDestacadas = faqs.slice(0, 4);

  return (
    <div>
      <HomeHero />

      <section className="border-y border-border bg-surface/72">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-16 lg:grid-cols-[0.72fr_1.28fr]">
          <FadeIn>
            <p className="text-sm font-semibold text-accent">Cómo ayudamos</p>
            <h2 className="mt-3 text-balance font-serif text-4xl font-semibold leading-tight text-foreground">
              Tecnología pensada desde la forma en que ya trabaja tu negocio.
            </h2>
          </FadeIn>
          <FadeIn className="grid gap-4 sm:grid-cols-2">
            {[
              "Ordenamos consultas, pedidos y respuestas frecuentes para que no dependan de memoria.",
              "Creamos sitios que explican bien tu oferta y llevan al cliente hacia una acción clara.",
              "Automatizamos tareas repetidas solo cuando aportan tiempo, control o seguimiento real.",
              "Dejamos contenido administrable para que el sitio no se quede congelado después de publicar.",
            ].map((texto, index) => (
              <div key={texto} className="rounded-3xl bg-background p-5 shadow-[0_12px_38px_rgba(86,55,29,0.07)]">
                <AccentTile index={index} />
                <p className="mt-4 text-sm leading-6 text-foreground">{texto}</p>
              </div>
            ))}
          </FadeIn>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24">
        <FadeIn>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-accent">Servicios principales</p>
              <h2 className="mt-3 text-balance font-serif text-4xl font-semibold leading-tight text-foreground">
                Piezas concretas para mejorar tu presencia y operación digital.
              </h2>
            </div>
            <Link href="/servicios" className="text-sm font-semibold text-accent hover:underline">
              Ver todos →
            </Link>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {serviciosDestacados.map((servicio, index) => (
              <Link
                key={servicio.id}
                href={`/servicios/${servicio.slug}`}
                className="group flex min-h-56 flex-col rounded-3xl bg-surface p-6 shadow-[inset_0_0_0_1px_var(--border)] transition hover:-translate-y-1 hover:shadow-[0_18px_44px_rgba(86,55,29,0.12)] active:translate-y-0"
              >
                <div className="flex items-start justify-between gap-4">
                  <AccentTile index={index} />
                  <span className="text-sm text-muted transition group-hover:translate-x-1 group-hover:text-accent">
                    →
                  </span>
                </div>
                <p className="mt-8 text-lg font-semibold leading-6 text-foreground">{servicio.nombre}</p>
                <p className="mt-3 text-sm leading-6 text-muted">{servicio.descripcion}</p>
              </Link>
            ))}
          </div>
        </FadeIn>
      </section>

      <section className="bg-foreground text-background">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <FadeIn>
            <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
              <div>
                <p className="text-sm font-semibold text-mostaza-soft">Paquetes</p>
                <h2 className="mt-3 text-balance font-serif text-4xl font-semibold leading-tight">
                  Un punto de partida claro, ajustado al alcance real.
                </h2>
                <p className="mt-5 max-w-md text-sm leading-6 text-background/70">
                  Los paquetes ayudan a ordenar la conversación. El presupuesto final se define con
                  alcance, contenido y prioridades sobre la mesa.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                {paquetes.map((paquete, index) => {
                  const esRecomendado = paquetes.length === 3 && index === 1;
                  return (
                    <div
                      key={paquete.id}
                      className={`relative flex min-h-64 flex-col rounded-3xl p-6 text-foreground ${FONDOS_PAQUETE[index % FONDOS_PAQUETE.length]} ${
                        esRecomendado ? "ring-2 ring-background lg:-translate-y-3" : ""
                      }`}
                    >
                      {esRecomendado && (
                        <span className="absolute -top-3 left-6 rounded-lg bg-background px-3 py-1 text-xs font-semibold text-foreground">
                          Recomendado
                        </span>
                      )}
                      <p className="font-semibold">{paquete.nombre}</p>
                      <p className="mt-3 text-sm leading-6 text-muted">{paquete.dirigidoA}</p>
                      <p className="mt-auto pt-6 text-sm font-semibold">
                        {paquete.precioReferencial ?? "Cotización según alcance"}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24">
        <FadeIn>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-sm font-semibold text-accent">Proceso</p>
              <h2 className="mt-3 text-balance font-serif text-4xl font-semibold leading-tight text-foreground">
                Avanzamos con decisiones pequeñas, visibles y bien explicadas.
              </h2>
              <Link href="/como-trabajamos" className="mt-7 inline-block text-sm font-semibold text-accent hover:underline">
                Ver el proceso completo →
              </Link>
            </div>
            <ol className="grid gap-4 sm:grid-cols-2">
              {PASOS_PROCESO.map((paso, index) => (
                <li key={paso} className="rounded-3xl border border-border bg-surface/78 p-6">
                  <AccentTile index={index} numero={index + 1} />
                  <p className="mt-5 font-semibold text-foreground">{paso}</p>
                </li>
              ))}
            </ol>
          </div>
        </FadeIn>
      </section>

      <section className="border-y border-border bg-rosa-soft/70">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <FadeIn>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="text-balance font-serif text-4xl font-semibold leading-tight text-foreground">
                Dudas frecuentes antes de empezar
              </h2>
              <Link href="/preguntas-frecuentes" className="text-sm font-semibold text-accent hover:underline">
                Ver todas →
              </Link>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {faqsDestacadas.map((faq) => (
                <article key={faq.id} className="rounded-3xl bg-background/72 p-6">
                  <h3 className="font-semibold text-foreground">{faq.pregunta}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted">{faq.respuesta}</p>
                </article>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24">
        <FadeIn className="grid gap-8 rounded-[2rem] bg-terracota-soft p-8 sm:p-12 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h2 className="text-balance font-serif text-4xl font-semibold leading-tight text-foreground">
              Cuéntanos dónde se atasca tu operación.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-muted">
              Te respondemos con una evaluación honesta de qué conviene construir primero y qué
              puede esperar.
            </p>
          </div>
          <Link
            href="/contacto"
            className="w-fit rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground shadow-[0_14px_34px_rgba(148,71,31,0.24)] transition hover:-translate-y-0.5 hover:bg-accent/95 active:translate-y-0"
          >
            Ir al formulario
          </Link>
        </FadeIn>
      </section>
    </div>
  );
}

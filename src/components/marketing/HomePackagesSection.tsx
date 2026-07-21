import Link from "next/link";
import { FadeIn } from "@/components/marketing/FadeIn";

type PaqueteResumen = {
  id: string;
  nombre: string;
  dirigidoA: string;
  precioReferencial: string | null;
};

const fondos = ["bg-terracota-soft", "bg-mostaza-soft", "bg-salvia-soft"];

export function HomePackagesSection({ paquetes }: { paquetes: PaqueteResumen[] }) {
  return (
    <section className="border-y border-border bg-background/62">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <FadeIn className="grid gap-8 lg:grid-cols-[0.68fr_1.32fr]">
          <div className="rounded-[1.75rem] bg-foreground p-7 text-background shadow-[0_20px_64px_rgba(36,29,23,0.18)]">
            <p className="text-sm font-semibold text-mostaza-soft">Paquetes</p>
            <h2 className="mt-3 text-balance font-serif text-4xl font-semibold leading-tight">
              Empieza con un alcance claro; ajustamos lo demás contigo.
            </h2>
            <p className="mt-5 text-sm leading-6 text-background/70">
              Sirven como punto de partida para conversar. El presupuesto final se define después
              de revisar contenido, prioridades y funcionalidades.
            </p>
            <Link
              href="/paquetes"
              className="mt-8 inline-block rounded-xl bg-background px-4 py-3 text-sm font-semibold text-foreground transition hover:-translate-y-0.5 active:translate-y-0"
            >
              Ver detalle
            </Link>
          </div>

          {paquetes.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-3">
              {paquetes.map((paquete, index) => {
                const recomendado = paquetes.length === 3 && index === 1;
                return (
                  <article
                    key={paquete.id}
                    className={`relative flex min-h-72 flex-col rounded-[1.75rem] p-6 shadow-[inset_0_0_0_1px_rgba(36,29,23,0.08)] ${fondos[index % fondos.length]} ${
                      recomendado ? "md:-translate-y-4" : ""
                    }`}
                  >
                    {recomendado && (
                      <span className="absolute -top-3 left-6 rounded-lg bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                        Recomendado
                      </span>
                    )}
                    <p className="text-lg font-semibold leading-7 text-foreground">{paquete.nombre}</p>
                    <p className="mt-3 text-sm leading-6 text-muted">{paquete.dirigidoA}</p>
                    <p className="mt-auto pt-8 text-sm font-semibold text-foreground">
                      {paquete.precioReferencial ?? "Cotización según alcance"}
                    </p>
                    <Link
                      href="/contacto"
                      className={`mt-5 rounded-xl px-4 py-3 text-center text-sm font-semibold transition hover:-translate-y-0.5 active:translate-y-0 ${
                        recomendado
                          ? "bg-accent text-accent-foreground shadow-[0_14px_34px_rgba(148,71,31,0.22)]"
                          : "bg-background/62 text-foreground shadow-[inset_0_0_0_1px_var(--border)]"
                      }`}
                    >
                      Cotizar este punto
                    </Link>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-[1.75rem] bg-surface p-7 shadow-[inset_0_0_0_1px_var(--border)]">
              <p className="font-semibold text-foreground">Todavía no hay paquetes publicados.</p>
              <p className="mt-2 text-sm leading-6 text-muted">
                Puedes conversar con nosotros y armamos una propuesta según el alcance.
              </p>
            </div>
          )}
        </FadeIn>
      </div>
    </section>
  );
}

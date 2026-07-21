import type { Metadata } from "next";
import { ContactForm } from "@/components/marketing/ContactForm";
import { WarmVisual } from "@/components/marketing/WarmVisual";
import { listServiciosActivos } from "@/modules/contenido/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contacto y cotización",
  description: "Cuéntanos qué necesitas y te respondemos con una evaluación honesta.",
};

export default async function ContactoPage() {
  const servicios = await listServiciosActivos();

  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 sm:py-24 lg:grid-cols-[0.82fr_1.18fr]">
      <aside className="lg:sticky lg:top-28 lg:h-fit">
        <p className="text-sm font-semibold text-accent">Contacto</p>
        <h1 className="mt-3 text-balance font-serif text-5xl font-semibold leading-tight text-foreground">
          Cuéntanos qué necesitas construir o mejorar.
        </h1>
        <p className="mt-5 text-pretty text-lg leading-8 text-muted">
          Te respondemos con una evaluación honesta, alcance inicial y próximos pasos claros. Sin
          presión comercial.
        </p>
        <WarmVisual className="mt-10 h-72 w-full" />
        <div className="mt-6 rounded-3xl bg-surface p-5 shadow-[inset_0_0_0_1px_var(--border)]">
          <p className="text-sm font-semibold text-foreground">Qué ayuda incluir</p>
          <ul className="mt-3 space-y-2 text-sm leading-6 text-muted">
            <li>El problema que quieres resolver.</li>
            <li>Cómo lo manejas hoy.</li>
            <li>La fecha ideal para empezar.</li>
          </ul>
        </div>
      </aside>

      <section className="rounded-[2rem] bg-surface p-5 shadow-[inset_0_0_0_1px_var(--border),0_18px_54px_rgba(86,55,29,0.08)] sm:p-8">
        <ContactForm tiposServicio={servicios.map((s) => s.nombre)} />
      </section>
    </div>
  );
}

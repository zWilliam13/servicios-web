import type { Metadata } from "next";
import Link from "next/link";
import { listFaqsActivas } from "@/modules/contenido/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Preguntas frecuentes",
  description: "Respuestas a las dudas más comunes sobre nuestros servicios.",
};

export default async function PreguntasFrecuentesPage() {
  const faqs = await listFaqsActivas();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.pregunta,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.respuesta,
      },
    })),
  };

  return (
    <div className="mx-auto max-w-5xl px-6 py-20 sm:py-24">
      {faqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      )}

      <p className="text-sm font-semibold text-accent">Preguntas frecuentes</p>
      <h1 className="mt-3 text-balance font-serif text-5xl font-semibold leading-tight text-foreground">
        Respuestas directas antes de cotizar.
      </h1>

      {faqs.length > 0 ? (
        <div className="mt-10 grid gap-4">
          {faqs.map((faq) => (
            <details key={faq.id} className="group rounded-3xl bg-surface p-6 shadow-[inset_0_0_0_1px_var(--border)]">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-foreground">
                <span>{faq.pregunta}</span>
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-background text-muted transition group-open:rotate-45 group-open:text-accent">
                  +
                </span>
              </summary>
              <p className="mt-4 max-w-3xl text-sm leading-6 text-muted">{faq.respuesta}</p>
            </details>
          ))}
        </div>
      ) : (
        <p className="mt-10 text-sm text-muted">
          Todavía no tenemos preguntas frecuentes publicadas.{" "}
          <Link href="/contacto" className="font-semibold text-accent underline underline-offset-4">
            Escríbenos
          </Link>{" "}
          y te contamos en qué podemos ayudarte.
        </p>
      )}
    </div>
  );
}

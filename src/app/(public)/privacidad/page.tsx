import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: "Cómo usamos la información enviada a través del sitio.",
};

const SECCIONES = [
  {
    titulo: "Información que recibimos",
    texto:
      "Cuando completas el formulario de contacto podemos recibir tu nombre, correo, teléfono, empresa, tipo de servicio y una descripción de lo que necesitas.",
  },
  {
    titulo: "Para qué la usamos",
    texto:
      "Usamos esa información para responder tu solicitud, preparar una cotización y mantener seguimiento de la conversación comercial.",
  },
  {
    titulo: "Conservación",
    texto:
      "Conservamos los datos mientras sean necesarios para atender la solicitud, dar soporte o cumplir obligaciones operativas razonables.",
  },
  {
    titulo: "Contacto",
    texto:
      "Puedes escribirnos si quieres corregir, actualizar o solicitar la eliminación de tus datos de contacto.",
  },
];

export default function PrivacidadPage() {
  return (
    <article className="mx-auto max-w-4xl px-6 py-20 sm:py-24">
      <p className="text-sm font-semibold text-accent">Legal</p>
      <h1 className="mt-3 text-balance font-serif text-5xl font-semibold leading-tight text-foreground">
        Política de privacidad
      </h1>
      <p className="mt-5 max-w-2xl text-pretty text-lg leading-8 text-muted">
        Esta página resume cómo {siteConfig.nombre} trata la información que recibimos por medio
        del sitio web.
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

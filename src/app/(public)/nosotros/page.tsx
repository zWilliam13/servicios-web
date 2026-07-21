import type { Metadata } from "next";
import { WarmVisual } from "@/components/marketing/WarmVisual";

export const metadata: Metadata = {
  title: "Nosotros",
  description: "Quiénes somos y cómo trabajamos.",
};

const PUNTOS = [
  "Escuchamos antes de proponer herramientas.",
  "Trabajamos cada proyecto de manera personalizada.",
  "Empezamos con una solución sencilla y funcional.",
  "Explicamos alcance, tiempos y límites con claridad.",
  "Construimos relaciones de largo plazo con los clientes.",
  "Mejoramos proyecto a proyecto, con responsabilidad.",
];

export default function NosotrosPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
      <div className="grid items-center gap-12 lg:grid-cols-[0.92fr_1.08fr]">
        <WarmVisual className="min-h-[460px]" />
        <div>
          <p className="text-sm font-semibold text-accent">Nosotros</p>
          <h1 className="mt-3 text-balance font-serif text-5xl font-semibold leading-tight text-foreground">
            Un equipo pequeño, cercano y enfocado en soluciones que sí se usan.
          </h1>
          <p className="mt-6 text-pretty text-lg leading-8 text-muted">
            Estamos construyendo experiencia en desarrollo web y automatización. Nos interesa
            entender cómo funciona cada negocio antes de recomendar una solución, porque una web o
            un sistema solo sirve si encaja con la operación diaria.
          </p>
        </div>
      </div>

      <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PUNTOS.map((punto) => (
          <div key={punto} className="rounded-3xl bg-surface p-6 shadow-[inset_0_0_0_1px_var(--border)]">
            <p className="text-sm leading-6 text-foreground">{punto}</p>
          </div>
        ))}
      </div>

      <p className="mt-12 max-w-3xl text-pretty text-lg leading-8 text-muted">
        Estar en una etapa inicial no significa improvisar: significa trabajar con comunicación
        clara, foco en lo esencial y disposición para mejorar la solución cuando el negocio lo
        necesite.
      </p>
    </div>
  );
}

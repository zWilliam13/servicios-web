import Link from "next/link";
import { WarmVisual } from "@/components/marketing/WarmVisual";

export default function NotFound() {
  return (
    <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 sm:py-24 lg:grid-cols-[0.86fr_1.14fr]">
      <WarmVisual className="min-h-[420px]" />
      <section>
        <p className="text-sm font-semibold text-accent">Error 404</p>
        <h1 className="mt-3 text-balance font-serif text-5xl font-semibold leading-tight text-foreground">
          No encontramos esta página.
        </h1>
        <p className="mt-5 max-w-xl text-pretty text-lg leading-8 text-muted">
          Puede que el enlace esté roto o que la página se haya movido. Vuelve al inicio o
          cuéntanos qué estabas buscando.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            className="rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground shadow-[0_14px_34px_rgba(148,71,31,0.22)] transition hover:-translate-y-0.5 hover:bg-accent/95 active:translate-y-0"
          >
            Volver al inicio
          </Link>
          <Link
            href="/contacto"
            className="rounded-xl border border-border bg-surface px-5 py-3 text-sm font-semibold text-foreground transition hover:-translate-y-0.5 hover:border-accent/40 active:translate-y-0"
          >
            Contactarnos
          </Link>
        </div>
      </section>
    </div>
  );
}

"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function PublicError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto max-w-4xl px-6 py-24 text-center">
      <p className="text-sm font-semibold text-accent">Algo salió mal</p>
      <h1 className="mx-auto mt-3 max-w-2xl font-serif text-5xl font-semibold leading-tight text-foreground">
        No pudimos cargar esta página.
      </h1>
      <p className="mx-auto mt-5 max-w-md text-pretty text-muted">
        Fue un error de nuestro lado, no algo que hiciste tú. Intenta de nuevo o vuelve al inicio.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button
          onClick={reset}
          className="rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground shadow-[0_14px_34px_rgba(148,71,31,0.22)] transition hover:-translate-y-0.5 hover:bg-accent/95 active:translate-y-0"
        >
          Intentar de nuevo
        </button>
        <Link
          href="/"
          className="rounded-xl border border-border bg-surface px-5 py-3 text-sm font-semibold text-foreground transition hover:-translate-y-0.5 hover:border-accent/40 active:translate-y-0"
        >
          Volver al inicio
        </Link>
      </div>
    </div>
  );
}

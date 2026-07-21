import Link from "next/link";
import { siteConfig } from "@/config/site";

// Fallback de raíz para rutas que no calzan con ningún segmento. No depende de
// la base de datos para que siempre pueda renderizar.
export default function RootNotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-center">
      <p className="text-sm font-semibold text-accent">Error 404</p>
      <h1 className="mt-3 max-w-2xl font-serif text-5xl font-semibold leading-tight text-foreground">
        No encontramos esta página.
      </h1>
      <p className="mx-auto mt-5 max-w-md text-pretty text-muted">
        Puede que el enlace esté roto o que la página se haya movido.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground shadow-[0_14px_34px_rgba(148,71,31,0.22)] transition hover:-translate-y-0.5 hover:bg-accent/95 active:translate-y-0"
      >
        Volver a {siteConfig.nombre}
      </Link>
    </main>
  );
}

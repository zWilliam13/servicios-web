"use client";

import Link from "next/link";
import { useActionState } from "react";
import { BrandMark } from "@/components/marketing/BrandMark";
import { WarmVisual } from "@/components/marketing/WarmVisual";
import { siteConfig } from "@/config/site";
import { login } from "./actions";

export default function LoginPage() {
  const [state, formAction, pending] = useActionState(login, undefined);

  return (
    <main className="grid min-h-screen bg-background lg:grid-cols-[1fr_0.88fr]">
      <section className="flex items-center px-6 py-12 sm:px-10 lg:px-16">
        <div className="w-full max-w-md">
          <Link href="/" className="inline-flex items-center gap-3 font-semibold text-foreground">
            <BrandMark className="h-10 w-10" />
            {siteConfig.nombre}
          </Link>

          <div className="mt-12 rounded-[2rem] bg-surface p-6 shadow-[inset_0_0_0_1px_var(--border),0_18px_54px_rgba(86,55,29,0.08)] sm:p-8">
            <p className="text-sm font-semibold text-accent">Panel administrativo</p>
            <h1 className="mt-3 font-serif text-4xl font-semibold leading-tight text-foreground">
              Ingresa para gestionar contenido y solicitudes.
            </h1>
            <p className="mt-4 text-sm leading-6 text-muted">
              Usa tu cuenta de administrador. Mantén tus credenciales privadas y cierra sesión al
              terminar.
            </p>

            <form action={formAction} className="mt-8 space-y-5">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground">
                  Correo
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="username"
                  defaultValue={state?.email ?? ""}
                  required
                  className="mt-1.5 w-full rounded-xl border border-muted/60 bg-background/72 px-3 py-3 text-sm text-foreground shadow-sm transition focus:border-accent focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-foreground">
                  Contraseña
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  className="mt-1.5 w-full rounded-xl border border-muted/60 bg-background/72 px-3 py-3 text-sm text-foreground shadow-sm transition focus:border-accent focus:outline-none"
                />
              </div>

              {state?.error && (
                <p role="alert" className="rounded-2xl bg-rosa-soft px-4 py-3 text-sm text-rosa-texto">
                  {state.error}
                </p>
              )}

              <button
                type="submit"
                disabled={pending}
                className="w-full rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-accent-foreground shadow-[0_14px_34px_rgba(148,71,31,0.22)] transition hover:-translate-y-0.5 hover:bg-accent/95 active:translate-y-0 disabled:translate-y-0 disabled:opacity-50"
              >
                {pending ? "Ingresando..." : "Ingresar"}
              </button>
            </form>
          </div>
        </div>
      </section>

      <aside className="hidden min-h-screen items-center border-l border-border bg-surface/72 p-10 lg:flex">
        <WarmVisual className="h-[calc(100vh-5rem)] min-h-[36rem] w-full" />
      </aside>
    </main>
  );
}

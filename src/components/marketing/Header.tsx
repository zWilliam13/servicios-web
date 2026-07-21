"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BrandMark } from "@/components/marketing/BrandMark";
import { navegacionPrincipal, siteConfig } from "@/config/site";

function esRutaActiva(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [menuAbierto, setMenuAbierto] = useState(false);

  const enlacesEscritorio = navegacionPrincipal.filter((item) => item.href !== "/contacto");

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/86 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-4 sm:px-6">
        <Link href="/" className="group flex shrink-0 items-center gap-3 text-[15px] font-semibold text-foreground">
          <BrandMark className="h-9 w-9 transition group-hover:-translate-y-0.5" />
          <span>{siteConfig.nombre}</span>
        </Link>

        <nav className="hidden items-center gap-1 rounded-2xl border border-border bg-surface/70 p-1 shadow-sm lg:flex">
          {enlacesEscritorio.map((item) => {
            const activo = esRutaActiva(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={activo ? "page" : undefined}
                className={`whitespace-nowrap rounded-xl px-3 py-2 text-sm transition ${
                  activo
                    ? "bg-foreground font-medium text-background shadow-sm"
                    : "text-muted hover:bg-background hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <Link
          href="/contacto"
          className="hidden whitespace-nowrap rounded-xl bg-accent px-4 py-2.5 text-sm font-medium text-accent-foreground shadow-[0_10px_28px_rgba(148,71,31,0.22)] transition hover:-translate-y-0.5 hover:bg-accent/95 active:translate-y-0 lg:inline-block"
        >
          Solicitar cotización
        </Link>

        <button
          type="button"
          onClick={() => setMenuAbierto((valor) => !valor)}
          aria-expanded={menuAbierto}
          aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-surface text-foreground transition hover:border-foreground/30 active:scale-95 lg:hidden"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.75}
            strokeLinecap="round"
            className="h-4 w-4"
            aria-hidden="true"
          >
            {menuAbierto ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {menuAbierto && (
        <nav className="border-t border-border bg-surface/92 px-6 py-4 shadow-[0_18px_50px_rgba(86,55,29,0.10)] lg:hidden">
          <ul className="space-y-1">
            {navegacionPrincipal.map((item) => {
              const activo = esRutaActiva(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuAbierto(false)}
                    aria-current={activo ? "page" : undefined}
                    className={`-mx-2 flex min-h-11 items-center rounded-xl px-3 text-sm transition active:scale-[0.99] ${
                      activo
                        ? "bg-foreground font-medium text-background"
                        : "text-muted hover:bg-background hover:text-foreground"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}

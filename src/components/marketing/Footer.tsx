"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandMark } from "@/components/marketing/BrandMark";
import { navegacionPrincipal, siteConfig } from "@/config/site";

function esRutaActiva(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Footer({ correoContacto }: { correoContacto: string }) {
  const pathname = usePathname();
  const anioActual = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface/55">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr_0.85fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3 font-semibold text-foreground">
              <BrandMark className="h-10 w-10" />
              {siteConfig.nombre}
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-muted">{siteConfig.descripcionCorta}</p>
          </div>

          <nav aria-label="Navegación secundaria">
            <p className="text-sm font-semibold text-foreground">Navegación</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2">
              {navegacionPrincipal.map((item) => {
                const activo = esRutaActiva(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={activo ? "page" : undefined}
                      className={`block py-1 text-sm transition ${
                        activo ? "font-medium text-foreground" : "text-muted hover:text-foreground"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div>
            <p className="text-sm font-semibold text-foreground">Contacto</p>
            <a
              href={`mailto:${correoContacto}`}
              className="mt-4 inline-flex rounded-xl border border-border bg-background px-4 py-2 text-sm text-foreground transition hover:-translate-y-0.5 hover:border-accent/40 active:translate-y-0"
            >
              {correoContacto}
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {anioActual} {siteConfig.nombre}. Construyendo experiencia proyecto a proyecto.
          </p>
          <div className="flex gap-4">
            <Link href="/preguntas-frecuentes" className="hover:text-foreground">
              Ayuda
            </Link>
            <Link href="/privacidad" className="hover:text-foreground">
              Privacidad
            </Link>
            <Link href="/terminos" className="hover:text-foreground">
              Términos
            </Link>
            <Link href="/contacto" className="hover:text-foreground">
              Cotizar
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

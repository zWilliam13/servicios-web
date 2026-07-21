"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BrandMark } from "@/components/marketing/BrandMark";
import { siteConfig } from "@/config/site";

const NAV_ITEMS = [
  { href: "/admin", label: "Dashboard", indicador: "01" },
  { href: "/admin/solicitudes", label: "Solicitudes", indicador: "02" },
  { href: "/admin/servicios", label: "Servicios", indicador: "03" },
  { href: "/admin/paquetes", label: "Paquetes", indicador: "04" },
  { href: "/admin/faq", label: "Preguntas frecuentes", indicador: "05" },
  { href: "/admin/portafolio", label: "Portafolio", indicador: "06" },
  { href: "/admin/configuracion", label: "Configuración", indicador: "07" },
];

function esRutaActiva(pathname: string, href: string) {
  if (href === "/admin") return pathname === "/admin";
  return pathname === href || pathname.startsWith(`${href}/`);
}

type Props = {
  email: string;
  logout: () => Promise<void>;
};

export function AdminSidebar({ email, logout }: Props) {
  const pathname = usePathname();
  const [menuAbierto, setMenuAbierto] = useState(false);

  return (
    <aside className="border-b border-border bg-surface/86 backdrop-blur-xl lg:sticky lg:top-0 lg:h-screen lg:border-b-0 lg:border-r">
      <div className="flex items-center justify-between p-4 lg:hidden">
        <Link href="/admin" className="flex items-center gap-3 text-sm font-semibold text-foreground">
          <BrandMark className="h-9 w-9" />
          Panel
        </Link>
        <button
          type="button"
          onClick={() => setMenuAbierto((valor) => !valor)}
          aria-expanded={menuAbierto}
          aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-background text-foreground transition hover:border-accent/40 active:scale-95"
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

      <div className={`${menuAbierto ? "block" : "hidden"} p-4 lg:flex lg:h-full lg:flex-col lg:p-5`}>
        <div className="hidden lg:block">
          <Link href="/admin" className="flex items-center gap-3 font-semibold text-foreground">
            <BrandMark className="h-10 w-10" />
            <span>{siteConfig.nombre}</span>
          </Link>
          <p className="mt-4 text-xs leading-5 text-muted">Panel de contenido, solicitudes y configuración.</p>
        </div>

        <nav className="mt-0 flex flex-col gap-1 lg:mt-8" aria-label="Navegación administrativa">
          {NAV_ITEMS.map((item) => {
            const activo = esRutaActiva(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuAbierto(false)}
                aria-current={activo ? "page" : undefined}
                className={`group flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm transition ${
                  activo
                    ? "bg-foreground font-semibold text-background shadow-sm"
                    : "text-muted hover:bg-background hover:text-foreground"
                }`}
              >
                <span
                  className={`grid h-7 w-7 place-items-center rounded-xl text-[11px] ${
                    activo ? "bg-background/12 text-background" : "bg-background text-muted group-hover:text-accent"
                  }`}
                >
                  {item.indicador}
                </span>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-6 rounded-3xl bg-background p-4 shadow-[inset_0_0_0_1px_var(--border)] lg:mt-auto">
          <p className="truncate text-xs font-medium text-foreground">{email}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link
              href="/"
              className="rounded-xl border border-border px-3 py-2 text-xs font-semibold text-foreground transition hover:border-accent/40"
            >
              Ver sitio
            </Link>
            <form action={logout}>
              <button
                type="submit"
                className="rounded-xl bg-foreground px-3 py-2 text-xs font-semibold text-background transition hover:-translate-y-0.5 active:translate-y-0"
              >
                Cerrar sesión
              </button>
            </form>
          </div>
        </div>
      </div>
    </aside>
  );
}

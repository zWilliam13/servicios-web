import { siteConfig } from "@/config/site";

function obtenerIniciales(nombre: string) {
  const palabras = nombre
    .replace(/[^a-zA-ZÀ-ÿ0-9\s]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (palabras.length === 0) return "SD";
  if (palabras.length === 1) return palabras[0].slice(0, 2).toUpperCase();
  return `${palabras[0][0]}${palabras[1][0]}`.toUpperCase();
}

export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <span
      className={`grid place-items-center rounded-2xl bg-foreground text-sm font-semibold text-background ${className}`}
      aria-hidden="true"
    >
      {obtenerIniciales(siteConfig.nombre)}
    </span>
  );
}

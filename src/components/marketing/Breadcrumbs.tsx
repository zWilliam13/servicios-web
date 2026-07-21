import Link from "next/link";

export function Breadcrumbs({
  items,
}: {
  items: { label: string; href?: string }[];
}) {
  return (
    <nav aria-label="Ruta de navegación" className="flex flex-wrap items-center gap-2 text-sm">
      {items.map((item, index) => (
        <span key={item.label} className="flex items-center gap-2">
          {index > 0 && <span className="text-muted">→</span>}
          {item.href ? (
            <Link
              href={item.href}
              className="rounded-lg px-2 py-1 text-muted transition hover:bg-surface hover:text-foreground"
            >
              {item.label}
            </Link>
          ) : (
            <span className="rounded-lg bg-surface px-2 py-1 font-medium text-foreground">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

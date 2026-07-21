const filas = [
  { nombre: "Catálogo web", estado: "Publicado", color: "bg-salvia" },
  { nombre: "Pedido por WhatsApp", estado: "Nuevo", color: "bg-terracota" },
  { nombre: "Cotización", estado: "En revisión", color: "bg-mostaza" },
];

export function HeroVisual() {
  return (
    <div
      className="relative min-h-[34rem] overflow-hidden rounded-[2rem] border border-border bg-foreground p-5 text-background shadow-[0_28px_90px_rgba(36,29,23,0.22)]"
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_14%,rgba(217,150,94,0.34),transparent_18rem),radial-gradient(circle_at_80%_20%,rgba(111,135,99,0.28),transparent_16rem)]" />
      <div className="absolute -bottom-24 -right-20 h-72 w-72 rounded-full bg-background/10 blur-3xl" />

      <div className="relative rounded-[1.5rem] border border-background/10 bg-background/8 p-4 backdrop-blur">
        <div className="flex items-center justify-between gap-4 border-b border-background/10 pb-4">
          <div>
            <p className="text-xs font-semibold text-background/55">Panel operativo</p>
            <p className="mt-1 text-lg font-semibold">Resumen de hoy</p>
          </div>
          <span className="rounded-xl bg-salvia-soft px-3 py-1 text-xs font-semibold text-salvia-texto">
            Activo
          </span>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-3">
          {[
            ["12", "consultas"],
            ["4", "cotizaciones"],
            ["2.5 h", "ahorradas"],
          ].map(([valor, label]) => (
            <div key={label} className="rounded-2xl bg-background/10 p-3">
              <p className="text-2xl font-semibold">{valor}</p>
              <p className="mt-1 text-[11px] leading-4 text-background/55">{label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="relative mt-4 grid gap-4 lg:grid-cols-[0.92fr_1.08fr]">
        <div className="rounded-[1.5rem] bg-background p-4 text-foreground shadow-[0_18px_60px_rgba(0,0,0,0.16)]">
          <p className="text-xs font-semibold text-accent">Sitio web</p>
          <div className="mt-4 overflow-hidden rounded-2xl bg-terracota-soft">
            <div className="h-24 bg-[linear-gradient(135deg,var(--terracota-soft),var(--salvia-soft))]" />
            <div className="space-y-2 p-3">
              <span className="block h-2 w-2/3 rounded-full bg-foreground/75" />
              <span className="block h-2 w-full rounded-full bg-border" />
              <span className="block h-2 w-4/5 rounded-full bg-border" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2">
            <span className="h-9 flex-1 rounded-xl bg-accent" />
            <span className="h-9 w-12 rounded-xl border border-border" />
          </div>
        </div>

        <div className="space-y-3">
          {filas.map((fila) => (
            <div key={fila.nombre} className="rounded-2xl border border-background/10 bg-background/10 p-4">
              <div className="flex items-center gap-3">
                <span className={`h-3 w-3 rounded-full ${fila.color}`} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{fila.nombre}</p>
                  <p className="mt-0.5 text-xs text-background/55">{fila.estado}</p>
                </div>
                <span className="h-8 w-8 rounded-xl bg-background/10" />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="relative mt-4 rounded-[1.5rem] bg-mostaza-soft p-4 text-foreground shadow-[0_18px_60px_rgba(0,0,0,0.12)]">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-mostaza-texto">Siguiente paso sugerido</p>
            <p className="mt-1 text-sm font-semibold">Responder cotización pendiente</p>
          </div>
          <span className="rounded-xl bg-foreground px-3 py-2 text-xs font-semibold text-background">
            Revisar
          </span>
        </div>
      </div>
    </div>
  );
}

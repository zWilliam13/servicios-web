export function WarmVisual({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative overflow-hidden rounded-[1.75rem] border border-border bg-surface-strong shadow-[0_24px_80px_rgba(86,55,29,0.12)] ${className}`}
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,250,242,0.85),rgba(243,221,201,0.55)_48%,rgba(223,230,211,0.72))]" />
      <div className="absolute inset-x-8 top-8 h-12 rounded-2xl border border-background/70 bg-background/70 shadow-sm backdrop-blur">
        <div className="flex h-full items-center gap-2 px-4">
          <span className="h-2.5 w-2.5 rounded-full bg-rosa" />
          <span className="h-2.5 w-2.5 rounded-full bg-mostaza" />
          <span className="h-2.5 w-2.5 rounded-full bg-salvia" />
          <span className="ml-auto h-2 w-24 rounded-full bg-border" />
        </div>
      </div>
      <div className="absolute left-8 right-8 top-28 grid grid-cols-[0.9fr_1.1fr] gap-4">
        <div className="rounded-3xl bg-background/78 p-4 shadow-[0_16px_44px_rgba(86,55,29,0.10)] backdrop-blur">
          <span className="block h-2 w-16 rounded-full bg-terracota" />
          <span className="mt-5 block h-9 w-20 rounded-xl bg-foreground/90" />
          <span className="mt-4 block h-2 w-full rounded-full bg-border" />
          <span className="mt-2 block h-2 w-3/4 rounded-full bg-border" />
        </div>
        <div className="rounded-3xl bg-foreground p-4 text-background shadow-[0_22px_60px_rgba(36,29,23,0.22)]">
          <span className="block h-2 w-20 rounded-full bg-background/50" />
          <div className="mt-6 grid grid-cols-3 gap-2">
            <span className="h-16 rounded-2xl bg-background/12" />
            <span className="h-24 rounded-2xl bg-background/20" />
            <span className="h-12 rounded-2xl bg-background/12" />
          </div>
        </div>
      </div>
      <div className="absolute bottom-8 left-8 right-8 rounded-3xl border border-background/70 bg-background/80 p-4 backdrop-blur">
        <div className="flex items-center justify-between gap-3">
          <span className="h-10 w-10 rounded-2xl bg-salvia-soft" />
          <span className="h-2 flex-1 rounded-full bg-border" />
          <span className="h-8 w-20 rounded-xl bg-accent" />
        </div>
      </div>
    </div>
  );
}

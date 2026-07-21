export default function Loading() {
  return (
    <div className="mx-auto max-w-xl animate-pulse px-6 py-24">
      <div className="h-32 w-full rounded-2xl bg-border/70" />

      <div className="mt-10 h-8 w-2/3 rounded-lg bg-border" />
      <div className="mt-4 h-4 w-full rounded-lg bg-border" />
      <div className="mt-2 h-4 w-2/3 rounded-lg bg-border" />

      <div className="mt-10 space-y-5 border-t border-border pt-10">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <div className="h-3 w-20 rounded bg-border" />
            <div className="mt-1.5 h-9 w-full rounded-xl bg-border/70" />
          </div>
          <div>
            <div className="h-3 w-24 rounded bg-border" />
            <div className="mt-1.5 h-9 w-full rounded-xl bg-border/70" />
          </div>
          <div>
            <div className="h-3 w-16 rounded bg-border" />
            <div className="mt-1.5 h-9 w-full rounded-xl bg-border/70" />
          </div>
          <div>
            <div className="h-3 w-14 rounded bg-border" />
            <div className="mt-1.5 h-9 w-full rounded-xl bg-border/70" />
          </div>
        </div>

        <div>
          <div className="h-3 w-40 rounded bg-border" />
          <div className="mt-1.5 h-24 w-full rounded-xl bg-border/70" />
        </div>

        <div className="h-10 w-40 rounded-xl bg-border" />
      </div>
    </div>
  );
}

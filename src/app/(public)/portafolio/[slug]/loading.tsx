export default function Loading() {
  return (
    <div className="mx-auto max-w-2xl animate-pulse px-6 py-24">
      <div className="h-3 w-1/3 rounded bg-border" />

      <div className="mt-6 h-3 w-1/4 rounded bg-border" />
      <div className="mt-2 h-8 w-2/3 rounded-lg bg-border" />
      <div className="mt-1 h-4 w-1/2 rounded-lg bg-border" />

      <div className="mt-8 h-56 w-full rounded-2xl bg-border/70" />

      <div className="mt-10 space-y-8">
        <div className="border-t border-border pt-8">
          <div className="h-3 w-1/3 rounded bg-border" />
          <div className="mt-3 h-4 w-full rounded-lg bg-border" />
        </div>
        <div className="border-t border-border pt-8">
          <div className="h-3 w-1/3 rounded bg-border" />
          <div className="mt-3 h-4 w-full rounded-lg bg-border" />
        </div>
        <div className="border-t border-border pt-8">
          <div className="h-3 w-1/3 rounded bg-border" />
          <div className="mt-3 h-4 w-2/3 rounded-lg bg-border" />
        </div>
      </div>
    </div>
  );
}

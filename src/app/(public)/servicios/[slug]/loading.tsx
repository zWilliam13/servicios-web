export default function Loading() {
  return (
    <div className="mx-auto max-w-2xl animate-pulse px-6 py-24">
      <div className="h-3 w-1/3 rounded bg-border" />

      <div className="mt-6 h-24 w-24 rounded-2xl bg-border/70" />
      <div className="mt-4 h-8 w-2/3 rounded-lg bg-border" />
      <div className="mt-4 h-4 w-full rounded-lg bg-border" />
      <div className="mt-2 h-4 w-2/3 rounded-lg bg-border" />

      <div className="mt-10 border-t border-border pt-8">
        <div className="h-3 w-1/3 rounded bg-border" />
        <div className="mt-3 h-4 w-full rounded-lg bg-border" />
      </div>

      <div className="mt-8 border-t border-border pt-8">
        <div className="h-3 w-1/4 rounded bg-border" />
        <div className="mt-3 space-y-2">
          <div className="h-4 w-full rounded-lg bg-border" />
          <div className="h-4 w-5/6 rounded-lg bg-border" />
          <div className="h-4 w-2/3 rounded-lg bg-border" />
        </div>
      </div>

      <div className="mt-10 flex items-center justify-between gap-4 border-t border-border pt-8">
        <div className="h-4 w-1/3 rounded-lg bg-border" />
        <div className="h-10 w-40 rounded-xl bg-border" />
      </div>
    </div>
  );
}

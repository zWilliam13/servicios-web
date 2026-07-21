export default function Loading() {
  return (
    <div className="mx-auto max-w-6xl animate-pulse px-6 py-20 sm:py-24">
      <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]">
        <div>
          <div className="h-7 w-56 rounded-full bg-border" />
          <div className="mt-6 h-16 w-full max-w-3xl rounded-3xl bg-border" />
          <div className="mt-3 h-16 w-4/5 rounded-3xl bg-border" />
          <div className="mt-7 h-4 w-full max-w-xl rounded-full bg-border" />
          <div className="mt-3 h-4 w-3/4 max-w-lg rounded-full bg-border" />
          <div className="mt-9 flex gap-3">
            <div className="h-12 w-40 rounded-xl bg-border" />
            <div className="h-12 w-32 rounded-xl bg-border" />
          </div>
        </div>
        <div className="min-h-[520px] rounded-[1.75rem] bg-border" />
      </div>
    </div>
  );
}

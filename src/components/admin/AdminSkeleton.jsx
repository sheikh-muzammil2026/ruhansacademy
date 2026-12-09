export default function AdminSkeleton({ cards = 4, blocks = 2 }) {
  return (
    <div className="space-y-6 animate-pulse" aria-busy="true" aria-label="Loading dashboard content">
      {/* Header skeleton */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="space-y-2">
          <div className="h-7 w-52 rounded-lg bg-border-mist/80" />
          <div className="h-4 w-72 rounded-md bg-border-mist/60" />
        </div>
        <div className="h-10 w-36 rounded-lg bg-border-mist/70" />
      </div>

      {/* KPI cards skeleton */}
      {cards > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: cards }).map((_, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-border-mist bg-bg-light p-5"
            >
              <div className="h-3 w-24 rounded bg-border-mist/70" />
              <div className="mt-3 h-8 w-16 rounded bg-border-mist/80" />
            </div>
          ))}
        </div>
      )}

      {/* Main panel blocks */}
      <div className="space-y-5">
        {Array.from({ length: blocks }).map((_, idx) => (
          <div
            key={idx}
            className="rounded-xl border border-border-mist bg-bg-light p-6 space-y-4"
          >
            <div className="h-5 w-44 rounded bg-border-mist/80" />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="h-24 rounded-lg bg-bg-soft" />
              <div className="h-24 rounded-lg bg-bg-soft" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

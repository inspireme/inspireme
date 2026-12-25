export function BlogListingSkeleton() {
  return (
    <div className="mx-auto max-w-7xl animate-pulse space-y-8 px-6 py-16" aria-label="Loading articles">
      <div className="h-10 w-2/3 rounded bg-secondary/60" />
      <div className="h-5 w-1/2 rounded bg-secondary/40" />
      <div className="grid gap-6 md:grid-cols-3">
        {[0, 1, 2].map((item) => <div key={item} className="h-72 rounded-md border border-border/50 bg-secondary/30" />)}
      </div>
    </div>
  );
}

export function AchievementsSkeleton() {
  return (
    <div className="mx-auto max-w-7xl animate-pulse space-y-8 px-6 py-16" aria-label="Loading achievements">
      <div className="h-12 w-3/4 rounded bg-secondary/60" />
      <div className="h-6 w-1/2 rounded bg-secondary/40" />
      <div className="grid gap-6 md:grid-cols-2">
        {[0, 1].map((item) => <div key={item} className="h-80 rounded-md border border-border/50 bg-secondary/30" />)}
      </div>
    </div>
  );
}

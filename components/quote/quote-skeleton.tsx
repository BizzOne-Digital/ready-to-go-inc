export function QuoteSkeleton() {
  return (
    <div aria-busy className="grid gap-12 lg:grid-cols-[1fr_24rem] lg:gap-16">
      <span className="sr-only" role="status">Loading the quote form</span>
      <div aria-hidden className="h-72 animate-pulse bg-ink/10 lg:order-2" />
      <div aria-hidden className="grid min-h-[60rem] animate-pulse content-start gap-6 sm:grid-cols-2">
        {Array.from({ length: 10 }, (_, i) => <div key={i} className="h-19 bg-ink/10" />)}
      </div>
    </div>
  );
}

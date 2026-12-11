export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-screen items-center justify-center bg-paper px-5 text-ink"
    >
      <div className="flex items-center gap-4 rounded-xl border border-rule bg-card px-6 py-5">
        <span
          aria-hidden="true"
          className="size-6 animate-spin rounded-full border-2 border-terracotta border-t-transparent motion-reduce:animate-none"
        />
        <p className="font-medium">Finding your next city...</p>
      </div>
    </div>
  );
}

export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[60vh] items-center justify-center bg-[#081321] px-5 text-[#f4f6fb]"
    >
      <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#101f30] px-6 py-5">
        <span
          aria-hidden="true"
          className="size-6 animate-spin rounded-full border-2 border-[#f5a13b] border-t-transparent motion-reduce:animate-none"
        />
        <p className="font-medium">Finding your next city...</p>
      </div>
    </div>
  );
}

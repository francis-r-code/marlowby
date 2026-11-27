import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] bg-paper text-ink">
      <div className="mx-auto flex min-h-[70vh] max-w-7xl flex-col items-center justify-center px-5 py-16 text-center sm:px-8">
        <span
          aria-hidden="true"
          className="text-7xl font-bold tracking-tight text-terracotta sm:text-8xl"
        >
          404
        </span>
        <h1 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
          Looks like this city isn’t on our map.
        </h1>
        <p className="mt-4 max-w-lg leading-7 text-copy-muted">
          We couldn’t find that page. Head back to the Marlowby homepage or
          browse the sample cities instead.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="rounded-lg bg-terracotta px-5 py-3 font-bold text-white transition hover:bg-terracotta-dark"
          >
            Back to home
          </Link>
          <Link
            href="/cities"
            className="rounded-lg border border-rule px-5 py-3 font-semibold text-ink transition hover:border-terracotta hover:bg-wash"
          >
            Browse cities
          </Link>
        </div>
      </div>
    </div>
  );
}

import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] bg-[#081321] text-[#f4f6fb] md:-mx-[1.252vh]">
      <div className="mx-auto flex min-h-[70vh] max-w-7xl flex-col items-center justify-center px-5 py-16 text-center sm:px-8">
        <span
          aria-hidden="true"
          className="text-7xl font-bold tracking-tight text-[#ffad4d] sm:text-8xl"
        >
          404
        </span>
        <h1 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
          Looks like this city isn’t on our map.
        </h1>
        <p className="mt-4 max-w-lg leading-7 text-[#bdc8d6]">
          We couldn’t find that page. Head back to the Marlowby homepage or
          browse the sample cities instead.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="rounded-xl bg-[#f5a13b] px-5 py-3 font-bold text-[#1b1a17] transition hover:bg-[#ffc078] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffc078]"
          >
            Back to home
          </Link>
          <Link
            href="/cities"
            className="rounded-xl border border-white/20 px-5 py-3 font-semibold text-white transition hover:border-[#ffad4d] hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffc078]"
          >
            Browse cities
          </Link>
        </div>
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Marlowby | Subscribe",
  description:
    "Choose a Marlowby plan and discover the makers, flavors, and stories of a new city.",
  openGraph: {
    title: "Marlowby | Subscribe",
    description:
      "Choose a Marlowby plan and discover the makers, flavors, and stories of a new city.",
  },
};

const steps = [
  ["01", "Choose your plan", "Compare Explorer, Adventurer, and Traveler."],
  ["02", "Pick a city", "Find a place and its local stories that spark your curiosity."],
  ["03", "Unbox and explore", "Meet the makers and discover new favorites from home."],
];

export default function Subscribe() {
  return (
    <div className="bg-paper text-ink">
      <div className="animate-fade-in mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <section className="grid items-center gap-8 md:grid-cols-[1.1fr_0.9fr]">
          <div className="max-w-2xl">
            <h1 className="text-4xl leading-tight font-bold tracking-tight sm:text-5xl">
              Ready to discover Marlowby?
              <span className="mt-1 block text-terracotta">Start with a city you love.</span>
            </h1>
            <p className="mt-5 text-base leading-7 text-copy-muted sm:text-lg">
              Choose a monthly plan and get to know the local makers, flavors,
              and stories that make every destination special.
            </p>
            <Link
              href="/plans"
              className="mt-7 inline-flex rounded-lg bg-terracotta px-5 py-3 font-bold text-white transition hover:bg-terracotta-dark"
            >
              Explore plans
            </Link>
          </div>
          <aside className="rounded-xl border border-rule bg-wash p-6 sm:p-8">
            <span className="inline-flex rounded border border-terracotta/40 bg-paper px-3 py-1 text-xs font-bold uppercase tracking-wider text-terracotta">
              In every box
            </span>
            <h2 className="mt-5 text-2xl font-bold">A little city, in a box.</h2>
            <p className="mt-3 leading-7 text-copy-muted">
              Find local snacks, artisan goods, keepsakes, and a guide to the
              places and people behind them.
            </p>
            <ul className="mt-6 grid grid-cols-2 gap-3 text-center text-sm font-semibold">
              {["Local snacks", "Artisan goods", "City keepsakes", "Culture guides"].map((item) => (
                <li key={item} className="rounded-lg border border-rule bg-paper px-3 py-4">
                  {item}
                </li>
              ))}
            </ul>
          </aside>
        </section>

        <section className="py-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            How it works
          </h2>
          <ol className="mt-7 grid gap-4 md:grid-cols-3">
            {steps.map(([number, title, text]) => (
              <li key={number} className="rounded-xl border border-rule bg-card p-6">
                <span className="flex size-10 items-center justify-center rounded-full bg-terracotta font-bold text-white">
                  {number}
                </span>
                <h3 className="mt-5 text-xl font-bold">{title}</h3>
                <p className="mt-2 leading-7 text-copy-muted">{text}</p>
              </li>
            ))}
          </ol>
        </section>

      </div>
    </div>
  );
}

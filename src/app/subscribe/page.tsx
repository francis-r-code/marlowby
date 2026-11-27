import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Marlowby | Membership Preview",
  description:
    "Preview the Marlowby membership concept. This demo does not take sign-ups or payments.",
  openGraph: {
    title: "Marlowby | Membership Preview",
    description:
      "Preview the Marlowby membership concept. This demo does not take sign-ups or payments.",
  },
};

const previewSteps = [
  ["01", "Choose a sample plan", "Compare the Explorer, Adventurer, and Traveler concepts."],
  ["02", "Pick a city to discover", "See which places and local stories spark your curiosity."],
  ["03", "Imagine the unboxing", "Explore the kinds of finds a future box could include."],
];

export default function Subscribe() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <div className="animate-fade-in mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <section className="grid items-center gap-8 md:grid-cols-[1.1fr_0.9fr]">
          <div className="max-w-2xl">
            <h1 className="text-4xl leading-tight font-bold tracking-tight sm:text-5xl">
              Curious about Marlowby?
              <span className="mt-1 block text-terracotta">Start with a preview.</span>
            </h1>
            <p className="mt-5 text-base leading-7 text-copy-muted sm:text-lg">
              This competition demo lets you explore the membership idea without
              signing up. Browse the sample plans, discover a city, and see
              what a box might contain.
            </p>
            <Link
              href="/plans"
              className="mt-7 inline-flex rounded-lg bg-terracotta px-5 py-3 font-bold text-white transition hover:bg-terracotta-dark"
            >
              Compare sample plans
            </Link>
          </div>
          <aside className="rounded-xl border border-rule bg-wash p-6 sm:p-8">
            <span className="inline-flex rounded border border-terracotta/40 bg-paper px-3 py-1 text-xs font-bold uppercase tracking-wider text-terracotta">
              Demo preview
            </span>
            <h2 className="mt-5 text-2xl font-bold">A little city, in a box.</h2>
            <p className="mt-3 leading-7 text-copy-muted">
              Imagine local snacks, artisan goods, keepsakes, and a guide to
              the places and people behind them.
            </p>
            <div
              role="img"
              aria-label="Marlowby subscription box illustration placeholder"
              className="mt-6 flex min-h-36 items-center justify-center rounded-lg border border-dashed border-rule bg-paper p-5 text-center text-sm font-semibold text-copy-muted"
            >
              Subscription box image placeholder
            </div>
          </aside>
        </section>

        <section className="py-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            How the experience could unfold
          </h2>
          <ol className="mt-7 grid gap-4 md:grid-cols-3">
            {previewSteps.map(([number, title, text]) => (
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

        <aside className="rounded-xl border border-rule bg-card p-5 sm:p-6">
          <h2 className="font-bold text-terracotta">Just a demo, for now</h2>
          <p className="mt-2 text-sm leading-6 text-copy-muted">
            No account, order, or payment is created on this site. Buttons and
            links only let you explore the concept and its sample content.
          </p>
        </aside>
      </div>
    </div>
  );
}

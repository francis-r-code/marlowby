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
    <div className="min-h-screen bg-[#081321] text-[#f4f6fb] md:-mx-[1.252vh]">
      <div className="animate-fade-in mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <section className="grid items-center gap-8 md:grid-cols-[1.1fr_0.9fr]">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#ffad4d]">
              Your next little adventure
            </p>
            <h1 className="mt-3 text-4xl leading-tight font-bold tracking-tight sm:text-5xl">
              Curious about Marlowby?
              <span className="mt-1 block text-[#ffad4d]">Start with a preview.</span>
            </h1>
            <p className="mt-5 text-base leading-7 text-[#bdc8d6] sm:text-lg">
              This competition demo lets you explore the membership idea without
              signing up. Browse the sample plans, discover a city, and see
              what a box might contain.
            </p>
            <Link
              href="/plans"
              className="mt-7 inline-flex rounded-xl bg-[#f5a13b] px-5 py-3 font-bold text-[#1b1a17] transition hover:bg-[#ffc078] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffc078]"
            >
              Compare sample plans
            </Link>
          </div>
          <aside className="rounded-[2rem] border border-[#f5a13b]/35 bg-gradient-to-br from-[#182a40] to-[#101a29] p-6 sm:p-8">
            <span className="inline-flex rounded-full border border-[#f5a13b]/40 bg-[#f5a13b]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#ffbd70]">
              Demo preview
            </span>
            <h2 className="mt-5 text-2xl font-bold">A little city, in a box.</h2>
            <p className="mt-3 leading-7 text-[#bdc8d6]">
              Imagine local snacks, artisan goods, keepsakes, and a guide to
              the places and people behind them.
            </p>
            <div
              role="img"
              aria-label="Marlowby subscription box illustration placeholder"
              className="mt-6 flex min-h-36 items-center justify-center rounded-2xl border border-dashed border-white/25 bg-[#081321]/50 p-5 text-center text-sm font-semibold text-[#aebaca]"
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
              <li key={number} className="rounded-2xl border border-white/10 bg-[#101f30] p-6">
                <span className="flex size-10 items-center justify-center rounded-full bg-[#f5a13b] font-bold text-[#1b1a17]">
                  {number}
                </span>
                <h3 className="mt-5 text-xl font-bold">{title}</h3>
                <p className="mt-2 leading-7 text-[#aebaca]">{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <aside className="rounded-2xl border border-white/10 bg-[#101f30] p-5 sm:p-6">
          <h2 className="font-bold text-[#ffbd70]">Just a demo, for now</h2>
          <p className="mt-2 text-sm leading-6 text-[#bdc8d6]">
            No account, order, or payment is created on this site. Buttons and
            links only let you explore the concept and its sample content.
          </p>
        </aside>
      </div>
    </div>
  );
}

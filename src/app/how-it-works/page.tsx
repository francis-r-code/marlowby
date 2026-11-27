import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Marlowby | How It Works",
  description:
    "See how Marlowby brings the makers, flavors, and stories of a new city a little closer.",
  openGraph: {
    title: "Marlowby | How It Works",
    description:
      "See how Marlowby brings the makers, flavors, and stories of a new city a little closer.",
  },
};

const steps = [
  {
    number: "01",
    title: "Choose your pace",
    text: "Explore the sample plans and pick the kind of city discovery that sounds right for you.",
  },
  {
    number: "02",
    title: "Meet local makers",
    text: "Each box brings together local flavors, creative goods, and stories inspired by its city.",
  },
  {
    number: "03",
    title: "Unbox and explore",
    text: "Open your box, follow the city guide, and find a few new favorites from home.",
  },
];

export default function HowItWorks() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <div className="animate-fade-in mx-auto max-w-7xl px-5 pb-16 pt-8 sm:px-8 lg:px-10">
        <section
          aria-labelledby="how-it-works-title"
          className="grid items-center gap-8 py-10 md:grid-cols-[1.1fr_0.9fr] md:py-16"
        >
          <div className="max-w-2xl">
            <h1
              id="how-it-works-title"
              className="text-4xl leading-tight font-bold tracking-tight sm:text-5xl"
            >
              A new city,
              <span className="block text-terracotta">one thoughtful box at a time.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-copy-muted sm:text-lg">
              Marlowby is a demo concept for discovering the local makers,
              flavors, and culture that give each city its own character.
            </p>
          </div>

          <div
            role="img"
            aria-label="Illustrated preview of a Marlowby city box"
            className="rounded-xl border border-rule bg-wash p-5 sm:p-7"
          >
            <div className="rounded-lg border border-dashed border-rule bg-card p-5 sm:p-7">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-terracotta">
                Inside a city box
              </p>
              <div className="mt-5 grid grid-cols-2 gap-3">
                {["Local flavor", "Made nearby", "City stories", "New favorites"].map((item) => (
                  <span
                    key={item}
                    className="rounded border border-rule bg-paper px-3 py-4 text-center text-sm font-semibold text-ink"
                  >
                    {item}
                  </span>
                ))}
              </div>
              <p className="mt-5 text-xs text-copy-muted">Illustration placeholder</p>
            </div>
          </div>
        </section>

        <section aria-labelledby="steps-title" className="py-10">
          <div className="max-w-2xl">
            <h2 id="steps-title" className="text-3xl font-bold tracking-tight sm:text-4xl">
              How it works
            </h2>
          </div>
          <ol className="mt-7 grid gap-4 md:grid-cols-3">
            {steps.map((step) => (
              <li
                key={step.number}
                className="rounded-xl border border-rule bg-card p-6"
              >
                <span className="flex size-10 items-center justify-center rounded-full bg-terracotta font-bold text-white">
                  {step.number}
                </span>
                <h3 className="mt-5 text-xl font-bold">{step.title}</h3>
                <p className="mt-2 leading-7 text-copy-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="my-10 rounded-xl border border-rule bg-wash px-6 py-10 text-center sm:px-10">
          <h2 className="text-2xl font-bold sm:text-3xl">Curious about the cities?</h2>
          <p className="mx-auto mt-3 max-w-xl leading-7 text-copy-muted">
            Browse the featured destinations or see the sample plans behind this demo.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/cities"
              className="rounded-lg bg-terracotta px-5 py-3 font-bold text-white transition hover:bg-terracotta-dark"
            >
              Browse cities
            </Link>
            <Link
              href="/plans"
              className="rounded-lg border border-rule px-5 py-3 font-semibold text-ink transition hover:border-terracotta hover:bg-paper"
            >
              View sample plans
            </Link>
          </div>
          <p className="mt-4 text-xs text-copy-muted">
            Demo links only; no subscription or payment is started.
          </p>
        </section>
      </div>
    </div>
  );
}

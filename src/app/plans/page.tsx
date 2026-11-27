import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Marlowby | Sample Plans",
  description:
    "Compare Marlowby's sample Explorer, Adventurer, and Traveler plans. Demo pricing only.",
  openGraph: {
    title: "Marlowby | Sample Plans",
    description:
      "Compare Marlowby's sample Explorer, Adventurer, and Traveler plans. Demo pricing only.",
  },
};

const plans = [
  {
    name: "Explorer",
    price: "$19",
    description: "A lovely first taste of Marlowby.",
    features: ["1 city box per month", "Local favorites", "Cancel anytime"],
  },
  {
    name: "Adventurer",
    price: "$29",
    description: "A little more to discover in every box.",
    features: ["1 premium box per month", "Exclusive local finds", "First look at new cities"],
    featured: true,
  },
  {
    name: "Traveler",
    price: "$49",
    description: "For the curious who want more.",
    features: ["2 city boxes per month", "Limited-edition items", "Priority support"],
  },
];

export default function Plans() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <div className="animate-fade-in mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <header className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Sample plans for curious explorers.
          </h1>
          <p className="mt-5 text-base leading-7 text-copy-muted sm:text-lg">
            Compare three ways a Marlowby membership could work. These are
            illustrative options for the demo site, not offers for sale.
          </p>
        </header>

        <section aria-label="Sample subscription plans" className="mt-10 grid items-stretch gap-5 lg:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`relative flex flex-col rounded-2xl border p-6 sm:p-7 ${
                plan.featured
                  ? "border-terracotta bg-[#f1e7dc]"
                  : "border-rule bg-card"
              }`}
            >
              {plan.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-terracotta px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
                  Most popular
                </span>
              )}
              <h2 className="text-xl font-bold">{plan.name}</h2>
              <p className="mt-2 text-sm text-copy-muted">{plan.description}</p>
              <p className="mt-6 text-4xl font-bold">
                {plan.price}
                <span className="ml-1 text-sm font-normal text-copy-muted">/ month</span>
              </p>
              <ul className="mt-6 flex-1 list-disc space-y-3 pl-5 text-sm text-ink">
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <Link
                href="/subscribe"
                aria-label={`Learn about the ${plan.name} demo option`}
                className={`mt-7 block rounded-lg px-4 py-3 text-center text-sm font-bold transition ${
                  plan.featured
                    ? "bg-terracotta text-white hover:bg-terracotta-dark"
                    : "border border-rule text-ink hover:border-terracotta hover:bg-wash"
                }`}
              >
                Preview this option
              </Link>
            </article>
          ))}
        </section>

        <p className="mx-auto mt-6 max-w-2xl text-center text-sm leading-6 text-copy-muted">
          Demo only: choosing an option will not create an account, start a
          subscription, or collect payment.
        </p>

        <section className="mt-16 grid gap-6 rounded-xl border border-rule bg-card p-6 sm:grid-cols-3 sm:p-8">
          {[
            ["Local finds", "Discover sample goods inspired by the city."],
            ["A city guide", "Get ideas for flavors, places, and stories."],
            ["A new perspective", "See what makes each destination distinct."],
          ].map(([title, text]) => (
            <div key={title}>
              <h2 className="font-bold">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-copy-muted">{text}</p>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}

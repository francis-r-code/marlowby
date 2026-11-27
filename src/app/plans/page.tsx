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
    <div className="min-h-screen bg-[#081321] text-[#f4f6fb] md:-mx-[1.252vh]">
      <div className="animate-fade-in mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#ffad4d]">
            Pick your pace
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            Sample plans for curious explorers.
          </h1>
          <p className="mt-5 text-base leading-7 text-[#bdc8d6] sm:text-lg">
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
                  ? "border-[#f5a13b] bg-[#18283a] shadow-[0_0_35px_rgba(245,161,59,0.12)]"
                  : "border-white/10 bg-[#101f30]"
              }`}
            >
              {plan.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#f5a13b] px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#1b1a17]">
                  Most popular
                </span>
              )}
              <h2 className="text-xl font-bold">{plan.name}</h2>
              <p className="mt-2 text-sm text-[#aebaca]">{plan.description}</p>
              <p className="mt-6 text-4xl font-bold">
                {plan.price}
                <span className="ml-1 text-sm font-normal text-[#aebaca]">/ month</span>
              </p>
              <ul className="mt-6 flex-1 space-y-3 text-sm text-[#d3dbe5]">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-2">
                    <span aria-hidden="true" className="text-[#ffad4d]">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                href="/subscribe"
                aria-label={`Learn about the ${plan.name} demo option`}
                className={`mt-7 block rounded-xl px-4 py-3 text-center text-sm font-bold transition focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffc078] ${
                  plan.featured
                    ? "bg-[#f5a13b] text-[#1b1a17] hover:bg-[#ffc078]"
                    : "border border-white/25 text-white hover:border-[#ffad4d] hover:bg-white/5"
                }`}
              >
                Preview this option
              </Link>
            </article>
          ))}
        </section>

        <p className="mx-auto mt-6 max-w-2xl text-center text-sm leading-6 text-[#99a8ba]">
          Demo only: choosing an option will not create an account, start a
          subscription, or collect payment.
        </p>

        <section className="mt-16 grid gap-6 rounded-[2rem] border border-white/10 bg-[#101f30] p-6 sm:grid-cols-3 sm:p-8">
          {[
            ["Local finds", "Discover sample goods inspired by the city."],
            ["A city guide", "Get ideas for flavors, places, and stories."],
            ["A new perspective", "See what makes each destination distinct."],
          ].map(([title, text]) => (
            <div key={title}>
              <h2 className="font-bold">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-[#aebaca]">{text}</p>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}

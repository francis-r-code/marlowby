import type { Metadata } from "next";
import PlanCheckoutButton from "@/components/PlanCheckoutButton";
import UnsubscribeButton from "@/components/UnsubscribeButton";

export const metadata: Metadata = {
  title: "Marlowby | Plans",
  description:
    "Compare Marlowby's Explorer, Adventurer, and Traveler plans and choose your next city discovery.",
  openGraph: {
    title: "Marlowby | Plans",
    description:
      "Compare Marlowby's Explorer, Adventurer, and Traveler plans and choose your next city discovery.",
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
    <div className="bg-paper text-ink">
      <div className="animate-fade-in mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <header className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Find your next way to explore.
          </h1>
          <p className="mt-5 text-base leading-7 text-copy-muted sm:text-lg">
            Choose the monthly plan that fits your curiosity. Each box brings
            together local finds, flavors, and stories from a featured city.
          </p>
        </header>

        <section aria-label="Subscription plans" className="mt-10 grid items-stretch gap-5 lg:grid-cols-3">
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
              <PlanCheckoutButton plan={plan.name} price={plan.price} />
            </article>
          ))}
        </section>

        <section className="mt-10 flex flex-col gap-4 rounded-xl border border-rule bg-wash p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-bold">Already subscribed?</h2>
            <p className="mt-2 text-sm leading-6 text-copy-muted">
              Preview how unsubscribing works. No subscription will be changed.
            </p>
          </div>
          <UnsubscribeButton />
        </section>

        <section className="mt-16 grid gap-6 rounded-xl border border-rule bg-card p-6 sm:grid-cols-3 sm:p-8">
          {[
            ["Local finds", "Discover goods inspired by the city."],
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

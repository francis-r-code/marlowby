import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Marlowby | About",
  description:
    "Learn about Marlowby's demo concept: celebrating local makers and the character of each city.",
  openGraph: {
    title: "Marlowby | About",
    description:
      "Learn about Marlowby's demo concept: celebrating local makers and the character of each city.",
  },
};

const values = [
  {
    title: "Local at heart",
    text: "Introduce the small businesses, makers, and flavors that give a place its character.",
  },
  {
    title: "Curiosity first",
    text: "Make it easy and inviting to learn about a city beyond the usual landmarks.",
  },
  {
    title: "Thoughtfully shared",
    text: "Pair sample goods with stories and guides that help each discovery feel meaningful.",
  },
];

export default function About() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <div className="animate-fade-in mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <section className="grid items-center gap-8 md:grid-cols-[1.1fr_0.9fr]">
          <div className="max-w-2xl">
            <h1 className="text-4xl leading-tight font-bold tracking-tight sm:text-5xl">
              Every city has a story worth bringing closer.
            </h1>
            <p className="mt-5 text-base leading-7 text-copy-muted sm:text-lg">
              Marlowby is a website design concept for a city-inspired
              subscription box. The idea is simple: introduce people to local
              makers, regional flavors, and cultural stories through a curated
              experience at home.
            </p>
          </div>
          <div
            role="img"
            aria-label="Marlowby city discovery illustration placeholder"
            className="flex min-h-64 items-end rounded-xl border border-rule bg-[#c4c0b3] p-5"
          >
            <span className="rounded border border-dashed border-ink/40 bg-paper px-3 py-2 text-xs font-semibold uppercase tracking-widest text-ink">
              City discovery image placeholder
            </span>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Explore with a little more meaning.
            </h2>
          </div>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {values.map((value) => (
              <article
                key={value.title}
                className="rounded-xl border border-rule bg-card p-6"
              >
                <h3 className="text-xl font-bold">{value.title}</h3>
                <p className="mt-2 leading-7 text-copy-muted">{value.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-rule bg-wash px-6 py-10 sm:px-10">
          <h2 className="text-2xl font-bold sm:text-3xl">A concept with a community focus</h2>
          <p className="mt-3 max-w-3xl leading-7 text-copy-muted">
            This demo site was created for the BPA Website Design Team event.
            Its pages illustrate how a clear, accessible website could explain
            a service, introduce sample city boxes, and invite visitors to
            explore. Marlowby is not currently taking subscriptions or orders.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/cities"
              className="rounded-lg bg-terracotta px-5 py-3 font-bold text-white transition hover:bg-terracotta-dark"
            >
              Explore the cities
            </Link>
            <Link
              href="/how-it-works"
              className="rounded-lg border border-rule px-5 py-3 font-semibold text-ink transition hover:border-terracotta hover:bg-paper"
            >
              How it works
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

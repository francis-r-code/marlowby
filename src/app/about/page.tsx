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
    mark: "01",
    title: "Local at heart",
    text: "Introduce the small businesses, makers, and flavors that give a place its character.",
  },
  {
    mark: "02",
    title: "Curiosity first",
    text: "Make it easy and inviting to learn about a city beyond the usual landmarks.",
  },
  {
    mark: "03",
    title: "Thoughtfully shared",
    text: "Pair sample goods with stories and guides that help each discovery feel meaningful.",
  },
];

export default function About() {
  return (
    <div className="min-h-screen bg-[#081321] text-[#f4f6fb] md:-mx-[1.252vh]">
      <div className="animate-fade-in mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <section className="grid items-center gap-8 md:grid-cols-[1.1fr_0.9fr]">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#ffad4d]">
              About Marlowby
            </p>
            <h1 className="mt-3 text-4xl leading-tight font-bold tracking-tight sm:text-5xl">
              Every city has a story worth bringing closer.
            </h1>
            <p className="mt-5 text-base leading-7 text-[#bdc8d6] sm:text-lg">
              Marlowby is a website design concept for a city-inspired
              subscription box. The idea is simple: introduce people to local
              makers, regional flavors, and cultural stories through a curated
              experience at home.
            </p>
          </div>
          <div
            role="img"
            aria-label="Marlowby city discovery illustration placeholder"
            className="flex min-h-64 items-end rounded-[2rem] border border-white/10 bg-[radial-gradient(ellipse_at_75%_20%,rgba(245,161,59,0.3),transparent_35%),linear-gradient(145deg,#29425b,#14263a_65%,#111b2b)] p-5"
          >
            <span className="rounded-lg border border-dashed border-white/35 bg-[#081321]/70 px-3 py-2 text-xs font-semibold uppercase tracking-widest text-[#d5deea]">
              City discovery image placeholder
            </span>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#ffad4d]">
              What guides the idea
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Explore with a little more meaning.
            </h2>
          </div>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {values.map((value) => (
              <article
                key={value.mark}
                className="rounded-2xl border border-white/10 bg-[#101f30] p-6"
              >
                <span className="text-sm font-bold tracking-widest text-[#ffad4d]">
                  {value.mark}
                </span>
                <h3 className="mt-4 text-xl font-bold">{value.title}</h3>
                <p className="mt-2 leading-7 text-[#aebaca]">{value.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-[2rem] border border-[#f5a13b]/30 bg-gradient-to-br from-[#182a40] to-[#101a29] px-6 py-10 sm:px-10">
          <h2 className="text-2xl font-bold sm:text-3xl">A concept with a community focus</h2>
          <p className="mt-3 max-w-3xl leading-7 text-[#bdc8d6]">
            This demo site was created for the BPA Website Design Team event.
            Its pages illustrate how a clear, accessible website could explain
            a service, introduce sample city boxes, and invite visitors to
            explore. Marlowby is not currently taking subscriptions or orders.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/cities"
              className="rounded-xl bg-[#f5a13b] px-5 py-3 font-bold text-[#1b1a17] transition hover:bg-[#ffc078] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffc078]"
            >
              Explore the cities
            </Link>
            <Link
              href="/how-it-works"
              className="rounded-xl border border-white/20 px-5 py-3 font-semibold text-white transition hover:border-[#ffad4d] hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffc078]"
            >
              How it works
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

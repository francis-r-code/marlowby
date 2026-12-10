import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Marlowby | About",
  description:
    "Learn how Marlowby celebrates local makers and the character of every city.",
  openGraph: {
    title: "Marlowby | About",
    description:
      "Learn how Marlowby celebrates local makers and the character of every city.",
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
    text: "Pair local finds with stories and guides that make each discovery meaningful.",
  },
];

export default function About() {
  return (
    <div className="bg-paper text-ink">
      <div className="animate-fade-in mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <section className="grid items-center gap-8 md:grid-cols-[1.1fr_0.9fr]">
          <div className="max-w-2xl">
            <h1 className="text-4xl leading-tight font-bold tracking-tight sm:text-5xl">
              Every city has a story worth bringing closer.
            </h1>
            <p className="mt-5 text-base leading-7 text-copy-muted sm:text-lg">
              Marlowby brings local makers, regional flavors, and cultural
              stories together in a city-inspired subscription box.
            </p>
          </div>
          <Image
            src="/Media/paris.webp"
            alt="Paris cityscape"
            loading="eager"
            width={6000}
            height={4000}
            sizes="(max-width: 639px) calc(100vw - 2.5rem), (max-width: 767px) calc(100vw - 4rem), (max-width: 1023px) calc(45vw - 2.7rem), (max-width: 1279px) calc(45vw - 3.15rem), 32.875rem"
            className="h-64 w-full rounded-xl object-cover"
          />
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
          <h2 className="text-2xl font-bold sm:text-3xl">Rooted in the community</h2>
          <p className="mt-3 max-w-3xl leading-7 text-copy-muted">
            Every Marlowby box celebrates local businesses, regional flavors,
            and the people behind each city’s character. Choose a destination
            and discover a new side of the places you love.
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

import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Marlowby | Featured Cities",
  description:
    "Browse sample Marlowby city boxes inspired by local makers, flavors, and culture.",
  openGraph: {
    title: "Marlowby | Featured Cities",
    description:
      "Browse sample Marlowby city boxes inspired by local makers, flavors, and culture.",
  },
};

const cities = [
  {
    name: "Austin",
    state: "Texas",
    description: "A sample collection inspired by creative energy and bold local flavors.",
    image: "/Media/austin.webp",
  },
  {
    name: "Seattle",
    state: "Washington",
    description: "A sample collection celebrating independent makers and the Emerald City.",
    image: "/Media/seattle.webp",
  },
  {
    name: "New Orleans",
    state: "Louisiana",
    description: "A sample collection full of music, craft, and unmistakable flavor.",
    image: "/Media/neworleans.webp",
  },
  {
    name: "Chicago",
    state: "Illinois",
    description: "A sample collection inspired by iconic neighborhood character.",
    image: "/Media/chicago.webp",
  },
];

export default function Cities() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <div className="animate-fade-in mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <header className="max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            A little more local, wherever you begin.
          </h1>
          <p className="mt-5 text-base leading-7 text-copy-muted sm:text-lg">
            Each sample city box is a window into local makers, flavors, and
            culture. These concepts show how a Marlowby collection could
            celebrate the character of a place.
          </p>
        </header>

        <section aria-label="Featured sample city boxes" className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cities.map((city) => (
            <article
              key={city.name}
              className="overflow-hidden rounded-xl border border-rule bg-card transition hover:-translate-y-1 hover:border-terracotta"
            >
              <figure className="relative h-48">
                <Image
                  src={city.image}
                  alt={`${city.name} cityscape`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </figure>
              <div className="p-5">
                <p className="text-xs font-bold uppercase tracking-widest text-terracotta">
                  {city.state}
                </p>
                <h2 className="mt-2 text-xl font-bold">{city.name} Box</h2>
                <p className="mt-2 min-h-14 text-sm leading-6 text-copy-muted">
                  {city.description}
                </p>
                <p className="mt-4 border-t border-rule pt-3 text-xs text-copy-muted">
                  Sample box concept.
                </p>
              </div>
            </article>
          ))}
        </section>

        <section className="mt-16 rounded-xl border border-rule bg-wash px-6 py-10 sm:px-10">
          <h2 className="text-2xl font-bold sm:text-3xl">The best souvenirs have a story.</h2>
          <p className="mt-3 max-w-2xl leading-7 text-copy-muted">
            Explore a few ideas for the makers, snacks, keepsakes, and city
            guides that could help bring each destination to life.
          </p>
          <Link
            href="/whats-inside"
            className="mt-6 inline-flex rounded-lg bg-terracotta px-5 py-3 font-bold text-white transition hover:bg-terracotta-dark"
          >
            See what could be inside
          </Link>
        </section>
      </div>
    </div>
  );
}

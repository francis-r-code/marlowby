import type { Metadata } from "next";
import Link from "next/link";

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
    colors: "from-[#f4a36f] via-[#9b5b59] to-[#1d3048]",
  },
  {
    name: "Seattle",
    state: "Washington",
    description: "A sample collection celebrating independent makers and the Emerald City.",
    colors: "from-[#92b5bb] via-[#526d7d] to-[#17283c]",
  },
  {
    name: "New Orleans",
    state: "Louisiana",
    description: "A sample collection full of music, craft, and unmistakable flavor.",
    colors: "from-[#e6ad75] via-[#92627a] to-[#232d49]",
  },
  {
    name: "Chicago",
    state: "Illinois",
    description: "A sample collection inspired by iconic neighborhood character.",
    colors: "from-[#9fc1d0] via-[#627b9a] to-[#182941]",
  },
];

const skyline = [38, 53, 44, 71, 50, 63, 40, 58];

export default function Cities() {
  return (
    <div className="min-h-screen bg-[#081321] text-[#f4f6fb] md:-mx-[1.252vh]">
      <div className="animate-fade-in mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <header className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#ffad4d]">
            Find your next favorite place
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            A little more local, wherever you begin.
          </h1>
          <p className="mt-5 text-base leading-7 text-[#bdc8d6] sm:text-lg">
            Each sample city box is a window into local makers, flavors, and
            culture. These concepts show how a Marlowby collection could
            celebrate the character of a place.
          </p>
        </header>

        <section aria-label="Featured sample city boxes" className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cities.map((city) => (
            <article
              key={city.name}
              className="overflow-hidden rounded-2xl border border-white/10 bg-[#101f30] transition hover:-translate-y-1 hover:border-[#f5a13b]/50"
            >
              <div
                role="img"
                aria-label={`${city.name} cityscape placeholder`}
                className={`relative flex h-48 items-end justify-center gap-1 overflow-hidden bg-gradient-to-br px-5 ${city.colors}`}
              >
                <span className="absolute -top-8 right-7 size-28 rounded-full bg-[#ffc078]/25 blur-2xl" />
                {skyline.map((height, index) => (
                  <span
                    key={index}
                    className="z-0 w-[10%] rounded-t-sm border border-white/10 bg-[#102338]/75"
                    style={{ height: `${height}%` }}
                  />
                ))}
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#081321]/90 to-transparent px-4 pb-3 pt-10 text-sm font-semibold text-white">
                  {city.name} image placeholder
                </span>
              </div>
              <div className="p-5">
                <p className="text-xs font-bold uppercase tracking-widest text-[#ffad4d]">
                  {city.state}
                </p>
                <h2 className="mt-2 text-xl font-bold">{city.name} Box</h2>
                <p className="mt-2 min-h-14 text-sm leading-6 text-[#aebaca]">
                  {city.description}
                </p>
                <p className="mt-4 border-t border-white/10 pt-3 text-xs text-[#99a8ba]">
                  Sample box concept · Images to come
                </p>
              </div>
            </article>
          ))}
        </section>

        <section className="mt-16 rounded-[2rem] border border-[#f5a13b]/30 bg-gradient-to-br from-[#182a40] to-[#101a29] px-6 py-10 sm:px-10">
          <h2 className="text-2xl font-bold sm:text-3xl">The best souvenirs have a story.</h2>
          <p className="mt-3 max-w-2xl leading-7 text-[#bdc8d6]">
            Explore a few ideas for the makers, snacks, keepsakes, and city
            guides that could help bring each destination to life.
          </p>
          <Link
            href="/whats-inside"
            className="mt-6 inline-flex rounded-xl bg-[#f5a13b] px-5 py-3 font-bold text-[#1b1a17] transition hover:bg-[#ffc078] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffc078]"
          >
            See what could be inside
          </Link>
        </section>
      </div>
    </div>
  );
}

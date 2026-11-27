import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Marlowby | What's Inside",
  description:
    "Explore sample snacks, artisan goods, keepsakes, and city guides a Marlowby box could include.",
  openGraph: {
    title: "Marlowby | What's Inside",
    description:
      "Explore sample snacks, artisan goods, keepsakes, and city guides a Marlowby box could include.",
  },
};

const contents = [
  {
    title: "Local snacks",
    description: "Regional treats and flavors selected to give you a taste of the place.",
    image: "/Media/food.webp",
    alt: "Regional snacks",
  },
  {
    title: "Artisan goods",
    description: "Handmade items and small-batch finds from independent creators.",
    image: "/Media/artisangoods.webp",
    alt: "Handmade artisan goods",
  },
  {
    title: "City keepsakes",
    description: "Useful little reminders that capture the spirit of somewhere new.",
    image: "/Media/keepsake.webp",
    alt: "A city keepsake",
  },
  {
    title: "Culture guides",
    description: "Stories, tips, and local inspiration for your next city adventure.",
    image: "/Media/culture.webp",
    alt: "A local culture guide",
  },
];

export default function WhatsInside() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <div className="animate-fade-in mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <header className="max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            What could be inside?
          </h1>
          <p className="mt-5 text-base leading-7 text-copy-muted sm:text-lg">
            Every Marlowby box is imagined as a small introduction to a place:
            its independent makers, regional flavors, and stories. Here are a
            few kinds of discoveries a sample box might hold.
          </p>
        </header>

        <section aria-label="Sample box contents" className="mt-10 grid gap-5 sm:grid-cols-2">
          {contents.map((item) => (
            <article
              key={item.title}
              className="grid overflow-hidden rounded-xl border border-rule bg-card sm:grid-cols-[0.85fr_1.15fr]"
            >
              <figure className="relative min-h-44">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) calc(100vw - 2.5rem), 18vw"
                  className="object-cover"
                />
              </figure>
              <div className="p-5 sm:p-6">
                <h2 className="text-xl font-bold">{item.title}</h2>
                <p className="mt-2 text-sm leading-6 text-copy-muted">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </section>

        <aside className="mt-8 rounded-xl border border-rule bg-card p-5 sm:p-6">
          <h2 className="font-bold">Curated for the city, shown here as a concept</h2>
          <p className="mt-2 text-sm leading-6 text-copy-muted">
            These are illustrative categories, not a promise of specific
            products or a currently available box. The examples can change to
            reflect each city and its local community.
          </p>
        </aside>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/cities"
            className="rounded-lg bg-terracotta px-5 py-3 font-bold text-white transition hover:bg-terracotta-dark"
          >
            Explore sample cities
          </Link>
          <Link
            href="/how-it-works"
            className="rounded-lg border border-rule px-5 py-3 font-semibold text-ink transition hover:border-terracotta hover:bg-wash"
          >
            How it works
          </Link>
        </div>
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Marlowby | What's Inside",
  description:
    "Discover the local snacks, artisan goods, keepsakes, and city guides in a Marlowby box.",
  openGraph: {
    title: "Marlowby | What's Inside",
    description:
      "Explore the local snacks, artisan goods, keepsakes, and city guides in a Marlowby box.",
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
    <div className="bg-paper text-ink">
      <div className="animate-fade-in mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <header className="max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            What’s inside
          </h1>
          <p className="mt-5 text-base leading-7 text-copy-muted sm:text-lg">
            Every Marlowby box brings you closer to a city through its
            independent makers, regional flavors, and local stories.
          </p>
        </header>

        <section aria-label="What’s inside a Marlowby box" className="mt-10 grid gap-5 sm:grid-cols-2">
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
                  sizes="(max-width: 639px) calc(100vw - 2.5rem), (max-width: 1023px) calc(21.25vw - 1.125rem), (max-width: 1279px) calc(21.25vw - 1.3125rem), 15.671875rem"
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

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/cities"
            className="rounded-lg bg-terracotta px-5 py-3 font-bold text-white transition hover:bg-terracotta-dark"
          >
            Explore cities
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

import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Marlowby | How It Works",
  description:
    "See how Marlowby brings the makers, flavors, and stories of a new city a little closer.",
  openGraph: {
    title: "Marlowby | How It Works",
    description:
      "See how Marlowby brings the makers, flavors, and stories of a new city a little closer.",
  },
};

const steps = [
  {
    number: "01",
    title: "Choose your pace",
    text: "Choose a plan that fits how you like to discover new places.",
  },
  {
    number: "02",
    title: "Meet local makers",
    text: "Each box brings together local flavors, creative goods, and stories inspired by its city.",
  },
  {
    number: "03",
    title: "Unbox and explore",
    text: "Open your box, follow the city guide, and find a few new favorites from home.",
  },
];

const boxContents = [
  { title: "Local snacks", image: "/Media/food.webp", alt: "Regional snacks" },
  { title: "Artisan goods", image: "/Media/artisangoods.webp", alt: "Handmade artisan goods" },
  { title: "City keepsakes", image: "/Media/keepsake.webp", alt: "A city keepsake" },
  { title: "Culture guides", image: "/Media/culture.webp", alt: "A local culture guide" },
] as const;

export default function HowItWorks() {
  return (
    <div className="bg-paper text-ink">
      <div className="animate-fade-in mx-auto max-w-7xl px-5 pb-16 pt-8 sm:px-8 lg:px-10">
        <section
          aria-labelledby="how-it-works-title"
          className="grid items-center gap-8 rounded-3xl border border-rule bg-[#f1e7dc] px-5 py-8 sm:px-8 sm:py-12 md:grid-cols-[0.85fr_1.15fr] lg:px-10"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-terracotta">
              A little taste of somewhere new
            </p>
            <h1
              id="how-it-works-title"
              className="mt-3 text-4xl leading-tight font-bold tracking-tight sm:text-5xl"
            >
              A new city,
              <span className="block text-terracotta">one thoughtful box at a time.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-copy-muted sm:text-lg">
              Marlowby brings together the local makers, flavors, and culture
              that give each city its own character.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 rounded-2xl bg-paper/70 p-3 sm:gap-4 sm:p-4">
            {boxContents.map((item) => (
              <figure
                key={item.title}
                className="relative aspect-[4/3] overflow-hidden rounded-xl border border-rule bg-card shadow-sm"
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 767px) 40vw, 22vw"
                  className="object-cover"
                />
                <figcaption className="absolute inset-x-2 bottom-2 rounded-lg bg-paper/95 px-2 py-1.5 text-center text-xs font-semibold text-ink">
                  {item.title}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="steps" aria-labelledby="steps-title" className="py-14">
          <div className="max-w-2xl">
            <h2 id="steps-title" className="text-3xl font-bold tracking-tight sm:text-4xl">
              How it works
            </h2>
          </div>
          <ol className="relative mt-8 grid gap-7 before:absolute before:bottom-6 before:left-6 before:top-6 before:w-px before:bg-terracotta/40 md:grid-cols-3 md:gap-8 md:before:bottom-auto md:before:left-[16.666%] md:before:right-[16.666%] md:before:top-6 md:before:h-px md:before:w-auto">
            {steps.map((step) => (
              <li key={step.number} className="relative flex gap-4 md:block">
                <span className="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full bg-terracotta font-bold text-white ring-4 ring-paper">
                  {step.number}
                </span>
                <div className="pt-1 md:mt-5 md:pt-0">
                  <h3 className="text-xl font-bold">{step.title}</h3>
                  <p className="mt-2 leading-7 text-copy-muted">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="my-10 rounded-xl border border-rule bg-wash px-6 py-10 text-center sm:px-10">
          <h2 className="text-2xl font-bold sm:text-3xl">Curious about the cities?</h2>
          <p className="mx-auto mt-3 max-w-xl leading-7 text-copy-muted">
            Browse the featured destinations and choose a plan to start exploring.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/cities"
              className="rounded-lg bg-terracotta px-5 py-3 font-bold text-white transition hover:bg-terracotta-dark"
            >
              Browse cities
            </Link>
            <Link
              href="/plans"
              className="rounded-lg border border-rule px-5 py-3 font-semibold text-ink transition hover:border-terracotta hover:bg-paper"
            >
              View plans
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

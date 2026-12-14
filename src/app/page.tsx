import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import PlanCheckoutButton from "@/components/PlanCheckoutButton";
import BoxExplorer from "@/components/BoxExplorer";

export const metadata: Metadata = {
  title: "Marlowby | Explore Your City, One Box at a Time",
  description:
    "Discover local makers, flavors, and culture through Marlowby's curated city boxes.",
  openGraph: {
    title: "Marlowby | Explore Your City, One Box at a Time",
    description:
      "Discover local makers, flavors, and culture through Marlowby's curated city boxes.",
  },
};

const cities = [
  ["Austin", "Creative energy, bold flavors, and local favorites.", "/Media/austin.webp"],
  ["Seattle", "Independent makers from the Emerald City.", "/Media/seattle.webp"],
  ["New Orleans", "Music, craft, and unmistakable flavor.", "/Media/neworleans.webp"],
  ["Chicago", "Iconic finds from the Windy City.", "/Media/chicago.webp"],
] as const;
const values = [
  ["Support local makers", "Discover small businesses in every box."],
  ["Thoughtfully curated", "Handpicked finds with a sense of place."],
  ["Culture, brought closer", "Taste, create, and explore from home."],
] as const;
const steps = [
  ["01", "Choose a plan", "Pick the pace that feels right for your next city discovery."],
  ["02", "Meet local makers", "Find thoughtful goods and stories inspired by each place."],
  ["03", "Unbox somewhere new", "Enjoy a little taste of a new city, right from home."],
] as const;
const plans = [
  ["Explorer", "$19", "A lovely first taste of Marlowby.", ["1 city box per month", "Local favorites", "Cancel anytime"]],
  ["Adventurer", "$29", "A little more to discover in every box.", ["1 premium box per month", "Exclusive local finds", "First look at new cities"], true],
  ["Traveler", "$49", "For the curious who want more.", ["2 city boxes per month", "Limited-edition items", "Priority support"]],
] as const;
const reviews = [
  ["“Marlowby has helped me experience so many different cultures at the comfort of my own home. Their curated selections really capture the essence of what each city is about.”", "Francis Repato"],
  ["“Marlowby has helped me figure out where I belong the most. I strongly recommend to others curious to explore other places!”", "Miguel Solano"],
  ["“My experience with Marlowby has helped me with my journey to finding my true self. I heavily recommend this to others that are feeling adventurous!”", "Ricardo Arroyo"],
] as const;

export default function MainPage() {
  return (
    <div className="bg-paper text-ink">
      <div className="animate-fade-in mx-auto max-w-7xl px-5 pb-12 pt-8 sm:px-8 lg:px-10">
        <section className="grid items-center gap-8 py-10 md:grid-cols-2 md:py-16">
          <div className="min-w-0 max-w-2xl">
            <h1 className="text-4xl leading-tight font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Explore your city, <span className="text-terracotta">one box at a time.</span>
            </h1>
            <p className="mt-5 max-w-xl leading-7 text-copy-muted sm:text-lg">
              Meet the makers, flavors, and stories that make each city unique.
              An exciting adventure right in your home.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="#plans" className="rounded-lg bg-terracotta px-6 py-3 font-bold text-white hover:bg-terracotta-dark">
                Explore the plans
              </Link>
              <Link href="#how-it-works" className="rounded-lg border border-rule px-6 py-3 font-semibold text-ink hover:border-terracotta hover:bg-wash">
                How it works
              </Link>
            </div>
          </div>

          <BoxExplorer />
        </section>

        <section aria-label="Marlowby values" className="grid overflow-hidden rounded-xl border-y border-rule sm:grid-cols-3">
          {values.map(([title, text]) => (
            <article key={title} className="border-b border-rule p-5 last:border-0 sm:border-b-0 sm:border-r sm:last:border-0">
              <h2 className="font-semibold">{title}</h2>
              <p className="mt-1 text-sm leading-6 text-copy-muted">{text}</p>
            </article>
          ))}
        </section>

        <section id="cities" className="scroll-mt-8 py-14">
          <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-3xl font-bold sm:text-4xl">Featured cities</h2>
            <Link href="/cities" className="text-sm font-semibold text-terracotta underline-offset-4 hover:underline">Explore all cities</Link>
          </header>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cities.map(([name, detail, image]) => (
              <article key={name} className="rounded-xl border border-rule bg-card p-3 transition hover:border-terracotta">
                <figure className="relative h-40 overflow-hidden rounded-lg">
                  <Image
                    src={image}
                    alt={`${name} cityscape`}
                    fill
                    sizes="(max-width: 639px) calc(100vw - 4rem), (max-width: 1023px) calc(50vw - 4rem), (max-width: 1279px) calc(25vw - 3.5rem), 16.5rem"
                    className="object-cover"
                  />
                </figure>
                <div className="px-2 pb-2 pt-4"><h3 className="text-lg font-bold">{name} Box</h3><p className="mt-1 text-sm leading-6 text-copy-muted">{detail}</p></div>
              </article>
            ))}
          </div>
        </section>

        <section id="how-it-works" className="scroll-mt-8 py-10">
          <header className="mx-auto max-w-2xl text-center"><h2 className="text-3xl font-bold sm:text-4xl">How it works</h2></header>
          <ol className="mt-7 grid gap-4 md:grid-cols-3">
            {steps.map(([number, title, text]) => (
              <li key={number} className="border-t-2 border-terracotta bg-card p-6">
                <span className="text-sm font-bold text-terracotta">{number}</span>
                <h3 className="mt-3 text-xl font-bold">{title}</h3><p className="mt-2 leading-7 text-copy-muted">{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="plans" className="scroll-mt-8 py-10">
          <header className="mx-auto max-w-2xl text-center"><h2 className="text-3xl font-bold sm:text-4xl">Subscription plans</h2></header>
          <div className="mt-7 grid gap-4 lg:grid-cols-3">
            {plans.map(([name, price, description, features, featured]) => (
              <article key={name} className={`relative flex flex-col rounded-xl border p-6 ${featured ? "border-terracotta bg-[#f1e7dc]" : "border-rule bg-card"}`}>
                {featured && <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded bg-terracotta px-3 py-1 text-xs font-bold uppercase text-white">Most popular</span>}
                <h3 className="text-xl font-bold">{name}</h3><p className="mt-2 text-sm text-copy-muted">{description}</p>
                <p className="mt-6 text-4xl font-bold">{price}<span className="ml-1 text-sm font-normal text-copy-muted">/ month</span></p>
                <ul className="mt-6 flex-1 space-y-3 text-sm text-ink">
                  {features.map((feature) => <li key={feature}>{feature}</li>)}
                </ul>
                <PlanCheckoutButton plan={name} price={price} />
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="scroll-mt-8 grid items-center gap-7 py-14 md:grid-cols-2">
          <Image
            src="/Media/elpaso.webp"
            alt="El Paso cityscape"
            loading="eager"
            width={6000}
            height={4000}
            sizes="(max-width: 639px) calc(100vw - 2.5rem), (max-width: 767px) calc(100vw - 4rem), (max-width: 1023px) calc(50vw - 2.875rem), (max-width: 1279px) calc(50vw - 3.375rem), 36.625rem"
            className="h-56 w-full rounded-xl object-cover"
          />
          <div><h2 className="text-3xl font-bold sm:text-4xl">Closer to the places that make us curious.</h2><p className="mt-4 leading-7 text-copy-muted">Marlowby celebrates local character by introducing people to the makers, flavors, and culture that give every city its own story.</p></div>
        </section>

        <section className="py-10">
          <header className="mx-auto max-w-2xl text-center"><h2 className="text-3xl font-bold sm:text-4xl">A little joy in every box</h2></header>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {reviews.map(([quote, name]) => (
              <figure key={name} className="rounded-xl border border-rule bg-card p-6">
                <blockquote className="leading-7 text-copy-muted">{quote}</blockquote>
                <figcaption className="mt-5 border-t border-rule pt-4"><span className="block font-semibold">{name}</span></figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="my-10 rounded-xl border border-rule bg-wash px-6 py-10 text-center sm:px-12">
          <h2 className="mx-auto mt-3 max-w-3xl text-3xl font-bold sm:text-5xl">Ready to explore somewhere new?</h2>
          <p className="mx-auto mt-4 max-w-xl leading-7 text-copy-muted">Start with a city you love, or let us introduce you to one.</p>
          <Link href="#plans" className="mt-6 inline-flex rounded-lg bg-terracotta px-6 py-3 font-bold text-white hover:bg-terracotta-dark">Find your plan</Link>
        </section>
      </div>

    </div>
  );
}

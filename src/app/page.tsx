import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Marlowby | Explore Your City, One Box at a Time",
  description:
    "Discover local makers, flavors, and culture with a thoughtfully curated city box from Marlowby.",
  openGraph: {
    title: "Marlowby | Explore Your City, One Box at a Time",
    description:
      "Discover local makers, flavors, and culture with a thoughtfully curated city box from Marlowby.",
  },
};

const cities = [
  {
    name: "Austin",
    detail: "Creative energy, bold flavors, and local favorites.",
    colors: "from-[#f4a36f] via-[#9b5b59] to-[#1d3048]",
  },
  {
    name: "Seattle",
    detail: "Independent makers from the Emerald City.",
    colors: "from-[#92b5bb] via-[#526d7d] to-[#17283c]",
  },
  {
    name: "New Orleans",
    detail: "Music, craft, and unmistakable flavor.",
    colors: "from-[#e6ad75] via-[#92627a] to-[#232d49]",
  },
  {
    name: "Chicago",
    detail: "Iconic finds from the Windy City.",
    colors: "from-[#9fc1d0] via-[#627b9a] to-[#182941]",
  },
];

const steps = [
  {
    number: "01",
    title: "Choose a plan",
    text: "Pick the pace that feels right for your next city discovery.",
  },
  {
    number: "02",
    title: "Meet local makers",
    text: "We bring together thoughtful finds made and loved in each city.",
  },
  {
    number: "03",
    title: "Unbox somewhere new",
    text: "Enjoy a little taste of a new place, right from home.",
  },
];

const boxContents = [
  { mark: "01", title: "Local snacks", text: "Regional treats and flavors." },
  { mark: "02", title: "Artisan goods", text: "Handmade finds from local creators." },
  { mark: "03", title: "City keepsakes", text: "Small reminders of somewhere special." },
  { mark: "04", title: "Culture guides", text: "Stories, tips, and hidden gems." },
];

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

const skylineHeights = [30, 52, 39, 68, 46, 80, 48, 62];

function CityPlaceholder({ name, colors }: { name: string; colors: string }) {
  return (
    <div
      role="img"
      aria-label={`${name} image placeholder`}
      className={`relative h-40 overflow-hidden rounded-xl bg-gradient-to-br ${colors}`}
    >
      <div className="absolute -top-10 right-8 size-28 rounded-full bg-[#ffc078]/25 blur-2xl" />
      <div className="absolute inset-x-0 bottom-0 flex h-3/4 items-end justify-center gap-1 px-5">
        {skylineHeights.map((height, index) => (
          <span
            key={`${name}-${index}`}
            className="w-[9%] rounded-t-sm border border-white/10 bg-[#102338]/75"
            style={{ height: `${height}%` }}
          />
        ))}
      </div>
      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#081321]/90 to-transparent px-4 pb-3 pt-10 text-sm font-semibold tracking-wide text-white">
        {name} photo placeholder
      </span>
    </div>
  );
}

export default function MainPage() {
  return (
    <div className="-mx-[1.252vh] min-h-screen bg-[#081321] text-[#f4f6fb]">
      <div className="animate-fade-in mx-auto max-w-7xl px-5 pb-12 pt-8 sm:px-8 lg:px-10">
        <section className="grid items-center gap-10 py-10 md:grid-cols-[1.05fr_0.95fr] md:py-16">
          <div className="max-w-2xl">
            <p className="mb-5 inline-flex rounded-full border border-[#f5a13b]/40 bg-[#f5a13b]/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#ffb45c]">
              A little city discovery, delivered
            </p>
            <h1 className="text-4xl leading-[1.08] font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Explore your city,
              <span className="block text-[#ffad4d]">one box at a time.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-[#bdc8d6] sm:text-lg">
              Meet the makers, flavors, and stories that make each city feel
              like nowhere else. A thoughtful little adventure, packed up for
              home.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="#plans"
                className="rounded-xl bg-[#f5a13b] px-6 py-3 font-bold text-[#1b1a17] transition hover:bg-[#ffc078] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffc078]"
              >
                Explore the plans
              </Link>
              <Link
                href="#how-it-works"
                className="rounded-xl border border-white/20 px-6 py-3 font-semibold text-white transition hover:border-[#ffad4d] hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffc078]"
              >
                How it works <span aria-hidden="true">→</span>
              </Link>
            </div>
            <p className="mt-5 text-xs text-[#99a8ba]">
              A demo concept celebrating local places and people.
            </p>
          </div>

          <div
            role="img"
            aria-label="Illustrated product image placeholder for a Marlowby city box"
            className="relative flex min-h-[340px] items-center justify-center overflow-hidden rounded-[2rem] border border-white/10 bg-[radial-gradient(ellipse_at_80%_15%,rgba(245,161,59,0.22),transparent_35%),linear-gradient(145deg,#172d46,#0d1a2a_65%,#241c25)] p-6 sm:min-h-[400px]"
          >
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#050c15]/90 to-transparent" />
            <div className="absolute bottom-8 left-0 right-0 flex h-24 items-end justify-center gap-2 opacity-70">
              {skylineHeights.map((height, index) => (
                <span
                  key={index}
                  className="w-[7%] rounded-t-sm border border-white/10 bg-[#17283b]"
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
            <div className="relative z-10 w-full max-w-[330px] rotate-[-3deg] rounded-2xl border border-[#ffd194]/40 bg-gradient-to-br from-[#d58a48] via-[#a85e35] to-[#71412f] p-5 shadow-[0_28px_70px_rgba(0,0,0,0.45)]">
              <div className="absolute -top-5 left-5 right-5 h-8 -skew-x-12 rounded-t-xl border border-[#ffd194]/40 bg-[#edaa68]" />
              <div className="relative grid grid-cols-2 gap-3">
                <div className="flex aspect-square items-center justify-center rounded-xl border border-dashed border-white/50 bg-[#17283b]/75 p-2 text-center text-xs font-semibold text-white">
                  Local goods
                  <br />
                  placeholder
                </div>
                <div className="flex aspect-square items-center justify-center rounded-xl border border-dashed border-white/50 bg-[#17283b]/75 p-2 text-center text-xs font-semibold text-white">
                  City story
                  <br />
                  placeholder
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between rounded-lg bg-[#0c1928]/90 px-4 py-3">
                <span className="text-sm font-bold tracking-wide text-white">MARLOWBY</span>
                <span aria-hidden="true" className="text-xl text-[#ffb45c]">◇</span>
              </div>
            </div>
            <span className="absolute bottom-4 right-5 z-10 rounded-full border border-white/20 bg-[#081321]/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-[#d5deea]">
              Product photo placeholder
            </span>
          </div>
        </section>

        <section
          aria-label="Marlowby values"
          className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-3"
        >
          {[
            ["✦", "Support local makers", "Discover small businesses in every box."],
            ["◇", "Thoughtfully curated", "Handpicked finds with a sense of place."],
            ["⌖", "Culture, brought closer", "Taste, create, and explore from home."],
          ].map(([mark, title, text]) => (
            <div key={title} className="flex gap-4 bg-[#101f30] p-5 sm:p-6">
              <span aria-hidden="true" className="text-2xl text-[#ffad4d]">{mark}</span>
              <div>
                <h2 className="font-semibold text-white">{title}</h2>
                <p className="mt-1 text-sm leading-6 text-[#aebaca]">{text}</p>
              </div>
            </div>
          ))}
        </section>

        <section id="cities" className="scroll-mt-8 py-16">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#ffad4d]">Pick a place to wander</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Featured cities</h2>
            </div>
            <Link href="/cities" className="text-sm font-semibold text-[#ffbd70] hover:text-white">
              Explore all cities <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cities.map((city) => (
              <article
                key={city.name}
                className="rounded-2xl border border-white/10 bg-[#101f30] p-3 transition hover:-translate-y-1 hover:border-[#f5a13b]/50"
              >
                <CityPlaceholder name={city.name} colors={city.colors} />
                <div className="px-2 pb-2 pt-4">
                  <h3 className="text-lg font-bold">{city.name} Box</h3>
                  <p className="mt-1 text-sm leading-6 text-[#aebaca]">{city.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="how-it-works" className="scroll-mt-8 py-12">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#ffad4d]">Three easy steps</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">A new city, made simple</h2>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {steps.map((step) => (
              <article key={step.number} className="rounded-2xl border border-white/10 bg-[#101f30] p-6">
                <span className="flex size-10 items-center justify-center rounded-full bg-[#f5a13b] font-bold text-[#1b1a17]">
                  {step.number}
                </span>
                <h3 className="mt-5 text-xl font-bold">{step.title}</h3>
                <p className="mt-2 leading-7 text-[#aebaca]">{step.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="inside" className="scroll-mt-8 py-16">
          <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#14263a] to-[#0d1928] p-6 sm:p-10">
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#ffad4d]">A little of everything</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">What’s inside the box?</h2>
              <p className="mt-3 leading-7 text-[#aebaca]">
                Every city has its own character. These are a few of the thoughtful details you might discover.
              </p>
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {boxContents.map((item) => (
                <article key={item.mark} className="rounded-xl border border-white/10 bg-[#0b1725]/70 p-5">
                  <span className="text-sm font-bold tracking-widest text-[#ffad4d]">{item.mark}</span>
                  <h3 className="mt-4 font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#aebaca]">{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="plans" className="scroll-mt-8 py-12">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#ffad4d]">Choose your pace</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Subscription plans</h2>
            <p className="mt-3 text-sm text-[#aebaca]">
              Demo pricing for display only. These options do not start a subscription or take payment.
            </p>
          </div>
          <div className="mt-8 grid items-stretch gap-4 lg:grid-cols-3">
            {plans.map((plan) => (
              <article
                key={plan.name}
                className={`relative flex flex-col rounded-2xl border p-6 ${
                  plan.featured
                    ? "border-[#f5a13b] bg-[#18283a] shadow-[0_0_35px_rgba(245,161,59,0.12)]"
                    : "border-white/10 bg-[#101f30]"
                }`}
              >
                {plan.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[#f5a13b] px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#1b1a17]">
                    Most popular
                  </span>
                )}
                <h3 className="text-xl font-bold">{plan.name}</h3>
                <p className="mt-2 text-sm text-[#aebaca]">{plan.description}</p>
                <p className="mt-6 text-4xl font-bold">
                  {plan.price}
                  <span className="ml-1 text-sm font-normal text-[#aebaca]">/ month</span>
                </p>
                <ul className="mt-6 flex-1 space-y-3 text-sm text-[#d3dbe5]">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-2">
                      <span aria-hidden="true" className="text-[#ffad4d]">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  aria-label={`${plan.name} plan, demo button only`}
                  className={`mt-7 w-full cursor-pointer rounded-xl px-4 py-3 text-sm font-bold transition ${
                    plan.featured
                      ? "bg-[#f5a13b] text-[#1b1a17] hover:bg-[#ffc078]"
                      : "border border-white/25 text-white hover:border-[#ffad4d] hover:bg-white/5"
                  }`}
                >
                  Choose {plan.name}
                </button>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="scroll-mt-8 grid items-center gap-8 py-16 md:grid-cols-2">
          <div
            role="img"
            aria-label="City landscape image placeholder"
            className="flex min-h-56 items-end rounded-[1.5rem] border border-white/10 bg-[radial-gradient(ellipse_at_25%_30%,rgba(245,161,59,0.4),transparent_30%),linear-gradient(135deg,#455a73,#192a41_60%,#111b2b)] p-5"
          >
            <span className="rounded-lg border border-dashed border-white/40 bg-[#081321]/70 px-3 py-2 text-xs font-semibold uppercase tracking-widest text-[#d5deea]">
              City landscape placeholder
            </span>
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#ffad4d]">Our mission</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Closer to the places that make us curious.</h2>
            <p className="mt-4 leading-7 text-[#bdc8d6]">
              Marlowby is a celebration of local character. We imagine a more personal way to explore the makers, flavors, and culture that give every city its own story.
            </p>
          </div>
        </section>

        <section className="py-12">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#ffad4d]">Kind words from our demo community</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">A little joy in every box</h2>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              ["“Every box feels like a thoughtful little trip. I love finding makers I’d never have discovered otherwise.”", "Emily R.", "Austin box fan"],
              ["“The local treats and stories make each delivery feel personal. Such a lovely idea.”", "Marcus T.", "Seattle box fan"],
              ["“It’s a mini vacation at home. Now my list of places to visit is even longer.”", "Jasmine K.", "New Orleans box fan"],
            ].map(([quote, name, detail]) => (
              <figure key={name} className="rounded-2xl border border-white/10 bg-[#101f30] p-6">
                <blockquote className="leading-7 text-[#e2e8f0]">{quote}</blockquote>
                <figcaption className="mt-5 border-t border-white/10 pt-4">
                  <span className="block font-semibold">{name}</span>
                  <span className="mt-1 block text-sm text-[#aebaca]">{detail}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="my-12 overflow-hidden rounded-[2rem] border border-[#f5a13b]/30 bg-[radial-gradient(ellipse_at_50%_100%,rgba(245,161,59,0.25),transparent_55%),linear-gradient(135deg,#182a40,#101a29)] px-6 py-12 text-center sm:px-12">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#ffbd70]">Your next city is calling</p>
          <h2 className="mx-auto mt-3 max-w-3xl text-3xl font-bold tracking-tight sm:text-5xl">
            Ready to explore somewhere new?
          </h2>
          <p className="mx-auto mt-4 max-w-xl leading-7 text-[#bdc8d6]">
            Start with a city you love, or let us introduce you to one.
          </p>
          <Link
            href="#plans"
            className="mt-7 inline-flex rounded-xl bg-[#f5a13b] px-6 py-3 font-bold text-[#1b1a17] transition hover:bg-[#ffc078] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffc078]"
          >
            Find your plan
          </Link>
        </section>
      </div>

      <footer className="border-t border-white/10 bg-[#060e18]">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-9 sm:px-8 md:grid-cols-[1.5fr_1fr_1fr] lg:px-10">
          <div>
            <Link href="/" className="text-xl font-bold tracking-tight text-white">
              <span className="text-[#ffad4d]">◇</span> Marlowby
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-6 text-[#aebaca]">
              Explore. Support. Discover. A demo concept for celebrating the character of every city.
            </p>
          </div>
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#dbe3ed]">Explore</h2>
            <div className="mt-3 flex flex-col gap-2 text-sm text-[#aebaca]">
              <Link href="/how-it-works" className="hover:text-[#ffbd70]">How it works</Link>
              <Link href="/cities" className="hover:text-[#ffbd70]">Cities</Link>
              <Link href="/whats-inside" className="hover:text-[#ffbd70]">What’s inside</Link>
            </div>
          </div>
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#dbe3ed]">Marlowby</h2>
            <div className="mt-3 flex flex-col gap-2 text-sm text-[#aebaca]">
              <Link href="/plans" className="hover:text-[#ffbd70]">Plans</Link>
              <Link href="/about" className="hover:text-[#ffbd70]">About</Link>
              <Link href="/subscribe" className="hover:text-[#ffbd70]">Subscribe</Link>
            </div>
          </div>
        </div>
        <p className="border-t border-white/10 px-5 py-4 text-center text-xs text-[#8493a5]">
          © 2025 Marlowby. Demo website concept.
        </p>
      </footer>
    </div>
  );
}

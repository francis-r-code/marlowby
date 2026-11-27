import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Marlowby | Explore Your City, One Box at a Time",
  description:
    "Discover local makers, flavors, and culture through Marlowby's sample city boxes.",
  openGraph: {
    title: "Marlowby | Explore Your City, One Box at a Time",
    description:
      "Discover local makers, flavors, and culture through Marlowby's sample city boxes.",
  },
};

const cities = [
  ["Austin", "Creative energy, bold flavors, and local favorites.", "from-[#f4a36f] via-[#9b5b59] to-[#1d3048]"],
  ["Seattle", "Independent makers from the Emerald City.", "from-[#92b5bb] via-[#526d7d] to-[#17283c]"],
  ["New Orleans", "Music, craft, and unmistakable flavor.", "from-[#e6ad75] via-[#92627a] to-[#232d49]"],
  ["Chicago", "Iconic finds from the Windy City.", "from-[#9fc1d0] via-[#627b9a] to-[#182941]"],
] as const;
const skyline = [38, 53, 44, 71, 50, 63, 40, 58];
const values = [
  ["✦", "Support local makers", "Discover small businesses in every box."],
  ["◇", "Thoughtfully curated", "Handpicked finds with a sense of place."],
  ["⌖", "Culture, brought closer", "Taste, create, and explore from home."],
] as const;
const steps = [
  ["01", "Choose a plan", "Pick the pace that feels right for your next city discovery."],
  ["02", "Meet local makers", "Find thoughtful goods and stories inspired by each place."],
  ["03", "Unbox somewhere new", "Enjoy a little taste of a new city, right from home."],
] as const;
const contents = [
  ["Local snacks", "Regional treats and flavors."],
  ["Artisan goods", "Handmade finds from local creators."],
  ["City keepsakes", "Small reminders of somewhere special."],
  ["Culture guides", "Stories, tips, and hidden gems."],
] as const;
const plans = [
  ["Explorer", "$19", "A lovely first taste of Marlowby.", ["1 city box per month", "Local favorites", "Cancel anytime"]],
  ["Adventurer", "$29", "A little more to discover in every box.", ["1 premium box per month", "Exclusive local finds", "First look at new cities"], true],
  ["Traveler", "$49", "For the curious who want more.", ["2 city boxes per month", "Limited-edition items", "Priority support"]],
] as const;
const reviews = [
  ["“Every box feels like a thoughtful little trip. I love finding makers I’d never have discovered otherwise.”", "Emily R.", "Austin box fan"],
  ["“The local treats and stories make each delivery feel personal. Such a lovely idea.”", "Marcus T.", "Seattle box fan"],
  ["“It’s a mini vacation at home. Now my list of places to visit is even longer.”", "Jasmine K.", "New Orleans box fan"],
] as const;

function CityPlaceholder({ name, colors }: { name: string; colors: string }) {
  return (
    <div role="img" aria-label={`${name} photo placeholder`} className={`relative flex h-40 items-end justify-center gap-1 overflow-hidden rounded-xl bg-gradient-to-br px-5 ${colors}`}>
      <span className="absolute -top-10 right-8 size-28 rounded-full bg-[#ffc078]/25 blur-2xl" />
      {skyline.map((height, index) => (
        <span key={index} className="w-[9%] rounded-t-sm border border-white/10 bg-[#102338]/75" style={{ height: `${height}%` }} />
      ))}
      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#081321]/90 to-transparent px-4 pb-3 pt-10 text-sm font-semibold text-white">
        {name} photo placeholder
      </span>
    </div>
  );
}

export default function MainPage() {
  return (
    <div className="min-h-screen bg-[#081321] text-[#f4f6fb] md:-mx-[1.252vh]">
      <div className="animate-fade-in mx-auto max-w-7xl px-5 pb-12 pt-8 sm:px-8 lg:px-10">
        <section className="grid items-center gap-8 py-10 md:grid-cols-2 md:py-16">
          <div className="max-w-2xl">
            <p className="mb-5 inline-flex rounded-full border border-[#f5a13b]/40 bg-[#f5a13b]/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#ffb45c]">
              A little city discovery, delivered
            </p>
            <h1 className="text-4xl leading-tight font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Explore your city, <span className="text-[#ffad4d]">one box at a time.</span>
            </h1>
            <p className="mt-5 max-w-xl leading-7 text-[#bdc8d6] sm:text-lg">
              Meet the makers, flavors, and stories that make each city feel like nowhere else.
              A thoughtful little adventure, packed up for home.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="#plans" className="rounded-xl bg-[#f5a13b] px-6 py-3 font-bold text-[#1b1a17] hover:bg-[#ffc078] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffc078]">
                Explore the plans
              </Link>
              <Link href="#how-it-works" className="rounded-xl border border-white/20 px-6 py-3 font-semibold text-white hover:border-[#ffad4d] hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffc078]">
                How it works <span aria-hidden="true">→</span>
              </Link>
            </div>
            <p className="mt-4 text-xs text-[#99a8ba]">A demo concept celebrating local places and people.</p>
          </div>

          <div
            role="img"
            aria-label="Marlowby city box illustration placeholder"
            className="relative flex min-h-80 items-center justify-center overflow-hidden rounded-[2rem] border border-white/10 bg-[radial-gradient(ellipse_at_80%_15%,rgba(245,161,59,0.22),transparent_35%),linear-gradient(145deg,#172d46,#0d1a2a_65%,#241c25)] p-6"
          >
            <div className="w-full max-w-sm rotate-[-2deg] rounded-2xl border border-[#ffd194]/40 bg-gradient-to-br from-[#d58a48] to-[#71412f] p-5 shadow-2xl">
              <div className="grid grid-cols-2 gap-3">
                {["Local goods", "City stories"].map((item) => (
                  <div key={item} className="flex aspect-square items-center justify-center rounded-xl border border-dashed border-white/50 bg-[#17283b]/75 p-2 text-center text-sm font-semibold">
                    {item} placeholder
                  </div>
                ))}
              </div>
              <p className="mt-4 rounded-lg bg-[#0c1928]/90 px-4 py-3 text-sm font-bold tracking-wide">MARLOWBY</p>
            </div>
            <span className="absolute bottom-4 right-5 rounded-full border border-white/20 bg-[#081321]/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest">
              Product image placeholder
            </span>
          </div>
        </section>

        <section aria-label="Marlowby values" className="grid overflow-hidden rounded-2xl border border-white/10 bg-[#101f30] sm:grid-cols-3">
          {values.map(([mark, title, text]) => (
            <article key={title} className="flex gap-4 border-b border-white/10 p-5 last:border-0 sm:border-b-0 sm:border-r sm:last:border-0">
              <span aria-hidden="true" className="text-2xl text-[#ffad4d]">{mark}</span>
              <div><h2 className="font-semibold">{title}</h2><p className="mt-1 text-sm leading-6 text-[#aebaca]">{text}</p></div>
            </article>
          ))}
        </section>

        <section id="cities" className="scroll-mt-8 py-14">
          <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div><p className="text-sm font-bold uppercase tracking-[0.18em] text-[#ffad4d]">Pick a place to wander</p><h2 className="mt-2 text-3xl font-bold sm:text-4xl">Featured cities</h2></div>
            <Link href="/cities" className="text-sm font-semibold text-[#ffbd70] hover:text-white">Explore all cities <span aria-hidden="true">→</span></Link>
          </header>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cities.map(([name, detail, colors]) => (
              <article key={name} className="rounded-2xl border border-white/10 bg-[#101f30] p-3 transition hover:-translate-y-1 hover:border-[#f5a13b]/50">
                <CityPlaceholder name={name} colors={colors} />
                <div className="px-2 pb-2 pt-4"><h3 className="text-lg font-bold">{name} Box</h3><p className="mt-1 text-sm leading-6 text-[#aebaca]">{detail}</p></div>
              </article>
            ))}
          </div>
        </section>

        <section id="how-it-works" className="scroll-mt-8 py-10">
          <header className="mx-auto max-w-2xl text-center"><p className="text-sm font-bold uppercase tracking-[0.18em] text-[#ffad4d]">Three easy steps</p><h2 className="mt-2 text-3xl font-bold sm:text-4xl">A new city, made simple</h2></header>
          <ol className="mt-7 grid gap-4 md:grid-cols-3">
            {steps.map(([number, title, text]) => (
              <li key={number} className="rounded-2xl border border-white/10 bg-[#101f30] p-6">
                <span className="flex size-10 items-center justify-center rounded-full bg-[#f5a13b] font-bold text-[#1b1a17]">{number}</span>
                <h3 className="mt-5 text-xl font-bold">{title}</h3><p className="mt-2 leading-7 text-[#aebaca]">{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="inside" className="scroll-mt-8 py-14">
          <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#14263a] to-[#0d1928] p-6 sm:p-10">
            <header className="max-w-2xl"><p className="text-sm font-bold uppercase tracking-[0.18em] text-[#ffad4d]">A little of everything</p><h2 className="mt-2 text-3xl font-bold sm:text-4xl">What’s inside the box?</h2><p className="mt-3 leading-7 text-[#aebaca]">Every city has its own character. These are a few thoughtful details you might discover.</p></header>
            <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {contents.map(([title, text], index) => (
                <article key={title} className="rounded-xl border border-white/10 bg-[#0b1725]/70 p-5">
                  <span className="text-sm font-bold tracking-widest text-[#ffad4d]">0{index + 1}</span>
                  <h3 className="mt-4 font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-[#aebaca]">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="plans" className="scroll-mt-8 py-10">
          <header className="mx-auto max-w-2xl text-center"><p className="text-sm font-bold uppercase tracking-[0.18em] text-[#ffad4d]">Choose your pace</p><h2 className="mt-2 text-3xl font-bold sm:text-4xl">Subscription plans</h2><p className="mt-3 text-sm text-[#aebaca]">Demo pricing only; nothing here starts a subscription or takes payment.</p></header>
          <div className="mt-7 grid gap-4 lg:grid-cols-3">
            {plans.map(([name, price, description, features, featured]) => (
              <article key={name} className={`relative flex flex-col rounded-2xl border p-6 ${featured ? "border-[#f5a13b] bg-[#18283a]" : "border-white/10 bg-[#101f30]"}`}>
                {featured && <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[#f5a13b] px-3 py-1 text-xs font-bold uppercase text-[#1b1a17]">Most popular</span>}
                <h3 className="text-xl font-bold">{name}</h3><p className="mt-2 text-sm text-[#aebaca]">{description}</p>
                <p className="mt-6 text-4xl font-bold">{price}<span className="ml-1 text-sm font-normal text-[#aebaca]">/ month</span></p>
                <ul className="mt-6 flex-1 space-y-3 text-sm text-[#d3dbe5]">
                  {features.map((feature) => <li key={feature}><span aria-hidden="true" className="mr-2 text-[#ffad4d]">✓</span>{feature}</li>)}
                </ul>
                <Link href="/subscribe" className={`mt-7 block rounded-xl px-4 py-3 text-center text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffc078] ${featured ? "bg-[#f5a13b] text-[#1b1a17] hover:bg-[#ffc078]" : "border border-white/25 text-white hover:border-[#ffad4d] hover:bg-white/5"}`}>
                  Preview {name}
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="scroll-mt-8 grid items-center gap-7 py-14 md:grid-cols-2">
          <div role="img" aria-label="City landscape image placeholder" className="flex min-h-56 items-end rounded-[1.5rem] border border-white/10 bg-[radial-gradient(ellipse_at_25%_30%,rgba(245,161,59,0.4),transparent_30%),linear-gradient(135deg,#455a73,#192a41_60%,#111b2b)] p-5">
            <span className="rounded-lg border border-dashed border-white/40 bg-[#081321]/70 px-3 py-2 text-xs font-semibold uppercase tracking-widest">City landscape placeholder</span>
          </div>
          <div><p className="text-sm font-bold uppercase tracking-[0.18em] text-[#ffad4d]">Our mission</p><h2 className="mt-2 text-3xl font-bold sm:text-4xl">Closer to the places that make us curious.</h2><p className="mt-4 leading-7 text-[#bdc8d6]">Marlowby celebrates local character by introducing people to the makers, flavors, and culture that give every city its own story.</p></div>
        </section>

        <section className="py-10">
          <header className="mx-auto max-w-2xl text-center"><p className="text-sm font-bold uppercase tracking-[0.18em] text-[#ffad4d]">Kind words from our demo community</p><h2 className="mt-2 text-3xl font-bold sm:text-4xl">A little joy in every box</h2></header>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {reviews.map(([quote, name, detail]) => (
              <figure key={name} className="rounded-2xl border border-white/10 bg-[#101f30] p-6">
                <blockquote className="leading-7 text-[#e2e8f0]">{quote}</blockquote>
                <figcaption className="mt-5 border-t border-white/10 pt-4"><span className="block font-semibold">{name}</span><span className="mt-1 block text-sm text-[#aebaca]">{detail}</span></figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="my-10 rounded-[2rem] border border-[#f5a13b]/30 bg-gradient-to-br from-[#182a40] to-[#101a29] px-6 py-10 text-center sm:px-12">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#ffbd70]">Your next city is calling</p>
          <h2 className="mx-auto mt-3 max-w-3xl text-3xl font-bold sm:text-5xl">Ready to explore somewhere new?</h2>
          <p className="mx-auto mt-4 max-w-xl leading-7 text-[#bdc8d6]">Start with a city you love, or let us introduce you to one.</p>
          <Link href="#plans" className="mt-6 inline-flex rounded-xl bg-[#f5a13b] px-6 py-3 font-bold text-[#1b1a17] hover:bg-[#ffc078] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffc078]">Find your plan</Link>
        </section>
      </div>

      <footer className="border-t border-white/10 bg-[#060e18]">
        <div className="mx-auto grid max-w-7xl gap-7 px-5 py-8 sm:px-8 md:grid-cols-[1.5fr_1fr_1fr] lg:px-10">
          <div><Link href="/" className="text-xl font-bold text-white"><span className="text-[#ffad4d]">◇</span> Marlowby</Link><p className="mt-3 max-w-sm text-sm leading-6 text-[#aebaca]">Explore. Support. Discover. A demo concept for celebrating every city.</p></div>
          <div><h2 className="text-sm font-bold uppercase tracking-wider">Explore</h2><div className="mt-3 flex flex-col gap-2 text-sm text-[#aebaca]">{([["How it works", "/how-it-works"], ["Cities", "/cities"], ["What’s inside", "/whats-inside"]] as const).map(([label, href]) => <Link key={href} href={href} className="hover:text-[#ffbd70]">{label}</Link>)}</div></div>
          <div><h2 className="text-sm font-bold uppercase tracking-wider">Marlowby</h2><div className="mt-3 flex flex-col gap-2 text-sm text-[#aebaca]">{([["Plans", "/plans"], ["About", "/about"], ["Subscribe", "/subscribe"]] as const).map(([label, href]) => <Link key={href} href={href} className="hover:text-[#ffbd70]">{label}</Link>)}</div></div>
        </div>
        <p className="border-t border-white/10 px-5 py-4 text-center text-xs text-[#8493a5]">© 2025 Marlowby. Demo website concept.</p>
      </footer>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";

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
    text: "Explore the sample plans and pick the kind of city discovery that sounds right for you.",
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

export default function HowItWorks() {
  return (
    <div className="min-h-screen bg-[#081321] text-[#f4f6fb] md:-mx-[1.252vh]">
      <div className="animate-fade-in mx-auto max-w-7xl px-5 pb-16 pt-8 sm:px-8 lg:px-10">
        <section
          aria-labelledby="how-it-works-title"
          className="grid items-center gap-8 py-10 md:grid-cols-[1.1fr_0.9fr] md:py-16"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#ffad4d]">
              The Marlowby experience
            </p>
            <h1
              id="how-it-works-title"
              className="mt-3 text-4xl leading-tight font-bold tracking-tight sm:text-5xl"
            >
              A new city,
              <span className="block text-[#ffad4d]">one thoughtful box at a time.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-[#bdc8d6] sm:text-lg">
              Marlowby is a demo concept for discovering the local makers,
              flavors, and culture that give each city its own character.
            </p>
          </div>

          <div
            role="img"
            aria-label="Illustrated preview of a Marlowby city box"
            className="rounded-[2rem] border border-white/10 bg-[radial-gradient(ellipse_at_80%_15%,rgba(245,161,59,0.2),transparent_35%),linear-gradient(145deg,#172d46,#0d1a2a_65%,#241c25)] p-5 sm:p-7"
          >
            <div className="rounded-2xl border border-dashed border-white/30 bg-[#0b1725]/70 p-5 sm:p-7">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#ffbd70]">
                Inside a city box
              </p>
              <div className="mt-5 grid grid-cols-2 gap-3">
                {["Local flavor", "Made nearby", "City stories", "New favorites"].map((item) => (
                  <span
                    key={item}
                    className="rounded-xl border border-white/10 bg-white/5 px-3 py-4 text-center text-sm font-semibold text-[#e2e8f0]"
                  >
                    {item}
                  </span>
                ))}
              </div>
              <p className="mt-5 text-xs text-[#99a8ba]">Illustration placeholder</p>
            </div>
          </div>
        </section>

        <section aria-labelledby="steps-title" className="py-10">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#ffad4d]">
              Three simple steps
            </p>
            <h2 id="steps-title" className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              How it works
            </h2>
          </div>
          <ol className="mt-7 grid gap-4 md:grid-cols-3">
            {steps.map((step) => (
              <li
                key={step.number}
                className="rounded-2xl border border-white/10 bg-[#101f30] p-6"
              >
                <span className="flex size-10 items-center justify-center rounded-full bg-[#f5a13b] font-bold text-[#1b1a17]">
                  {step.number}
                </span>
                <h3 className="mt-5 text-xl font-bold">{step.title}</h3>
                <p className="mt-2 leading-7 text-[#aebaca]">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="my-10 rounded-[2rem] border border-[#f5a13b]/30 bg-gradient-to-br from-[#182a40] to-[#101a29] px-6 py-10 text-center sm:px-10">
          <h2 className="text-2xl font-bold sm:text-3xl">Curious about the cities?</h2>
          <p className="mx-auto mt-3 max-w-xl leading-7 text-[#bdc8d6]">
            Browse the featured destinations or see the sample plans behind this demo.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/cities"
              className="rounded-xl bg-[#f5a13b] px-5 py-3 font-bold text-[#1b1a17] transition hover:bg-[#ffc078] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffc078]"
            >
              Browse cities
            </Link>
            <Link
              href="/plans"
              className="rounded-xl border border-white/20 px-5 py-3 font-semibold text-white transition hover:border-[#ffad4d] hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffc078]"
            >
              View sample plans
            </Link>
          </div>
          <p className="mt-4 text-xs text-[#99a8ba]">
            Demo links only; no subscription or payment is started.
          </p>
        </section>
      </div>
    </div>
  );
}

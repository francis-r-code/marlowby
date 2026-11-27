import type { Metadata } from "next";
import Link from "next/link";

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
    number: "01",
    title: "Local snacks",
    description: "Regional treats and flavors selected to give you a taste of the place.",
    label: "Snack photo placeholder",
    colors: "from-[#8f4c38] to-[#302538]",
  },
  {
    number: "02",
    title: "Artisan goods",
    description: "Handmade items and small-batch finds from independent creators.",
    label: "Maker goods photo placeholder",
    colors: "from-[#9a6b45] to-[#283449]",
  },
  {
    number: "03",
    title: "City keepsakes",
    description: "Useful little reminders that capture the spirit of somewhere new.",
    label: "Keepsake photo placeholder",
    colors: "from-[#557b84] to-[#25314a]",
  },
  {
    number: "04",
    title: "Culture guides",
    description: "Stories, tips, and local inspiration for your next city adventure.",
    label: "City guide photo placeholder",
    colors: "from-[#826483] to-[#253047]",
  },
];

export default function WhatsInside() {
  return (
    <div className="min-h-screen bg-[#081321] text-[#f4f6fb] md:-mx-[1.252vh]">
      <div className="animate-fade-in mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <header className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#ffad4d]">
            A city, thoughtfully gathered
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            What could be inside?
          </h1>
          <p className="mt-5 text-base leading-7 text-[#bdc8d6] sm:text-lg">
            Every Marlowby box is imagined as a small introduction to a place:
            its independent makers, regional flavors, and stories. Here are a
            few kinds of discoveries a sample box might hold.
          </p>
        </header>

        <section aria-label="Sample box contents" className="mt-10 grid gap-5 sm:grid-cols-2">
          {contents.map((item) => (
            <article
              key={item.number}
              className="grid overflow-hidden rounded-2xl border border-white/10 bg-[#101f30] sm:grid-cols-[0.85fr_1.15fr]"
            >
              <div
                role="img"
                aria-label={item.label}
                className={`flex min-h-44 items-end bg-gradient-to-br p-4 ${item.colors}`}
              >
                <span className="rounded-lg border border-dashed border-white/40 bg-[#081321]/65 px-3 py-2 text-xs font-semibold text-white">
                  {item.label}
                </span>
              </div>
              <div className="p-5 sm:p-6">
                <span className="text-sm font-bold tracking-widest text-[#ffad4d]">
                  {item.number}
                </span>
                <h2 className="mt-3 text-xl font-bold">{item.title}</h2>
                <p className="mt-2 text-sm leading-6 text-[#aebaca]">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </section>

        <aside className="mt-8 rounded-2xl border border-white/10 bg-[#101f30] p-5 sm:p-6">
          <h2 className="font-bold">Curated for the city, shown here as a concept</h2>
          <p className="mt-2 text-sm leading-6 text-[#aebaca]">
            These are illustrative categories, not a promise of specific
            products or a currently available box. The examples can change to
            reflect each city and its local community.
          </p>
        </aside>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/cities"
            className="rounded-xl bg-[#f5a13b] px-5 py-3 font-bold text-[#1b1a17] transition hover:bg-[#ffc078] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffc078]"
          >
            Explore sample cities
          </Link>
          <Link
            href="/how-it-works"
            className="rounded-xl border border-white/20 px-5 py-3 font-semibold text-white transition hover:border-[#ffad4d] hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffc078]"
          >
            How it works
          </Link>
        </div>
      </div>
    </div>
  );
}

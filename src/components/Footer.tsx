import Link from "next/link";

const sections = [
  {
    title: "Explore",
    links: [["How it works", "/how-it-works"], ["Cities", "/cities"], ["What’s inside", "/whats-inside"]],
  },
  {
    title: "Marlowby",
    links: [["Plans", "/plans"], ["About", "/about"], ["Subscribe", "/subscribe"]],
  },
] as const;

export default function Footer() {
  return (
    <footer className="border-t border-rule bg-card">
      <div className="mx-auto grid max-w-7xl gap-7 px-5 py-8 sm:px-8 md:grid-cols-[1.5fr_1fr_1fr] lg:px-10">
        <div>
          <Link href="/" className="text-xl font-bold text-ink">Marlowby</Link>
          <p className="mt-3 max-w-sm text-sm leading-6 text-copy-muted">
            Explore local makers, flavors, and stories from every city.
          </p>
        </div>
        {sections.map(({ title, links }) => (
          <nav key={title} aria-label={title}>
            <h2 className="text-sm font-bold uppercase tracking-wider">{title}</h2>
            <div className="mt-3 flex flex-col gap-2 text-sm text-copy-muted">
              {links.map(([label, href]) => (
                <Link key={href} href={href} className="hover:text-terracotta">
                  {label}
                </Link>
              ))}
            </div>
          </nav>
        ))}
      </div>
      <p className="border-t border-rule px-5 py-4 text-center text-xs text-copy-muted">
        © 2026 Marlowby - Built for Business Professionals of America.
      </p>
    </footer>
  );
}

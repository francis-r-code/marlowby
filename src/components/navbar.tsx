import Link from "next/link";

export default function Navbar() {
  const navLinks = [
    { href: "/how-it-works", label: "How It Works" },
    { href: "/cities", label: "Cities" },
    { href: "/whats-inside", label: "What's Inside" },
    { href: "/plans", label: "Plans" },
    { href: "/about", label: "About" },
    { href: "/subscribe", label: "Subscribe" },
  ];

  return (
    <nav
      aria-label="Main navigation"
      className="animate-fade-in hidden bg-paper px-4 pt-3 md:block"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 rounded-xl border border-rule bg-card px-3 sm:px-5 lg:px-6">
        <Link
          href="/"
          aria-label="Marlowby home"
          className="flex shrink-0 items-center gap-2 text-ink"
        >
          <span aria-hidden="true" className="flex size-10 items-center justify-center rounded border border-dashed border-terracotta text-[9px] font-bold uppercase tracking-wider text-terracotta">Logo</span>
          <span className="text-lg font-bold lg:text-xl">Marlowby</span>
        </Link>

        <div className="flex items-center gap-0.5 lg:gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-lg px-2 py-2 text-center text-xs font-medium no-underline transition lg:px-3 lg:text-sm ${
                link.href === "/subscribe"
                  ? "ml-1 bg-terracotta font-bold text-white hover:bg-terracotta-dark"
                  : "text-copy-muted hover:bg-wash hover:text-ink"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}

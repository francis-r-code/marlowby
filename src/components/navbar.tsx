import Link from "next/link";
import Image from "next/image";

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
      className="animate-fade-in -mx-[1.252vh] -mt-[1.252vh] hidden bg-[#081321] px-4 pt-3 md:block"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#0d1a2a]/95 px-3 shadow-lg shadow-black/20 backdrop-blur-md sm:px-5 lg:px-6">
        <Link
          href="/"
          aria-label="Marlowby home"
          className="flex shrink-0 items-center gap-2 text-white focus-visible:rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffbd70]"
        >
          <Image
            src="/Media/FrightTitleIcon.webp"
            alt=""
            width={40}
            height={40}
            className="size-10 object-contain"
          />
          <span className="text-lg font-bold tracking-tight lg:text-xl">Marlowby</span>
        </Link>

        <div className="flex items-center gap-0.5 lg:gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-lg px-2 py-2 text-center text-xs font-medium no-underline transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffbd70] lg:px-3 lg:text-sm ${
                link.href === "/subscribe"
                  ? "ml-1 bg-[#f5a13b] font-bold text-[#1b1a17] hover:bg-[#ffc078]"
                  : "text-[#d7e0eb] hover:bg-white/10 hover:text-white"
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

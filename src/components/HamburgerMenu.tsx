"use client";

import { useState } from "react";
import Link from "next/link";

const menuItems = [
  { href: "/", label: "Home" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/cities", label: "Cities" },
  { href: "/whats-inside", label: "What's Inside" },
  { href: "/plans", label: "Plans" },
  { href: "/about", label: "About" },
  { href: "/subscribe", label: "Subscribe" },
];

export default function HamburgerMenu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav aria-label="Mobile navigation" className="fixed left-3 top-3 z-[2000] md:hidden">
      <button
        type="button"
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        onClick={() => setIsOpen((open) => !open)}
        className="flex size-12 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl border border-rule bg-card text-ink shadow-lg transition hover:border-terracotta"
      >
        <span
          aria-hidden="true"
          className={`h-0.5 w-6 rounded-full bg-ink transition-transform ${isOpen ? "translate-y-2 rotate-45" : ""}`}
        />
        <span
          aria-hidden="true"
          className={`h-0.5 w-6 rounded-full bg-ink transition-opacity ${isOpen ? "opacity-0" : ""}`}
        />
        <span
          aria-hidden="true"
          className={`h-0.5 w-6 rounded-full bg-ink transition-transform ${isOpen ? "-translate-y-2 -rotate-45" : ""}`}
        />
      </button>

      <ul
        id="mobile-navigation"
        hidden={!isOpen}
        className="absolute left-0 top-[calc(100%+0.75rem)] m-0 w-72 list-none rounded-2xl border border-rule bg-card p-2 shadow-xl"
      >
        <li className="flex items-center gap-3 border-b border-rule px-3 py-3">
          <span aria-hidden="true" className="flex size-9 items-center justify-center rounded border border-dashed border-terracotta text-[9px] font-bold uppercase tracking-wider text-terracotta">Logo</span>
          <span className="font-bold text-ink">Marlowby</span>
        </li>
        {menuItems.map(({ href, label }) => (
          <li key={href}>
            <Link
              href={href}
              onClick={() => setIsOpen(false)}
              className={`block rounded-lg px-3 py-3 text-sm font-medium no-underline transition ${
                href === "/subscribe"
                  ? "mt-1 bg-terracotta font-bold text-white hover:bg-terracotta-dark"
                  : "text-copy-muted hover:bg-wash hover:text-ink"
              }`}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

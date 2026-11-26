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
        className="flex size-12 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-[#0d1a2a] shadow-lg shadow-black/30 transition hover:border-[#f5a13b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffbd70]"
      >
        <span
          aria-hidden="true"
          className={`h-0.5 w-6 rounded-full bg-white transition-transform ${isOpen ? "translate-y-2 rotate-45" : ""}`}
        />
        <span
          aria-hidden="true"
          className={`h-0.5 w-6 rounded-full bg-white transition-opacity ${isOpen ? "opacity-0" : ""}`}
        />
        <span
          aria-hidden="true"
          className={`h-0.5 w-6 rounded-full bg-white transition-transform ${isOpen ? "-translate-y-2 -rotate-45" : ""}`}
        />
      </button>

      <ul
        id="mobile-navigation"
        hidden={!isOpen}
        className="absolute left-0 top-[calc(100%+0.75rem)] m-0 w-72 list-none rounded-2xl border border-white/10 bg-[#0d1a2a] p-2 shadow-xl shadow-black/40"
      >
        <li className="border-b border-white/10 px-3 py-3">
          <span className="block font-bold tracking-tight text-white">Marlowby</span>
          <span className="mt-1 block text-xs text-[#aebaca]">Explore. Support. Discover.</span>
        </li>
        {menuItems.map(({ href, label }) => (
          <li key={href}>
            <Link
              href={href}
              onClick={() => setIsOpen(false)}
              className={`block rounded-lg px-3 py-3 text-sm font-medium no-underline transition focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#ffbd70] ${
                href === "/subscribe"
                  ? "mt-1 bg-[#f5a13b] font-bold text-[#1b1a17] hover:bg-[#ffc078]"
                  : "text-[#d7e0eb] hover:bg-white/10 hover:text-white"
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

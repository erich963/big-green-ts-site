"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import CartLink from "@/components/store/CartLink";

const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/event-merch", label: "Events" },
  { href: "/store", label: "Store" },
  { href: "/richmond-va", label: "Richmond, VA" },
  { href: "/about", label: "About" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="print:hidden bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16 md:h-24">
        {/* Logo */}
        <Link href="/" className="flex items-center shrink-0">
          <Image
            src="/logo-header.png"
            alt="Big Green T's"
            width={674}
            height={276}
            className="h-12 md:h-[4.25rem] w-auto"
            priority
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-gray-700 hover:text-[#00693e] text-sm font-medium transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <CartLink />
          <Link href="/quote-request" className="btn-primary text-sm py-2 px-4">
            Request a Quote
          </Link>
        </nav>

        {/* Mobile: cart + hamburger */}
        <div className="md:hidden flex items-center gap-1">
          <CartLink onClick={() => setMenuOpen(false)} />
          <button
            className="p-2 text-gray-600"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-gray-700 hover:text-[#00693e] font-medium"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/quote-request"
            className="btn-primary text-center"
            onClick={() => setMenuOpen(false)}
          >
            Request a Quote
          </Link>
        </div>
      )}
    </header>
  );
}

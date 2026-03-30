"use client";

import { useState } from "react";
import Link from "next/link";
import { Bag, List, X } from "@phosphor-icons/react";
import { useCart } from "@/context/CartContext";
import Container from "./ui/Container";

export default function Navbar() {
  const { dispatch, cartCount } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { href: "/products", label: "Shop" },
  ];

  return (
    <nav className="bg-cream/80 backdrop-blur-md border-b border-black/5 sticky top-0 z-50">
      <Container>
        <div className="flex items-center justify-between h-14">
          {/* Mobile menu */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-1 cursor-pointer"
          >
            {mobileOpen ? <X size={22} weight="bold" /> : <List size={22} weight="bold" />}
          </button>

          {/* Desktop nav left */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-heading text-xs font-bold uppercase tracking-[0.15em] text-muted-gray hover:text-black transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Center logo */}
          <Link href="/" className="absolute left-1/2 -translate-x-1/2 flex items-center">
            <img
              src="/logo-zoomies-horizontal.webp"
              alt="Zoomies"
              className="h-8 sm:h-9 object-contain"
            />
          </Link>

          {/* Right: Cart */}
          <button
            onClick={() => dispatch({ type: "TOGGLE_DRAWER" })}
            className="relative p-1 cursor-pointer"
          >
            <Bag size={22} weight="bold" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-forest text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>

        {/* Mobile nav */}
        {mobileOpen && (
          <div className="md:hidden border-t border-black/5 py-4 space-y-3">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block font-heading text-sm font-bold uppercase tracking-[0.15em] text-muted-gray hover:text-black"
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </Container>
    </nav>
  );
}

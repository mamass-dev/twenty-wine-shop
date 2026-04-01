"use client";

import Link from "next/link";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { useCart } from "@/context/cart";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "Club" },
];

export function Header() {
  const { itemCount, openCart } = useCart();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      scrolled ? "bg-tw-black/95 backdrop-blur-md shadow-[0_1px_0_rgba(255,255,255,0.06)]" : "bg-transparent"
    )}>
      <div className="tw-container flex items-center justify-between" style={{ height: 64 }}>
        {/* Left nav */}
        <nav className="hidden sm:flex items-center gap-8">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="label-md text-tw-400 hover:text-tw-white transition-colors">{l.label}</Link>
          ))}
        </nav>
        <button className="sm:hidden text-tw-white" onClick={() => setOpen(!open)}>
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>

        {/* Center logo */}
        <Link href="/" className="absolute left-1/2 -translate-x-1/2 hover:opacity-80 transition-opacity">
          <img src="/logos/twenty-wine-blanc.svg" alt="Twenty Wine" className="h-7 sm:h-8 w-auto" />
        </Link>

        {/* Right */}
        <button onClick={openCart} className="relative text-tw-400 hover:text-tw-white transition-colors cursor-pointer" aria-label="Cart">
          <ShoppingBag size={18} strokeWidth={1.5} />
          {itemCount > 0 && (
            <span className="absolute -top-1.5 -right-2 bg-tw-wine text-white text-[8px] font-bold w-4 h-4 rounded-full flex items-center justify-center">{itemCount}</span>
          )}
        </button>
      </div>

      {open && (
        <div className="sm:hidden border-t border-tw-700 bg-tw-black/95 backdrop-blur-md">
          <nav className="tw-container py-4 space-y-3">
            {navLinks.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="block label-md text-tw-400 hover:text-tw-white">{l.label}</Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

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
      scrolled ? "bg-white shadow-[0_1px_0_#E0E3E6]" : "bg-white/80 backdrop-blur-md"
    )}>
      <div className="tw-container flex items-center justify-between" style={{ height: 64 }}>
        {/* Left nav */}
        <nav className="hidden sm:flex items-center gap-8">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="label-md text-tw-500 hover:text-tw-navy transition-colors">{l.label}</Link>
          ))}
        </nav>
        <button className="sm:hidden text-tw-navy" onClick={() => setOpen(!open)}>
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>

        {/* Center logo — serif */}
        <Link href="/" className="absolute left-1/2 -translate-x-1/2 font-serif text-[18px] sm:text-[20px] font-light tracking-[0.02em] text-tw-navy hover:text-tw-wine transition-colors">
          Twenty Wine
        </Link>

        {/* Right */}
        <button onClick={openCart} className="relative text-tw-500 hover:text-tw-navy transition-colors cursor-pointer" aria-label="Cart">
          <ShoppingBag size={18} strokeWidth={1.5} />
          {itemCount > 0 && (
            <span className="absolute -top-1.5 -right-2 bg-tw-wine text-white text-[8px] font-bold w-4 h-4 rounded-full flex items-center justify-center">{itemCount}</span>
          )}
        </button>
      </div>

      {open && (
        <div className="sm:hidden border-t border-tw-200 bg-white">
          <nav className="tw-container py-4 space-y-3">
            {navLinks.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="block label-md text-tw-500 hover:text-tw-navy">{l.label}</Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

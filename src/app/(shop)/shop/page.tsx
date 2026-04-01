"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/types";
import { formatPrice, cn } from "@/lib/utils";

const categories = [
  { key: "all", label: "All" },
  { key: "merch", label: "Merch" },
  { key: "running", label: "Running" },
  { key: "accessories", label: "Accessories" },
];

const products: (Product & { placeholder: string })[] = [
  { id: "1", name: "Tee Echo of Motion", slug: "tee-echo-of-motion", description: "", price: 3500, compare_at_price: null, category: "merch", images: [], featured: true, active: true, created_at: "", placeholder: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80" },
  { id: "2", name: "Casquette TW", slug: "casquette-tw-running", description: "", price: 2800, compare_at_price: null, category: "merch", images: [], featured: true, active: true, created_at: "", placeholder: "https://images.unsplash.com/photo-1556306535-0f09a537f0a3?w=600&q=80" },
  { id: "3", name: "Flask 500ml", slug: "flask-running-500ml", description: "", price: 1500, compare_at_price: null, category: "running", images: [], featured: true, active: true, created_at: "", placeholder: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&q=80" },
  { id: "4", name: "Hoodie Wine Club", slug: "hoodie-wine-club", description: "", price: 6500, compare_at_price: null, category: "merch", images: [], featured: true, active: true, created_at: "", placeholder: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&q=80" },
  { id: "5", name: "Tote Bag BPM", slug: "tote-bag-bpm", description: "", price: 1800, compare_at_price: null, category: "accessories", images: [], featured: false, active: true, created_at: "", placeholder: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=600&q=80" },
  { id: "6", name: "Chaussettes Morning Run", slug: "chaussettes-morning-run", description: "", price: 2200, compare_at_price: null, category: "running", images: [], featured: false, active: true, created_at: "", placeholder: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=600&q=80" },
];

export default function ShopPage() {
  const [active, setActive] = useState("all");
  const filtered = active === "all" ? products : products.filter((p) => p.category === active);

  return (
    <div style={{ paddingTop: 140 }}>
      {/* Title block */}
      <div className="text-center mb-10">
        <p className="label text-tw-wine mb-3">Shop All Styles</p>
        <h1 className="heading-lg text-[clamp(2rem,4vw,3.5rem)] text-tw-navy">Collection</h1>
      </div>

      <div className="tw-container">
        {/* Filters */}
        <div className="flex items-center justify-between border-y border-tw-200 py-3 mb-10">
          <div className="flex items-center gap-6 overflow-x-auto">
            {categories.map((c) => (
              <button key={c.key} onClick={() => setActive(c.key)}
                className={cn("label transition-colors cursor-pointer whitespace-nowrap",
                  active === c.key ? "text-tw-navy" : "text-tw-300 hover:text-tw-500")}>
                {c.label}
              </button>
            ))}
          </div>
          <p className="label text-tw-wine shrink-0">{filtered.length} Results</p>
        </div>

        {/* Grid — 3 columns like Tracksmith */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-6 sm:gap-x-10 gap-y-10 sm:gap-y-14 pb-20">
          {filtered.map((p) => (
            <Link key={p.id} href={`/shop/${p.slug}`} className="card-hover block text-center">
              <div className="relative aspect-[3/4] bg-tw-50 overflow-hidden mb-4">
                <Image src={p.placeholder} alt={p.name} fill className="object-cover" sizes="(max-width: 768px) 50vw, 33vw" />
              </div>
              <h3 className="font-serif text-[17px] font-light text-tw-navy">{p.name}</h3>
              <p className="font-serif text-[15px] text-tw-500 mt-1">{formatPrice(p.price)}</p>
              <p className="label text-tw-wine mt-2 border-b border-tw-wine-faded hover:border-tw-wine inline-block pb-0.5 cursor-pointer">Quick Buy</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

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
  { id: "1", name: "Hoodie Echo of Motion", slug: "hoodie-echo-of-motion", description: "", price: 6500, compare_at_price: null, category: "merch", images: [], featured: true, active: true, created_at: "", placeholder: "/products/hoodie-echo-of-motion-back.png" },
  { id: "2", name: "Casquette TW BPM", slug: "casquette-tw-bpm", description: "", price: 2800, compare_at_price: null, category: "merch", images: [], featured: true, active: true, created_at: "", placeholder: "/products/casquette-twenty-wine-bpm.png" },
  { id: "3", name: "Tee Twentywine Épingle", slug: "tee-twentywine-epingle", description: "", price: 3500, compare_at_price: null, category: "merch", images: [], featured: true, active: true, created_at: "", placeholder: "/products/tee-twentywine-epingle.png" },
  { id: "4", name: "Short Running TW", slug: "short-running-tw", description: "", price: 4200, compare_at_price: null, category: "running", images: [], featured: true, active: true, created_at: "", placeholder: "/products/short-running-tw.png" },
  { id: "5", name: "T-shirt ML TW", slug: "tshirt-manches-longues-tw", description: "", price: 4000, compare_at_price: null, category: "running", images: [], featured: false, active: true, created_at: "", placeholder: "/products/tshirt-manches-longues-tw.png" },
  { id: "6", name: "Flask TW BPM", slug: "flask-tw-bpm", description: "", price: 1500, compare_at_price: null, category: "accessories", images: [], featured: false, active: true, created_at: "", placeholder: "/products/flask-tw-bpm.png" },
];

export default function ShopPage() {
  const [active, setActive] = useState("all");
  const filtered = active === "all" ? products : products.filter((p) => p.category === active);

  return (
    <div style={{ paddingTop: 140 }}>
      {/* Title block */}
      <div className="text-center mb-10">
        <p className="label text-tw-wine mb-3">Shop All Styles</p>
        <h1 className="heading-lg text-[clamp(2rem,4vw,3.5rem)] text-tw-100">Collection</h1>
      </div>

      <div className="tw-container">
        {/* Filters */}
        <div className="flex items-center justify-between border-y border-tw-700 py-3 mb-10">
          <div className="flex items-center gap-6 overflow-x-auto">
            {categories.map((c) => (
              <button key={c.key} onClick={() => setActive(c.key)}
                className={cn("label transition-colors cursor-pointer whitespace-nowrap",
                  active === c.key ? "text-tw-100" : "text-tw-500 hover:text-tw-300")}>
                {c.label}
              </button>
            ))}
          </div>
          <p className="label text-tw-wine shrink-0">{filtered.length} Results</p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-6 sm:gap-x-10 gap-y-10 sm:gap-y-14 pb-20">
          {filtered.map((p) => (
            <Link key={p.id} href={`/shop/${p.slug}`} className="card-hover block text-center">
              <div className="relative aspect-[3/4] bg-tw-card overflow-hidden mb-4">
                <Image src={p.placeholder} alt={p.name} fill className="object-cover" sizes="(max-width: 768px) 50vw, 33vw" />
              </div>
              <h3 className="font-serif text-[17px] font-light text-tw-100">{p.name}</h3>
              <p className="font-serif text-[15px] text-tw-400 mt-1">{formatPrice(p.price)}</p>
              <p className="label text-tw-wine mt-2 border-b border-tw-wine-faded hover:border-tw-wine inline-block pb-0.5 cursor-pointer">Quick Buy</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

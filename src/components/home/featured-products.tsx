"use client";

import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/types";
import { formatPrice } from "@/lib/utils";

const products: (Product & { placeholder: string })[] = [
  { id: "1", name: "Hoodie Echo of Motion", slug: "hoodie-echo-of-motion", description: "", price: 6500, compare_at_price: null, category: "merch", images: [], featured: true, active: true, created_at: "", placeholder: "/products/hoodie-echo-of-motion-back.png" },
  { id: "2", name: "Casquette TW BPM", slug: "casquette-tw-bpm", description: "", price: 2800, compare_at_price: null, category: "merch", images: [], featured: true, active: true, created_at: "", placeholder: "/products/casquette-twenty-wine-bpm.png" },
  { id: "3", name: "Tee Twentywine Épingle", slug: "tee-twentywine-epingle", description: "", price: 3500, compare_at_price: null, category: "merch", images: [], featured: true, active: true, created_at: "", placeholder: "/products/tee-twentywine-epingle.png" },
  { id: "4", name: "Short Running TW", slug: "short-running-tw", description: "", price: 4200, compare_at_price: null, category: "running", images: [], featured: true, active: true, created_at: "", placeholder: "/products/short-running-tw.png" },
];

export function FeaturedProducts() {
  return (
    <section className="section-gap">
      <div className="tw-container">
        {/* Section label */}
        <div className="flex items-center justify-between mb-10">
          <p className="label text-tw-wine">Just Added</p>
          <Link href="/shop" className="label text-tw-wine border-b border-tw-wine-faded hover:border-tw-wine transition-colors pb-0.5">
            View All
          </Link>
        </div>

        {/* Product grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-8">
          {products.map((p) => (
            <Link key={p.id} href={`/shop/${p.slug}`} className="card-hover group block text-center">
              <div className="relative aspect-[3/4] bg-tw-card overflow-hidden mb-4">
                <Image src={p.placeholder} alt={p.name} fill className="object-cover" sizes="(max-width: 768px) 50vw, 25vw" />
              </div>
              <h3 className="font-serif text-[17px] font-light text-tw-100">{p.name}</h3>
              <p className="font-serif text-[15px] text-tw-400 mt-1">{formatPrice(p.price)}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

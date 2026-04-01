"use client";

import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/types";
import { formatPrice } from "@/lib/utils";

const products: (Product & { placeholder: string })[] = [
  { id: "1", name: "Tee Echo of Motion", slug: "tee-echo-of-motion", description: "", price: 3500, compare_at_price: null, category: "merch", images: [], featured: true, active: true, created_at: "", placeholder: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80" },
  { id: "2", name: "Casquette TW", slug: "casquette-tw-running", description: "", price: 2800, compare_at_price: null, category: "merch", images: [], featured: true, active: true, created_at: "", placeholder: "https://images.unsplash.com/photo-1556306535-0f09a537f0a3?w=600&q=80" },
  { id: "3", name: "Flask 500ml", slug: "flask-running-500ml", description: "", price: 1500, compare_at_price: null, category: "running", images: [], featured: true, active: true, created_at: "", placeholder: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&q=80" },
  { id: "4", name: "Hoodie Wine Club", slug: "hoodie-wine-club", description: "", price: 6500, compare_at_price: null, category: "merch", images: [], featured: true, active: true, created_at: "", placeholder: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&q=80" },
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
              <div className="relative aspect-[3/4] bg-tw-50 overflow-hidden mb-4">
                <Image src={p.placeholder} alt={p.name} fill className="object-cover" sizes="(max-width: 768px) 50vw, 25vw" />
              </div>
              <h3 className="font-serif text-[17px] font-light text-tw-navy">{p.name}</h3>
              <p className="font-serif text-[15px] text-tw-500 mt-1">{formatPrice(p.price)}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

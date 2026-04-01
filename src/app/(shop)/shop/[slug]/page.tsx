"use client";

import { useState } from "react";
import Image from "next/image";
import { useCart } from "@/context/cart";
import { formatPrice, cn } from "@/lib/utils";
import type { Product, ProductVariant } from "@/types";
import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";

const demoProduct: Product = {
  id: "1", name: "Hoodie Echo of Motion", slug: "hoodie-echo-of-motion",
  description: "Hoodie oversize en coton bio 400g. Coupe ample, capuche doublée. Impression sérigraphie \"Echo of Motion\" au dos, logo TW brodé devant. Fabriqué au Portugal.",
  price: 6500, compare_at_price: 7500, category: "merch", images: ["/products/hoodie-echo-of-motion-back.png", "/products/hoodie-echo-of-motion-front.png"], featured: true, active: true, created_at: "",
};

const demoVariants: ProductVariant[] = [
  { id: "v1", product_id: "1", name: "S / Noir", size: "S", color: "Noir", stock: 10, sku: "HOOD-EOM-S-BLK" },
  { id: "v2", product_id: "1", name: "M / Noir", size: "M", color: "Noir", stock: 15, sku: "HOOD-EOM-M-BLK" },
  { id: "v3", product_id: "1", name: "L / Noir", size: "L", color: "Noir", stock: 8, sku: "HOOD-EOM-L-BLK" },
  { id: "v4", product_id: "1", name: "XL / Noir", size: "XL", color: "Noir", stock: 5, sku: "HOOD-EOM-XL-BLK" },
];

export default function ProductPage() {
  const { addItem } = useCart();
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(demoVariants[1]);
  const [selectedImage, setSelectedImage] = useState(0);
  const [added, setAdded] = useState(false);
  const product = demoProduct;
  const sizes = [...new Set(demoVariants.map((v) => v.size).filter(Boolean))];

  const handleAddToCart = () => {
    addItem(product, selectedVariant);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div style={{ paddingTop: 100 }}>
      <div className="tw-container pb-20">
        <Link href="/shop" className="label text-tw-400 hover:text-tw-100 transition-colors inline-flex items-center gap-1.5 mb-10 group">
          <ArrowLeft size={12} className="group-hover:-translate-x-0.5 transition-transform" /> Back
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Images */}
          <div>
            <div className="relative aspect-[3/4] bg-tw-card overflow-hidden">
              <Image src={product.images[selectedImage]} alt={product.name} fill className="object-cover" priority />
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-3 mt-3">
                {product.images.map((img, i) => (
                  <button key={i} onClick={() => setSelectedImage(i)}
                    className={cn("relative w-20 h-24 bg-tw-card overflow-hidden cursor-pointer border-2 transition-colors",
                      selectedImage === i ? "border-tw-wine" : "border-transparent hover:border-tw-700")}>
                    <Image src={img} alt={`${product.name} ${i + 1}`} fill className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="lg:py-10">
            <p className="label text-tw-wine mb-3">{product.category}</p>
            <h1 className="heading-md text-[28px] sm:text-[32px] text-tw-100">{product.name}</h1>

            <div className="flex items-baseline gap-3 mt-4">
              <span className="font-serif text-[18px] text-tw-100">{formatPrice(product.price)}</span>
              {product.compare_at_price && <span className="font-serif text-[15px] text-tw-500 line-through">{formatPrice(product.compare_at_price)}</span>}
            </div>

            <p className="font-serif text-[15px] font-light text-tw-400 leading-relaxed mt-6">{product.description}</p>

            {/* Sizes */}
            <div className="mt-10">
              <p className="label text-tw-400 mb-3">Size — {selectedVariant.size}</p>
              <div className="flex gap-2">
                {sizes.map((size) => {
                  const variant = demoVariants.find((v) => v.size === size);
                  const isSelected = selectedVariant.size === size;
                  const outOfStock = variant?.stock === 0;
                  return (
                    <button key={size} onClick={() => variant && setSelectedVariant(variant)} disabled={outOfStock}
                      className={cn("w-12 h-12 text-[13px] font-serif border transition-colors cursor-pointer",
                        isSelected ? "border-tw-wine bg-tw-wine text-white" : "border-tw-700 text-tw-300 hover:border-tw-400",
                        outOfStock && "opacity-20 cursor-not-allowed line-through")}>
                      {size}
                    </button>
                  );
                })}
              </div>
              {selectedVariant.stock > 0 && selectedVariant.stock <= 5 && (
                <p className="label text-tw-wine mt-2">Only {selectedVariant.stock} left</p>
              )}
            </div>

            {/* Add to cart */}
            <button onClick={handleAddToCart} disabled={selectedVariant.stock === 0}
              className={cn("label-md mt-10 w-full h-12 inline-flex items-center justify-center gap-2 transition-all cursor-pointer",
                added ? "bg-green-800 text-white" : "bg-tw-wine text-white hover:bg-tw-wine-light",
                selectedVariant.stock === 0 && "opacity-30 cursor-not-allowed")}>
              {added ? (<><Check size={14} /> Added to Cart</>) : selectedVariant.stock === 0 ? "Out of Stock" : "Add to Cart"}
            </button>

            {/* Info */}
            <div className="mt-10 pt-8 border-t border-tw-700 space-y-2.5">
              {["Livraison France : 4,90\u20AC (offerte dès 60\u20AC)", "Retours gratuits sous 14 jours", "Paiement sécurisé via Stripe"].map((info) => (
                <p key={info} className="font-serif text-[13px] text-tw-500">{info}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

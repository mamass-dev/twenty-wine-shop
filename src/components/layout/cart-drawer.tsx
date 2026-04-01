"use client";

import { X, Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "@/context/cart";
import { formatPrice, cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useEffect } from "react";

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, subtotal } = useCart();

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const handleCheckout = async () => {
    const res = await fetch("/api/checkout", { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items: items.map((i) => ({ product_id: i.product.id, variant_id: i.variant.id, quantity: i.quantity })) }),
    });
    const { url } = await res.json();
    if (url) window.location.href = url;
  };

  return (
    <>
      <div className={cn("fixed inset-0 z-50 bg-black/60 transition-opacity duration-300", isOpen ? "opacity-100" : "opacity-0 pointer-events-none")} onClick={closeCart} />
      <aside className={cn("fixed top-0 right-0 z-50 h-dvh w-full max-w-[400px] bg-tw-dark flex flex-col transition-transform duration-300 ease-out shadow-2xl border-l border-tw-700", isOpen ? "translate-x-0" : "translate-x-full")}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-tw-700">
          <span className="text-[12px] uppercase tracking-[0.1em] font-medium text-tw-200">Cart</span>
          <button onClick={closeCart} className="text-tw-400 hover:text-tw-white cursor-pointer"><X size={16} /></button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {items.length === 0 ? (
            <p className="text-center text-[13px] text-tw-500 mt-20">Your cart is empty</p>
          ) : items.map((item) => (
            <div key={item.variant.id} className="flex gap-4">
              <div className="relative w-16 h-20 bg-tw-800 shrink-0">
                {item.product.images[0] ? <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" /> : null}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[13px] text-tw-100 truncate">{item.product.name}</p>
                <p className="text-[11px] text-tw-500">{item.variant.name}</p>
                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center border border-tw-700">
                    <button onClick={() => updateQuantity(item.variant.id, item.quantity - 1)} className="px-2 py-1 text-tw-400 hover:text-tw-white cursor-pointer"><Minus size={11} /></button>
                    <span className="text-[12px] w-5 text-center text-tw-200">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.variant.id, item.quantity + 1)} className="px-2 py-1 text-tw-400 hover:text-tw-white cursor-pointer"><Plus size={11} /></button>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[13px] text-tw-100">{formatPrice(item.product.price * item.quantity)}</span>
                    <button onClick={() => removeItem(item.variant.id)} className="text-tw-500 hover:text-tw-red cursor-pointer"><Trash2 size={12} /></button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {items.length > 0 && (
          <div className="px-6 py-4 border-t border-tw-700 space-y-4">
            <div className="flex justify-between"><span className="text-[13px] text-tw-400">Subtotal</span><span className="text-[14px] font-medium text-tw-100">{formatPrice(subtotal)}</span></div>
            <Button onClick={handleCheckout} className="w-full" size="lg">Checkout</Button>
          </div>
        )}
      </aside>
    </>
  );
}

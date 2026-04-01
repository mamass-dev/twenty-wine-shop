"use client";

import { Suspense, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/cart";
import { CheckCircle } from "lucide-react";

function SuccessContent() {
  const searchParams = useSearchParams();
  const { clearCart } = useCart();
  const sessionId = searchParams.get("session_id");

  useEffect(() => {
    if (sessionId) clearCart();
  }, [sessionId, clearCart]);

  return (
    <div className="text-center">
      <CheckCircle size={56} className="mx-auto text-tw-wine-light mb-6" />
      <h1 className="font-display text-4xl sm:text-5xl text-tw-cream tracking-tight mb-4">MERCI !</h1>
      <p className="text-tw-silver text-base leading-relaxed mb-10 max-w-md mx-auto">
        Ta commande a bien été enregistrée. Tu vas recevoir un email de confirmation.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link href="/shop"><Button>Continuer le shopping</Button></Link>
        <Link href="/"><Button variant="outline">Retour à l&apos;accueil</Button></Link>
      </div>
    </div>
  );
}

export default function OrderSuccessPage() {
  return (
    <section style={{ paddingTop: 120 }} className="py-20 sm:py-32">
      <div className="max-w-lg mx-auto px-6 sm:px-10">
        <Suspense fallback={<div className="flex justify-center"><div className="w-6 h-6 border-2 border-tw-wine border-t-transparent rounded-full animate-spin" /></div>}>
          <SuccessContent />
        </Suspense>
      </div>
    </section>
  );
}

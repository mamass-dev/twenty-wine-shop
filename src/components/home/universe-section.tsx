"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export function UniverseSection() {
  const [email, setEmail] = useState("");

  return (
    <>
      {/* Editorial split — lifestyle + text */}
      <section className="section-gap">
        <div className="grid grid-cols-1 md:grid-cols-2 min-h-[500px]">
          <div className="relative aspect-square md:aspect-auto overflow-hidden">
            <Image src="https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=1000&q=80" alt="Runners" fill className="object-cover" />
          </div>
          <div className="flex flex-col justify-center px-8 sm:px-14 lg:px-20 py-16">
            <p className="label text-tw-wine mb-4">The Club</p>
            <h2 className="heading-lg text-[clamp(1.8rem,3.5vw,3rem)] text-tw-100">
              Run slow,<br />drink good.
            </h2>
            <p className="font-serif text-[17px] font-light text-tw-400 mt-6 max-w-md leading-relaxed">
              Chaque mercredi et samedi, on court dans Dijon. Après l&apos;effort, vin nature et bonne musique. Tous niveaux bienvenus.
            </p>
            <Link href="/about" className="label text-tw-wine border-b border-tw-wine-faded hover:border-tw-wine transition-colors pb-0.5 self-start mt-8">
              Discover &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Three pillars */}
      <section className="section-gap border-t border-tw-700">
        <div className="tw-container py-16 sm:py-20">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 sm:gap-10">
            {[
              { title: "Run", desc: "Mercredi 19h & samedi 10h. Tous niveaux, zéro pression. On ne regarde pas le chrono." },
              { title: "Wine", desc: "Après l'effort, on partage une bouteille de vin nature. C'est la règle non-négociable." },
              { title: "Music", desc: "Les soirées TW, c'est du son, des gens bien, et des moments qu'on n'oublie pas." },
            ].map((p) => (
              <div key={p.title}>
                <h3 className="heading-md text-[28px] sm:text-[32px] text-tw-100 mb-4">{p.title}</h3>
                <p className="font-serif text-[15px] font-light text-tw-400 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full-bleed feature image */}
      <section className="relative" style={{ height: "60vh" }}>
        <Image src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1800&q=80" alt="Wine Food Music" fill className="object-cover" />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <p className="label text-white/50 mb-3">Events</p>
          <h2 className="heading-lg text-[clamp(2rem,5vw,3.5rem)] text-white">Wine Food Music</h2>
          <Link href="/about" className="label-md inline-flex items-center h-12 px-10 bg-tw-wine text-white hover:bg-tw-wine-light transition-colors mt-8">
            En savoir plus
          </Link>
        </div>
      </section>

      {/* Newsletter — elevated dark */}
      <section className="bg-tw-elevated text-white py-16 sm:py-20">
        <div className="tw-container">
          <div className="max-w-lg mx-auto text-center">
            <h2 className="heading-md text-[28px] sm:text-[34px] text-tw-100 mb-3">Join Our Newsletter</h2>
            <p className="font-serif text-[15px] text-tw-500 mb-8">Drops, events, playlists. Pas de spam.</p>
            <form onSubmit={(e) => e.preventDefault()} className="flex">
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address"
                className="flex-1 h-12 bg-transparent border border-tw-700 text-tw-100 text-[14px] px-4 placeholder:text-tw-500 focus:outline-none focus:border-tw-wine transition-colors font-serif" />
              <button type="submit" className="label-md h-12 px-8 bg-tw-wine text-white hover:bg-tw-wine-light transition-colors cursor-pointer shrink-0">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}

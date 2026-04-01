"use client";

import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <div className="relative" style={{ height: "70vh" }}>
        <Image src="https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=1800&q=80" alt="Twenty Wine" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <img src="/logos/tw-blanc.png" alt="TW" className="h-20 sm:h-28 w-auto mb-6 opacity-80" />
          <h1 className="heading-xl text-[clamp(2.5rem,6vw,4.5rem)] text-white">
            Champion for the<br /><em>Running Class</em>
          </h1>
        </div>
      </div>

      {/* Story */}
      <section className="section-gap">
        <div className="tw-container">
          <div className="max-w-2xl mx-auto text-center">
            <p className="label text-tw-wine mb-4">Our Story</p>
            <h2 className="heading-lg text-[clamp(1.5rem,3vw,2.5rem)] text-tw-100 mb-8">
              Né à Dijon, le club qui mêle<br />sport, vin et musique.
            </h2>
            <p className="font-serif text-[17px] font-light text-tw-400 leading-relaxed mb-6">
              Twenty Wine, c&apos;est un running club né à Dijon. Pas de chrono, pas de performance, pas de prise de tête. On se retrouve chaque mercredi et samedi pour courir dans les rues de la ville.
            </p>
            <p className="font-serif text-[15px] font-light text-tw-500 leading-relaxed">
              Après l&apos;effort, on partage une bouteille de vin nature, un bon repas, et du son. Twenty Wine, c&apos;est la conviction que le sport et le plaisir ne sont pas incompatibles.
            </p>
          </div>

          {/* Stats */}
          <div className="flex justify-center gap-16 sm:gap-20 mt-16 pt-10 border-t border-tw-700">
            {[{ v: "2024", l: "Founded" }, { v: "500+", l: "Community" }, { v: "2x", l: "Per Week" }].map((s) => (
              <div key={s.l} className="text-center">
                <p className="heading-md text-[32px] sm:text-[36px] text-tw-100">{s.v}</p>
                <p className="label text-tw-400 mt-1">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image band */}
      <section className="section-gap">
        <div className="relative" style={{ height: "50vh" }}>
          <Image src="https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=1800&q=80" alt="Running" fill className="object-cover" />
        </div>
      </section>

      {/* Schedule */}
      <section className="section-gap">
        <div className="tw-container">
          <div className="max-w-3xl mx-auto">
            <p className="label text-tw-wine text-center mb-8">Schedule</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {[
                { day: "Wednesday", time: "7pm", desc: "Evening run through Dijon" },
                { day: "Saturday", time: "10am", desc: "Morning run + café at Casamoon" },
                { day: "Events", time: "TBA", desc: "Wine Food Music nights" },
              ].map((item) => (
                <div key={item.day} className="text-center border-t border-tw-700 pt-6">
                  <p className="heading-md text-[22px] text-tw-100">{item.day}</p>
                  <p className="label text-tw-500 mt-1 mb-2">{item.time}</p>
                  <p className="font-serif text-[15px] text-tw-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-gap bg-tw-elevated text-white py-20 sm:py-28">
        <div className="tw-container text-center">
          <h2 className="heading-lg text-[clamp(1.8rem,3.5vw,3rem)] text-tw-100 mb-4">Join the Club</h2>
          <p className="font-serif text-[15px] text-tw-500 mb-8">DM on Instagram, we run with everyone.</p>
          <a href="https://www.instagram.com/twenty.wine/" target="_blank" rel="noopener noreferrer"
            className="label-md inline-flex items-center h-12 px-10 bg-tw-wine text-white hover:bg-tw-wine-light transition-colors">
            @twenty.wine
          </a>
        </div>
      </section>
    </>
  );
}

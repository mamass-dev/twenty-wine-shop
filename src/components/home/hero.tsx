"use client";

import Link from "next/link";

export function Hero() {
  return (
    <section className="relative text-white" style={{ height: "100dvh" }}>
      {/* Background video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        poster="https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=1800&q=80"
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="https://videos.pexels.com/video-files/3571264/3571264-uhd_2560_1440_30fps.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-black/40" />

      {/* Centered content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
        <p className="label text-white/60 mb-4">Run, Wine & Music</p>
        <h1 className="heading-xl text-[clamp(2.5rem,7vw,4.5rem)]">
          Twenty Wine
        </h1>
        <p className="font-serif text-[17px] font-light text-white/70 mt-3 max-w-md leading-relaxed">
          Merch et accessoires pour ceux qui courent le matin et trinquent le soir.
        </p>
        <div className="flex items-center gap-4 mt-8">
          <Link href="/shop" className="label-md inline-flex items-center h-12 px-10 bg-tw-wine text-white hover:bg-tw-wine-light transition-colors">
            Shop
          </Link>
          <Link href="/about" className="label-md inline-flex items-center h-12 px-10 border border-white/40 text-white hover:bg-white/10 transition-colors">
            Le Club
          </Link>
        </div>
      </div>
    </section>
  );
}

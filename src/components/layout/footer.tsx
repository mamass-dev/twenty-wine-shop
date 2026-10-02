import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-tw-dark border-t border-tw-700 text-white mt-auto">
      <div className="tw-container py-14 sm:py-20">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="col-span-2 sm:col-span-1">
            <img src="/logos/twenty-wine-blanc.svg" alt="Twenty Wine" className="h-8 w-auto mb-4 opacity-50" />
            <img src="/logos/rwm-serif-blanc.png" alt="Run, Wine & Music" className="h-3.5 w-auto mb-3 opacity-30" />
            <p className="text-[13px] text-white/30 leading-relaxed">
              Based in Dijon.<br />Every Wed & Sat.
            </p>
          </div>
          {/* Shop */}
          <div>
            <p className="label text-tw-wine mb-4">Shop</p>
            <div className="space-y-2.5">
              {["Merch", "Running", "Accessories"].map((l) => (
                <Link key={l} href="/shop" className="block text-[13px] text-white/30 hover:text-white transition-colors">{l}</Link>
              ))}
            </div>
          </div>
          {/* Club */}
          <div>
            <p className="label text-tw-wine mb-4">Club</p>
            <div className="space-y-2.5">
              {[
                { href: "/about", label: "About" },
                { href: "/contact", label: "Contact" },
                { href: "/legal", label: "Legal" },
              ].map((l) => (
                <Link key={l.href} href={l.href} className="block text-[13px] text-white/30 hover:text-white transition-colors">{l.label}</Link>
              ))}
            </div>
          </div>
          {/* Social */}
          <div>
            <p className="label text-tw-wine mb-4">Social</p>
            <div className="space-y-2.5">
              <a href="https://www.instagram.com/twenty.wine/" target="_blank" rel="noopener noreferrer" className="block text-[13px] text-white/30 hover:text-white transition-colors">Instagram</a>
              <a href="https://www.strava.com" target="_blank" rel="noopener noreferrer" className="block text-[13px] text-white/30 hover:text-white transition-colors">Strava</a>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex items-center justify-between">
          <p className="text-[11px] text-white/20">
            &copy; {new Date().getFullYear()} Twenty Wine &middot;{" "}
            <a href="https://globecreateur.fr" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Site réalisé par Globe Créateur</a>
          </p>
          <p className="font-serif text-[13px] italic text-white/15">Run slow, drink good.</p>
        </div>
      </div>
    </footer>
  );
}

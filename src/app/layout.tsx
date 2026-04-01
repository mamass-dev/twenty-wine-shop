import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Twenty Wine | Run, Wine & Music",
  description: "Merch et accessoires pour le running club Twenty Wine. Based in Dijon.",
  icons: {
    icon: "/logos/tw-blanc.svg",
    apple: "/logos/tw-blanc.png",
  },
  openGraph: {
    title: "Twenty Wine | Run, Wine & Music",
    description: "Merch et accessoires pour le running club Twenty Wine. Based in Dijon.",
    images: [{ url: "/logos/twenty-wine-noir.png", width: 1200, height: 630 }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${inter.variable} ${playfair.variable}`}>
      <body suppressHydrationWarning className="min-h-dvh flex flex-col antialiased">{children}</body>
    </html>
  );
}
